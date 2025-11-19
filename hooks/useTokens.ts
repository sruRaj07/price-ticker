import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setTokens, updateToken } from "@/lib/store/slices/tokenSlice";
import { generateMockTokens } from "@/lib/mock-data";
import { wsMock } from "@/lib/websocket-mock";
import { Token } from "@/types/token";

export const useTokens = () => {
  const dispatch = useAppDispatch();
  const tokens = useAppSelector((state) => state.tokens.tokens);
  const sortConfig = useAppSelector((state) => state.tokens.sortConfig);
  const [progressiveTokens, setProgressiveTokens] = useState<Token[]>([]);
  const [isProgressiveLoading, setIsProgressiveLoading] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["tokens"],
    queryFn: async () => {
      // Simulate API delay with progressive loading
      await new Promise((resolve) => setTimeout(resolve, 500));
      return generateMockTokens();
    },
    staleTime: Infinity,
  });

  // Progressive loading effect
  useEffect(() => {
    if (data && data.length > 0 && tokens.length === 0) {
      setIsProgressiveLoading(true);
      setProgressiveTokens([]);
      
      const batchSize = 5;
      let currentIndex = 0;
      let accumulated: Token[] = [];

      const loadBatch = () => {
        const nextBatch = data.slice(currentIndex, currentIndex + batchSize);
        accumulated = [...accumulated, ...nextBatch];
        setProgressiveTokens(accumulated);
        dispatch(setTokens(accumulated));
        currentIndex += batchSize;

        if (currentIndex < data.length) {
          setTimeout(loadBatch, 150);
        } else {
          setIsProgressiveLoading(false);
          dispatch(setTokens(data));
          wsMock.connect(data);
        }
      };

      setTimeout(loadBatch, 100);
    } else if (data && tokens.length === 0 && !isProgressiveLoading && !data.length) {
      dispatch(setTokens(data));
      wsMock.connect(data);
    }

    return () => {
      wsMock.disconnect();
    };
  }, [data, dispatch, tokens.length, isProgressiveLoading]);

  /**
   * Memoized callback for handling WebSocket price updates.
   * Prevents recreation on every render, improving performance.
   */
  const handlePriceUpdate = useCallback(
    (updates: Map<string, { price: number; previousPrice: number }>) => {
      updates.forEach((update, tokenId) => {
        const token = tokens.find((t) => t.id === tokenId);
        if (token) {
          // Calculate 24h change percentage
          const change24h = ((update.price - update.previousPrice) / update.previousPrice) * 100;
          dispatch(
            updateToken({
              ...token,
              price: update.price,
              previousPrice: update.previousPrice,
              change24h,
            })
          );
        }
      });
    },
    [tokens, dispatch]
  );

  // Subscribe to WebSocket updates
  useEffect(() => {
    const unsubscribe = wsMock.subscribe(handlePriceUpdate);
    return unsubscribe;
  }, [handlePriceUpdate]);

  /**
   * Memoized sorting function that sorts tokens based on the current sort configuration.
   * 
   * Sorting logic:
   * - Supports both numeric and string comparisons
   * - Handles ascending and descending order
   * - Returns original array order if no sort column is specified
   * 
   * Performance: Memoized to prevent recalculation on every render unless
   * tokens or sortConfig changes.
   */
  const sortedTokens = useMemo(() => {
    if (!sortConfig.column) return tokens;

    return [...tokens].sort((a, b) => {
      const aValue = a[sortConfig.column as keyof Token];
      const bValue = b[sortConfig.column as keyof Token];

      if (aValue === undefined || bValue === undefined) return 0;

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });
  }, [tokens, sortConfig]);

  return {
    tokens: sortedTokens,
    isLoading: isLoading || isProgressiveLoading,
    error,
  };
};


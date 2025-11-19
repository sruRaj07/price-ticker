import { useState, useEffect } from "react";
import { Token } from "@/types/token";

/**
 * Progressive loading hook that loads tokens in batches
 * Simulates progressive data loading for better UX
 */
export const useProgressiveLoading = (
  allTokens: Token[],
  batchSize: number = 5,
  delay: number = 200
) => {
  const [displayedTokens, setDisplayedTokens] = useState<Token[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (allTokens.length === 0) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setDisplayedTokens([]);

    let currentIndex = 0;

    const loadBatch = () => {
      const nextBatch = allTokens.slice(
        currentIndex,
        currentIndex + batchSize
      );
      setDisplayedTokens((prev) => [...prev, ...nextBatch]);
      currentIndex += batchSize;

      if (currentIndex < allTokens.length) {
        setTimeout(loadBatch, delay);
      } else {
        setIsLoading(false);
      }
    };

    // Initial delay before first batch
    const initialTimer = setTimeout(loadBatch, delay);

    return () => {
      clearTimeout(initialTimer);
    };
  }, [allTokens, batchSize, delay]);

  return { displayedTokens, isLoading };
};


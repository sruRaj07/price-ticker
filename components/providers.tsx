"use client";

import React, { useMemo } from "react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "@/lib/store/store";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * Providers component that wraps the app with necessary context providers.
 * 
 * Optimizations:
 * - QueryClient is memoized to prevent recreation on re-renders
 * - Configured for optimal performance (no refetch on focus, minimal retries)
 * 
 * @param children - React children to be wrapped with providers
 */
export function Providers({ children }: { children: React.ReactNode }) {
  // Memoize QueryClient to prevent recreation on every render
  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
            gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
          },
        },
      }),
    []
  );

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </QueryClientProvider>
    </Provider>
  );
}


"use client";

import React, { memo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const TokenTableSkeleton = memo(() => {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <div className="inline-block min-w-full align-middle">
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-[#2a2a2a]">
            <thead className="bg-[#1e1e1e]">
              <tr>
                {Array.from({ length: 8 }).map((_, i) => (
                  <th key={i} className="px-2 sm:px-4 py-3">
                    <Skeleton className="h-4 w-16 sm:w-20" variant="text" />
                  </th>
                ))}
                <th className="px-2 sm:px-4 py-3">
                  <Skeleton className="h-4 w-12" variant="text" />
                </th>
              </tr>
            </thead>
            <tbody className="bg-[#1e1e1e] divide-y divide-[#2a2a2a]">
              {Array.from({ length: 10 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-2 sm:px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-full" variant="circular" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-3 w-20 sm:w-24" variant="text" />
                        <Skeleton className="h-3 w-16 sm:w-20" variant="text" />
                      </div>
                    </div>
                  </td>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <td key={j} className="px-2 sm:px-4 py-4">
                      <Skeleton className="h-4 w-full max-w-[80px]" variant="text" />
                    </td>
                  ))}
                  <td className="px-2 sm:px-4 py-4">
                    <Skeleton className="h-8 w-16" variant="rectangular" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

TokenTableSkeleton.displayName = "TokenTableSkeleton";


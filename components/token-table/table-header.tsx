"use client";

import React, { memo } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { useSort } from "@/hooks/useSort";
import { cn } from "@/lib/utils";

interface TableHeaderProps {
  column: string;
  label: string;
  sortable: boolean;
}

export const TableHeader = memo(({ column, label, sortable }: TableHeaderProps) => {
  const { sortConfig, handleSort } = useSort();

  const isSorted = sortConfig.column === column;
  const sortDirection = isSorted ? sortConfig.direction : null;

  return (
    <th
      className={cn(
        "px-2 sm:px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400 whitespace-nowrap transition-colors",
        sortable && "cursor-pointer select-none hover:bg-[#2a2a2a] active:bg-[#1a1a1a]"
      )}
      onClick={() => sortable && handleSort(column)}
      role={sortable ? "button" : undefined}
      tabIndex={sortable ? 0 : undefined}
      onKeyDown={(e) => {
        if (sortable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleSort(column);
        }
      }}
    >
      <div className="flex items-center gap-1 sm:gap-2">
        <span className="truncate">{label}</span>
        {sortable && (
          <span className="inline-flex flex-shrink-0">
            {sortDirection === "asc" ? (
              <ArrowUp className="h-3 w-3" />
            ) : sortDirection === "desc" ? (
              <ArrowDown className="h-3 w-3" />
            ) : (
              <ArrowUpDown className="h-3 w-3 opacity-50" />
            )}
          </span>
        )}
      </div>
    </th>
  );
});

TableHeader.displayName = "TableHeader";


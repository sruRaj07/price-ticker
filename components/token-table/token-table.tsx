"use client";

import React, { memo, useMemo } from "react";
import { useTokens } from "@/hooks/useTokens";
import { TokenRow } from "./token-row";
import { TableHeader } from "./table-header";
import { TokenTableSkeleton } from "./token-table-skeleton";
import { TokenTableColumn } from "@/types/token";

const columns: TokenTableColumn[] = [
  { key: "name", label: "Token", sortable: true },
  { key: "price", label: "Price", sortable: true },
  { key: "change24h", label: "24h Change", sortable: true },
  { key: "volume24h", label: "Volume (24h)", sortable: true },
  { key: "marketCap", label: "Market Cap", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "liquidity", label: "Liquidity", sortable: true },
  { key: "holders", label: "Holders", sortable: true },
];

export const TokenTable = memo(() => {
  const { tokens, isLoading, error } = useTokens();

  const columnKeys = useMemo(() => columns.map((col) => col.key), []);

  if (isLoading) {
    return <TokenTableSkeleton />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-red-400 mb-2">Error loading tokens</p>
          <p className="text-sm text-gray-400">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <div className="inline-block min-w-full align-middle">
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-[#2a2a2a]">
            <thead className="bg-[#1e1e1e]">
              <tr>
                {columns.map((column) => (
                  <TableHeader
                    key={column.key}
                    column={column.key}
                    label={column.label}
                    sortable={column.sortable}
                  />
                ))}
                <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-[#1e1e1e] divide-y divide-[#2a2a2a]">
              {tokens.map((token) => (
                <TokenRow key={token.id} token={token} columns={columnKeys} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

TokenTable.displayName = "TokenTable";


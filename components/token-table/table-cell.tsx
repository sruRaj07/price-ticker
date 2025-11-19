"use client";

import React, { memo, useEffect, useState } from "react";
import { Token } from "@/types/token";
import { cn } from "@/lib/utils";
import { TokenIcon } from "@/lib/token-icons";

interface TableCellProps {
  token: Token;
  column: string;
}

const formatNumber = (num: number): string => {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
};

const formatPrice = (price: number): string => {
  if (price >= 1000) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  return `$${price.toFixed(4)}`;
};

export const TableCell = memo(({ token, column }: TableCellProps) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [previousPrice, setPreviousPrice] = useState(token.price);

  useEffect(() => {
    if (column === "price" && token.price !== previousPrice) {
      setIsUpdating(true);
      setPreviousPrice(token.price);
      const timer = setTimeout(() => setIsUpdating(false), 600);
      return () => clearTimeout(timer);
    }
  }, [token.price, previousPrice, column]);

  const getPriceColor = (current: number, previous: number) => {
    if (current > previous) return "price-up";
    if (current < previous) return "price-down";
    return "";
  };

  switch (column) {
    case "name":
      return (
        <td className="px-2 sm:px-4 py-4">
          <div className="flex items-center min-w-0">
            <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-[#2a2a2a] flex items-center justify-center">
              <TokenIcon symbol={token.symbol} />
            </div>
            <div className="ml-2 sm:ml-4 min-w-0">
              <div className="text-xs sm:text-sm font-medium text-white truncate">{token.name}</div>
              <div className="text-xs sm:text-sm text-gray-400 truncate">{token.symbol}</div>
            </div>
          </div>
        </td>
      );

    case "price":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap">
          <div
            className={cn(
              "text-xs sm:text-sm font-medium price-update inline-block",
              getPriceColor(token.price, token.previousPrice),
              isUpdating && "price-updating"
            )}
          >
            {formatPrice(token.price)}
          </div>
        </td>
      );

    case "change24h":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap">
          <div
            className={cn(
              "text-xs sm:text-sm font-medium",
              token.change24h >= 0 ? "text-green-500" : "text-red-500"
            )}
          >
            {token.change24h >= 0 ? "+" : ""}
            {token.change24h.toFixed(2)}%
          </div>
        </td>
      );

    case "volume24h":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-300">
          <span className="hidden sm:inline">{formatNumber(token.volume24h)}</span>
          <span className="sm:hidden">{formatNumber(token.volume24h).replace(/[KM]/, "")}</span>
        </td>
      );

    case "marketCap":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-300">
          <span className="hidden sm:inline">{formatNumber(token.marketCap)}</span>
          <span className="sm:hidden">{formatNumber(token.marketCap).replace(/[KM]/, "")}</span>
        </td>
      );

    case "status":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap">
          <span
            className={cn(
              "inline-flex px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-full",
              {
                "bg-green-900/30 text-green-400": token.status === "new",
                "bg-yellow-900/30 text-yellow-400": token.status === "final-stretch",
                "bg-blue-900/30 text-blue-400": token.status === "migrated",
              }
            )}
          >
            <span className="hidden sm:inline">
              {token.status === "new" && "New Pairs"}
              {token.status === "final-stretch" && "Final Stretch"}
              {token.status === "migrated" && "Migrated"}
            </span>
            <span className="sm:hidden">
              {token.status === "new" && "New"}
              {token.status === "final-stretch" && "Final"}
              {token.status === "migrated" && "Migrated"}
            </span>
          </span>
        </td>
      );

    case "liquidity":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-300">
          <span className="hidden md:inline">{formatNumber(token.liquidity)}</span>
          <span className="md:hidden">{formatNumber(token.liquidity).replace(/[KM]/, "")}</span>
        </td>
      );

    case "holders":
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-300">
          <span className="hidden md:inline">{token.holders.toLocaleString()}</span>
          <span className="md:hidden">{(token.holders / 1000).toFixed(0)}K</span>
        </td>
      );

    default:
      return (
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-300">
          -
        </td>
      );
  }
});

TableCell.displayName = "TableCell";


"use client";

import React, { memo } from "react";
import { Token } from "@/types/token";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { TokenIcon } from "@/lib/token-icons";

interface TokenPopoverProps {
  token: Token;
}

export const TokenPopover = memo(({ token }: TokenPopoverProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()} className="text-xs sm:text-sm">
          <span className="hidden sm:inline">Quick Info</span>
          <span className="sm:hidden">Info</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#2a2a2a] flex items-center justify-center flex-shrink-0">
              <TokenIcon symbol={token.symbol} />
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">{token.name}</h4>
              <p className="text-sm text-gray-400">{token.symbol}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Price:</span>
              <span className="text-white">${token.price.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">24h Change:</span>
              <span className={token.change24h >= 0 ? "text-green-400" : "text-red-400"}>
                {token.change24h >= 0 ? "+" : ""}
                {token.change24h.toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Market Cap:</span>
              <span className="text-white">
                ${(token.marketCap / 1e9).toFixed(2)}B
              </span>
            </div>
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="h-3 w-3" />
                Website
              </a>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});

TokenPopover.displayName = "TokenPopover";


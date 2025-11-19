"use client";

import React, { memo } from "react";
import { Token } from "@/types/token";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Twitter } from "lucide-react";
import { TokenIcon } from "@/lib/token-icons";

interface TokenModalProps {
  token: Token;
  isOpen: boolean;
  onClose: () => void;
}

export const TokenModal = memo(({ token, isOpen, onClose }: TokenModalProps) => {
  const formatNumber = (num: number): string => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-full bg-[#2a2a2a] flex items-center justify-center">
              <TokenIcon symbol={token.symbol} className="h-6 w-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl">{token.name}</DialogTitle>
              <DialogDescription>{token.symbol}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {token.description && (
            <div>
              <h3 className="text-sm font-semibold mb-2">Description</h3>
              <p className="text-sm text-gray-400">{token.description}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold mb-2">Price</h3>
              <p className="text-lg font-bold">${token.price.toFixed(4)}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">24h Change</h3>
              <p
                className={`text-lg font-bold ${
                  token.change24h >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {token.change24h >= 0 ? "+" : ""}
                {token.change24h.toFixed(2)}%
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Volume (24h)</h3>
              <p className="text-lg">{formatNumber(token.volume24h)}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Market Cap</h3>
              <p className="text-lg">{formatNumber(token.marketCap)}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Liquidity</h3>
              <p className="text-lg">{formatNumber(token.liquidity)}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Holders</h3>
              <p className="text-lg">{token.holders.toLocaleString()}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">Status</h3>
            <span
              className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                token.status === "new"
                  ? "bg-green-900/30 text-green-400"
                  : token.status === "final-stretch"
                  ? "bg-yellow-900/30 text-yellow-400"
                  : "bg-blue-900/30 text-blue-400"
              }`}
            >
              {token.status === "new" && "New Pairs"}
              {token.status === "final-stretch" && "Final Stretch"}
              {token.status === "migrated" && "Migrated"}
            </span>
          </div>
          <div className="flex gap-4">
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <ExternalLink className="h-4 w-4" />
                Website
              </a>
            )}
            {token.twitter && (
              <a
                href={`https://twitter.com/${token.twitter.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <Twitter className="h-4 w-4" />
                Twitter
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
});

TokenModal.displayName = "TokenModal";


"use client";

import React from "react";

/**
 * Binance-inspired logo component (copyright-free design).
 * Simple geometric design with trading/exchange theme.
 */
export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-2 ${className || ""}`}>
      <div className="relative">
        {/* Main logo shape - stylized "B" or exchange symbol */}
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-yellow-400"
        >
          {/* Outer circle */}
          <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2" />
          {/* Inner geometric pattern - representing exchange/trading */}
          <path
            d="M16 8 L22 14 L16 20 L10 14 Z"
            fill="currentColor"
            opacity="0.8"
          />
          <circle cx="16" cy="14" r="3" fill="currentColor" />
        </svg>
      </div>
      <span className="text-xl font-bold text-white hidden sm:inline">
        TradeX
      </span>
    </div>
  );
};


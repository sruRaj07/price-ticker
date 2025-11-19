import React from "react";
import { cn } from "./utils";

/**
 * TokenIcon component - Renders authentic cryptocurrency icons.
 * 
 * Uses custom SVG icons for popular cryptocurrencies.
 * Falls back to a generic coin icon for unknown tokens.
 * 
 * @param symbol - Token symbol (e.g., "BTC", "ETH")
 * @param className - Additional CSS classes
 */
export const TokenIcon: React.FC<{ symbol: string; className?: string }> = ({
  symbol,
  className,
}) => {
  const symbolUpper = symbol.toUpperCase();

  // Map symbols to their icon components
  const iconMap: Record<string, React.ReactNode> = {
    BTC: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#F7931A" />
        <path
          d="M10 4V6M10 14V16M13 8.5C13 7.67 12.33 7 11.5 7H9.5V10H11.5C12.33 10 13 9.33 13 8.5ZM11.5 10C12.33 10 13 10.67 13 11.5C13 12.33 12.33 13 11.5 13H9.5V10H11.5Z"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    ETH: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#627EEA" />
        <path d="M10 4V8.5L13.5 10L10 4Z" fill="white" fillOpacity="0.6" />
        <path d="M10 4L6.5 10L10 8.5V4Z" fill="white" />
        <path d="M10 13.5V16L13.5 10.5L10 13.5Z" fill="white" fillOpacity="0.6" />
        <path d="M10 16V13.5L6.5 10.5L10 16Z" fill="white" />
      </svg>
    ),
    SOL: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#14F195" />
        <path d="M6 10L10 6L14 10L10 14L6 10Z" fill="white" />
        <circle cx="10" cy="10" r="3" fill="#9945FF" />
      </svg>
    ),
    BNB: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#F3BA2F" />
        <path d="M10 4L12.5 6.5L10 9L7.5 6.5L10 4Z" fill="white" />
        <path d="M12.5 6.5L15 9L12.5 11.5L10 9L12.5 6.5Z" fill="white" />
        <path d="M10 9L12.5 11.5L10 14L7.5 11.5L10 9Z" fill="white" />
        <path d="M7.5 6.5L10 9L7.5 11.5L5 9L7.5 6.5Z" fill="white" />
      </svg>
    ),
    ADA: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#0033AD" />
        <path
          d="M10 5L12 9L10 11L8 9L10 5Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path
          d="M10 11L12 15L10 17L8 15L10 11Z"
          fill="white"
          fillOpacity="0.9"
        />
      </svg>
    ),
    XRP: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#23292F" />
        <path
          d="M10 4L13 7L10 10L7 7L10 4Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path
          d="M10 10L13 13L10 16L7 13L10 10Z"
          fill="white"
          fillOpacity="0.9"
        />
      </svg>
    ),
    DOT: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#E6007A" />
        <circle cx="10" cy="10" r="6" fill="white" />
        <circle cx="10" cy="10" r="3" fill="#E6007A" />
      </svg>
    ),
    MATIC: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#8247E5" />
        <path
          d="M10 5L13 8L10 11L7 8L10 5Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path
          d="M10 11L13 14L10 17L7 14L10 11Z"
          fill="white"
          fillOpacity="0.9"
        />
      </svg>
    ),
    AVAX: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#E84142" />
        <path
          d="M10 5L13 10L10 15L7 10L10 5Z"
          fill="white"
          fillOpacity="0.9"
        />
      </svg>
    ),
    LINK: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="10" cy="10" r="10" fill="#375BD2" />
        <path
          d="M10 6L12 8L10 10L8 8L10 6Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path
          d="M10 10L12 12L10 14L8 12L10 10Z"
          fill="white"
          fillOpacity="0.9"
        />
      </svg>
    ),
  };

  return (
    <div className={cn("flex-shrink-0", className)}>
      {iconMap[symbolUpper] || <GenericCoinIcon symbol={symbolUpper} />}
    </div>
  );
};

/**
 * Generic coin icon fallback - creates a simple SVG icon
 */
const GenericCoinIcon: React.FC<{ symbol: string }> = ({ symbol }) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-yellow-400"
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.2" />
      <circle cx="10" cy="10" r="6" fill="currentColor" />
      <text
        x="10"
        y="13"
        textAnchor="middle"
        className="text-[8px] font-bold fill-white"
        fontSize="8"
      >
        {symbol[0]}
      </text>
    </svg>
  );
};


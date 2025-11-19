/**
 * Utility to create SVG crypto icons.
 * These are simple, copyright-free representations of popular cryptocurrencies.
 */

export const createCryptoIcon = (symbol: string): string => {
  const icons: Record<string, string> = {
    BTC: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#F7931A"/>
      <path d="M10 4V6M10 14V16M13 8.5C13 7.67 12.33 7 11.5 7H9.5V10H11.5C12.33 10 13 9.33 13 8.5ZM11.5 10C12.33 10 13 10.67 13 11.5C13 12.33 12.33 13 11.5 13H9.5V10H11.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
    ETH: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#627EEA"/>
      <path d="M10 4V8.5L13.5 10L10 4Z" fill="white" fill-opacity="0.6"/>
      <path d="M10 4L6.5 10L10 8.5V4Z" fill="white"/>
      <path d="M10 13.5V16L13.5 10.5L10 13.5Z" fill="white" fill-opacity="0.6"/>
      <path d="M10 16V13.5L6.5 10.5L10 16Z" fill="white"/>
    </svg>`,
    SOL: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#14F195"/>
      <path d="M6 10L10 6L14 10L10 14L6 10Z" fill="white"/>
      <circle cx="10" cy="10" r="3" fill="#9945FF"/>
    </svg>`,
    BNB: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#F3BA2F"/>
      <path d="M10 4L12.5 6.5L10 9L7.5 6.5L10 4Z" fill="white"/>
      <path d="M12.5 6.5L15 9L12.5 11.5L10 9L12.5 6.5Z" fill="white"/>
      <path d="M10 9L12.5 11.5L10 14L7.5 11.5L10 9Z" fill="white"/>
      <path d="M7.5 6.5L10 9L7.5 11.5L5 9L7.5 6.5Z" fill="white"/>
    </svg>`,
  };

  return icons[symbol] || icons.BTC;
};


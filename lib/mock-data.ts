import { Token } from "@/types/token";

export const generateMockTokens = (): Token[] => {
  const tokens: Token[] = [];
  const symbols = ["BTC", "ETH", "SOL", "BNB", "ADA", "XRP", "DOT", "MATIC", "AVAX", "LINK"];
  const names = [
    "Bitcoin",
    "Ethereum",
    "Solana",
    "Binance Coin",
    "Cardano",
    "Ripple",
    "Polkadot",
    "Polygon",
    "Avalanche",
    "Chainlink",
  ];

  for (let i = 0; i < 20; i++) {
    const symbolIndex = i % symbols.length;
    const basePrice = Math.random() * 100000 + 1000;
    const change = (Math.random() - 0.5) * 20;
    const previousPrice = basePrice / (1 + change / 100);

    let status: Token["status"] = "new";
    if (i % 3 === 1) status = "final-stretch";
    else if (i % 3 === 2) status = "migrated";

    tokens.push({
      id: `token-${i}`,
      name: `${names[symbolIndex]} ${i > 9 ? "V2" : ""}`,
      symbol: symbols[symbolIndex],
      price: basePrice,
      previousPrice,
      change24h: change,
      volume24h: Math.random() * 1000000000,
      marketCap: Math.random() * 10000000000,
      status,
      liquidity: Math.random() * 50000000,
      holders: Math.floor(Math.random() * 100000),
      description: `Description for ${names[symbolIndex]}`,
      website: `https://example.com/${symbols[symbolIndex].toLowerCase()}`,
      twitter: `@${symbols[symbolIndex].toLowerCase()}`,
    });
  }

  return tokens;
};


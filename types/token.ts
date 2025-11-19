export type TokenStatus = "new" | "final-stretch" | "migrated";

export interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  previousPrice: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  status: TokenStatus;
  liquidity: number;
  holders: number;
  description?: string;
  website?: string;
  twitter?: string;
}

export interface TokenTableColumn {
  key: keyof Token | "actions";
  label: string;
  sortable: boolean;
}


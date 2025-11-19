import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token } from "@/types/token";

/**
 * Token state interface defining the shape of the token slice state.
 */
interface TokenState {
  /** Array of all tokens in the system */
  tokens: Token[];
  /** Current sorting configuration */
  sortConfig: {
    /** Column identifier to sort by, null if no sorting */
    column: string | null;
    /** Sort direction: ascending or descending */
    direction: "asc" | "desc";
  };
  /** Currently selected token for detailed view */
  selectedToken: Token | null;
}

const initialState: TokenState = {
  tokens: [],
  sortConfig: {
    column: null,
    direction: "asc",
  },
  selectedToken: null,
};

/**
 * Redux slice for managing token state.
 * 
 * This slice handles:
 * - Token list management (set, update)
 * - Sorting configuration
 * - Selected token tracking
 * 
 * Uses Redux Toolkit's createSlice for simplified reducer logic with
 * Immer for immutable updates.
 */
const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    /**
     * Sets the entire token list.
     * Used for initial data load and bulk updates.
     */
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
    },
    /**
     * Updates a single token in the list.
     * Finds the token by ID and replaces it with the updated version.
     * Used for real-time price updates.
     */
    updateToken: (state, action: PayloadAction<Token>) => {
      const index = state.tokens.findIndex(
        (t) => t.id === action.payload.id
      );
      if (index !== -1) {
        state.tokens[index] = action.payload;
      }
    },
    /**
     * Sets the sorting configuration.
     * Used when user clicks on column headers to sort the table.
     */
    setSortConfig: (
      state,
      action: PayloadAction<{ column: string | null; direction: "asc" | "desc" }>
    ) => {
      state.sortConfig = action.payload;
    },
    /**
     * Sets the currently selected token.
     * Used for modal/detail view tracking.
     */
    setSelectedToken: (state, action: PayloadAction<Token | null>) => {
      state.selectedToken = action.payload;
    },
  },
});

export const { setTokens, updateToken, setSortConfig, setSelectedToken } =
  tokenSlice.actions;
export default tokenSlice.reducer;


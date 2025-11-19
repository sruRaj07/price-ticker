import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSortConfig } from "@/lib/store/slices/tokenSlice";

/**
 * Custom hook for managing table column sorting.
 * 
 * Provides:
 * - Current sort configuration (column and direction)
 * - Handler function to toggle sort direction
 * 
 * Sorting logic:
 * - First click on a column sorts ascending
 * - Second click on the same column sorts descending
 * - Clicking a different column resets to ascending
 * 
 * Performance: handleSort is memoized with useCallback to prevent
 * unnecessary re-renders of components using this hook.
 * 
 * @returns Object containing sortConfig and handleSort function
 */
export const useSort = () => {
  const dispatch = useAppDispatch();
  const sortConfig = useAppSelector((state) => state.tokens.sortConfig);

  /**
   * Handles column sorting with toggle logic.
   * 
   * @param column - The column identifier to sort by
   */
  const handleSort = useCallback(
    (column: string) => {
      const newDirection =
        sortConfig.column === column && sortConfig.direction === "asc"
          ? "desc"
          : "asc";

      dispatch(
        setSortConfig({
          column,
          direction: newDirection,
        })
      );
    },
    [dispatch, sortConfig.column, sortConfig.direction]
  );

  return {
    sortConfig,
    handleSort,
  };
};


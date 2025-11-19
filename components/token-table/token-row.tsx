"use client";

import React, { memo, useState, useCallback } from "react";
import { Token } from "@/types/token";
import { TableCell } from "./table-cell";
import { TokenModal } from "./token-modal";
import { TokenPopover } from "./token-popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface TokenRowProps {
  token: Token;
  columns: string[];
}

/**
 * TokenRow component - Renders a single row in the token table.
 * 
 * Features:
 * - Hover effects with smooth transitions
 * - Click to open detailed modal
 * - Popover for quick info
 * - Tooltip for additional context
 * - Keyboard accessible
 * 
 * Performance optimizations:
 * - Memoized to prevent unnecessary re-renders
 * - Callbacks memoized with useCallback
 */
export const TokenRow = memo(({ token, columns }: TokenRowProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Memoized event handlers to prevent recreation on every render
  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);
  const handleRowClick = useCallback(() => setIsModalOpen(true), []);
  const handleModalClose = useCallback(() => setIsModalOpen(false), []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsModalOpen(true);
      }
    },
    []
  );

  return (
    <>
      <tr
        className={cn(
          "border-b border-[#2a2a2a] transition-all duration-200 cursor-pointer",
          isHovered && "bg-[#2a2a2a] transform scale-[1.01]"
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleRowClick}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`View details for ${token.name}`}
      >
        {columns.map((column) => (
          <TableCell key={column} token={token} column={column} />
        ))}
        <td className="px-2 sm:px-4 py-4 whitespace-nowrap">
          <div className="flex items-center gap-1 sm:gap-2">
            <TokenPopover token={token} />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="p-1 rounded hover:bg-gray-700 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                    aria-label="More information"
                  >
                    <Info className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click row for details</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </td>
      </tr>
      <TokenModal token={token} isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
});

TokenRow.displayName = "TokenRow";


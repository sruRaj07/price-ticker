"use client";

import React from "react";
import { TokenTable } from "@/components/token-table/token-table";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Header with Logo */}
      <header className="border-b border-[#2a2a2a] bg-[#1e1e1e]">
        <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4 lg:px-8 max-w-7xl">
          <Logo />
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 lg:px-8 max-w-7xl">
        <div className="mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Token Discovery
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Real-time token prices and trading information
          </p>
        </div>
        <div className="bg-[#1e1e1e] rounded-lg shadow-xl overflow-hidden border border-[#2a2a2a]">
          <div className="p-2 sm:p-4 lg:p-6">
            <TokenTable />
          </div>
        </div>
      </div>
    </div>
  );
}

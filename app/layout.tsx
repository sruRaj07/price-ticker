import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { ErrorBoundary } from "@/components/error-boundary";

/**
 * Optimized font loading with display swap for better performance.
 * Using Inter font for optimal readability and performance.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap", // Improves loading performance
  preload: true,
});

export const metadata: Metadata = {
  title: "Token Trading Table - Axiom Trade",
  description: "Real-time token trading table with price updates",
  keywords: ["crypto", "tokens", "trading", "prices", "real-time"],
  authors: [{ name: "Axiom Trade" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <ErrorBoundary>
          <Providers>{children}</Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}

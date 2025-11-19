import { Token } from "@/types/token";

/**
 * Callback type for price update notifications.
 * Receives a Map of token IDs to their price updates.
 */
type PriceUpdateCallback = (updates: Map<string, { price: number; previousPrice: number }>) => void;

/**
 * WebSocketMock - Simulates real-time WebSocket connection for price updates.
 * 
 * This class provides a mock implementation of WebSocket functionality for development
 * and testing purposes. It simulates price updates by randomly modifying token prices
 * at regular intervals.
 * 
 * Features:
 * - Periodic price updates (every 2 seconds)
 * - Random token selection (3-5 tokens per update cycle)
 * - Realistic price change simulation (±1% variance)
 * - Observer pattern for subscribing to updates
 * - Proper cleanup on disconnect
 * 
 * @example
 * ```ts
 * wsMock.connect(tokens);
 * const unsubscribe = wsMock.subscribe((updates) => {
 *   updates.forEach((update, tokenId) => {
 *     console.log(`Token ${tokenId}: ${update.price}`);
 *   });
 * });
 * // Later...
 * wsMock.disconnect();
 * unsubscribe();
 * ```
 */
class WebSocketMock {
  private callbacks: PriceUpdateCallback[] = [];
  private intervalId: NodeJS.Timeout | null = null;
  private tokens: Token[] = [];

  /**
   * Connects to the mock WebSocket and starts price update simulation.
   * 
   * @param tokens - Array of tokens to simulate updates for
   */
  connect(tokens: Token[]): void {
    this.tokens = tokens;
    this.intervalId = setInterval(() => {
      this.simulatePriceUpdates();
    }, 2000); // Update every 2 seconds
  }

  /**
   * Disconnects from the mock WebSocket and stops price updates.
   * Cleans up the interval timer to prevent memory leaks.
   */
  disconnect(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Subscribes a callback to receive price update notifications.
   * 
   * @param callback - Function to call when price updates occur
   * @returns Unsubscribe function to remove the callback
   */
  subscribe(callback: PriceUpdateCallback): () => void {
    this.callbacks.push(callback);
    return () => {
      this.callbacks = this.callbacks.filter((cb) => cb !== callback);
    };
  }

  /**
   * Simulates price updates by randomly selecting tokens and modifying their prices.
   * 
   * Algorithm:
   * 1. Randomly selects 3-5 tokens from the available tokens
   * 2. Applies a random price change of ±1% to each selected token
   * 3. Notifies all subscribed callbacks with the updates
   * 
   * This creates a realistic simulation of market price fluctuations.
   */
  private simulatePriceUpdates(): void {
    const updates = new Map<string, { price: number; previousPrice: number }>();

    // Update 3-5 random tokens to simulate realistic market activity
    const numUpdates = Math.floor(Math.random() * 3) + 3;
    const shuffled = [...this.tokens].sort(() => Math.random() - 0.5);

    for (let i = 0; i < numUpdates && i < shuffled.length; i++) {
      const token = shuffled[i];
      // Generate price change between -1% and +1%
      const changePercent = (Math.random() - 0.5) * 2;
      const newPrice = token.price * (1 + changePercent / 100);

      updates.set(token.id, {
        price: newPrice,
        previousPrice: token.price,
      });
    }

    // Notify all subscribers
    this.callbacks.forEach((callback) => callback(updates));
  }
}

export const wsMock = new WebSocketMock();


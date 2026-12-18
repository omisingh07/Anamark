import type { Candle, Timeframe } from '../types';

// Deterministic Pseudo-Random Generator with fixed seed for immutable historical prices
function pseudoRandom(seed: number) {
  let s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// In-memory cache for immutable historical candle series
const historicalDatasetCache: Record<string, Candle[]> = {};

/**
 * Returns fixed, immutable historical candle series for any asset and timeframe.
 * Because the seed is fixed based on asset symbol and timeframe, the data is 100% identical and never changes!
 */
export function getFixedHistoricalCandles(symbol: string, timeframe: Timeframe, count: number = 300): Candle[] {
  const cacheKey = `${symbol}_${timeframe}_${count}`;
  if (historicalDatasetCache[cacheKey]) {
    return historicalDatasetCache[cacheKey];
  }

  // Base price lookup for realism
  const basePrices: Record<string, number> = {
    'BTC/USD': 64997.50,
    'ETH/USD': 2642.80,
    'SOL/USD': 154.20,
    'XAU/USD': 2431.50,
    'EUR/USD': 1.0915,
    'NVDA': 104.75,
    'SPX': 5346.50,
    'NIFTY 50': 24367.50,
    'BANK NIFTY': 50480.00
  };

  const startPrice = basePrices[symbol] || 100.0;
  
  // Deterministic seed based on symbol characters and timeframe
  let charSum = 42;
  for (let i = 0; i < symbol.length; i++) {
    charSum = (charSum << 5) - charSum + symbol.charCodeAt(i);
  }
  const seed = Math.abs(charSum) + (timeframe === '1m' ? 1 : timeframe === '5m' ? 5 : timeframe === '15m' ? 15 : timeframe === '1h' ? 60 : timeframe === '4h' ? 240 : 1440);
  const rng = pseudoRandom(seed);

  // Time interval in milliseconds
  const intervalMs =
    timeframe === '1m' ? 60000 :
    timeframe === '5m' ? 300000 :
    timeframe === '15m' ? 900000 :
    timeframe === '1h' ? 3600000 :
    timeframe === '4h' ? 14400000 : 86400000;

  const baseTimestamp = 1770000000000 - count * intervalMs; // Fixed historical base anchor

  const candles: Candle[] = [];
  let currentPrice = startPrice * 0.92; // Start from an institutional accumulation low

  for (let i = 0; i < count; i++) {
    const t = baseTimestamp + i * intervalMs;
    
    // Controlled structural market cycles: Accumulation -> Markup -> Distribution -> Retest
    const cyclePhase = Math.sin((i / count) * Math.PI * 4);
    const trendDrift = (cyclePhase * 0.002) + (rng() - 0.485) * (startPrice < 10 ? 0.001 : startPrice * 0.004);
    
    const open = currentPrice;
    const close = Math.max(startPrice * 0.5, open + trendDrift);
    const high = Math.max(open, close) + rng() * (startPrice < 10 ? 0.0008 : startPrice * 0.0035);
    const low = Math.min(open, close) - rng() * (startPrice < 10 ? 0.0008 : startPrice * 0.0035);
    const volume = Math.floor(1500 + rng() * 8500 + Math.abs(close - open) * 1000);

    candles.push({
      time: t,
      open: Number(open.toFixed(startPrice < 10 ? 4 : 2)),
      high: Number(high.toFixed(startPrice < 10 ? 4 : 2)),
      low: Number(low.toFixed(startPrice < 10 ? 4 : 2)),
      close: Number(close.toFixed(startPrice < 10 ? 4 : 2)),
      volume
    });

    currentPrice = close;
  }

  historicalDatasetCache[cacheKey] = candles;
  return candles;
}

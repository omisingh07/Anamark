import type { Candle, Timeframe } from '../types';

export interface LiveTickerResponse {
  symbol: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
}

const intervalToBinanceMap: Record<Timeframe, string> = {
  '1m': '1m',
  '5m': '5m',
  '15m': '15m',
  '1h': '1h',
  '4h': '4h',
  '1D': '1d'
};

const cryptoSymbolMap: Record<string, string> = {
  'BTC/USD': 'BTCUSDT',
  'BTC/USDT': 'BTCUSDT',
  'ETH/USD': 'ETHUSDT',
  'ETH/USDT': 'ETHUSDT',
  'SOL/USD': 'SOLUSDT',
  'SOL/USDT': 'SOLUSDT',
  'XRP/USD': 'XRPUSDT',
  'XRP/USDT': 'XRPUSDT',
  'DOGE/USD': 'DOGEUSDT',
  'DOGE/USDT': 'DOGEUSDT',
  'BNB/USD': 'BNBUSDT',
  'BNB/USDT': 'BNBUSDT',
  'ADA/USD': 'ADAUSDT',
  'ADA/USDT': 'ADAUSDT',
  'AVAX/USD': 'AVAXUSDT',
  'AVAX/USDT': 'AVAXUSDT',
  'LINK/USD': 'LINKUSDT',
  'LINK/USDT': 'LINKUSDT',
  'DOT/USD': 'DOTUSDT',
  'DOT/USDT': 'DOTUSDT',
  'NEAR/USD': 'NEARUSDT',
  'NEAR/USDT': 'NEARUSDT'
};

/**
 * Fetch instantaneous exact spot price directly from Binance/Coinbase ticker/price
 */
export async function fetchInstantLivePrice(symbol: string): Promise<number | null> {
  const binanceSymbol = cryptoSymbolMap[symbol] || `${symbol.replace('/', '').replace('-', '')}USDT`;
  if (!binanceSymbol) return null;

  try {
    const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${binanceSymbol}`);
    if (!res.ok) return null;
    const data = await res.json();
    const price = parseFloat(data.price);
    return isNaN(price) ? null : price;
  } catch {
    return null;
  }
}

/**
 * Fetch real-time live prices for all crypto assets simultaneously from Binance
 */
export async function fetchAllLiveCryptoPrices(): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  try {
    const res = await fetch('https://api.binance.com/api/v3/ticker/price');
    if (res.ok) {
      const list: { symbol: string; price: string }[] = await res.json();
      const map: Record<string, string> = {
        BTCUSDT: 'BTC/USD',
        ETHUSDT: 'ETH/USD',
        SOLUSDT: 'SOL/USD',
        XRPUSDT: 'XRP/USD',
        DOGEUSDT: 'DOGE/USD',
        BNBUSDT: 'BNB/USD',
        ADAUSDT: 'ADA/USD',
        AVAXUSDT: 'AVAX/USD',
        LINKUSDT: 'LINK/USD',
        DOTUSDT: 'DOT/USD',
        NEARUSDT: 'NEAR/USD'
      };
      for (const item of list) {
        if (map[item.symbol]) {
          const p = parseFloat(item.price);
          if (!isNaN(p)) {
            result[map[item.symbol]] = p;
          }
        }
      }
    }
  } catch (e) {
    console.warn('Failed to fetch all live crypto prices:', e);
  }
  return result;
}

/**
 * Fetch real-time live ticker directly from Binance 24hr API
 */
export async function fetchLiveCryptoTicker(symbol: string): Promise<LiveTickerResponse | null> {
  const binanceSymbol = cryptoSymbolMap[symbol];
  if (!binanceSymbol) return null;

  try {
    const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${binanceSymbol}`);
    if (!res.ok) return null;
    const data = await res.json();

    const price = parseFloat(data.lastPrice);
    const change24h = parseFloat(data.priceChangePercent);
    const high24h = parseFloat(data.highPrice);
    const low24h = parseFloat(data.lowPrice);
    const quoteVol = parseFloat(data.quoteVolume);
    const volume24h = `$${(quoteVol / 1e9).toFixed(1)}B`;

    return {
      symbol,
      price,
      change24h,
      high24h,
      low24h,
      volume24h
    };
  } catch {
    return null;
  }
}

/**
 * Fetch real-time live historical candlestick bars directly from Binance
 */
export async function fetchLiveCryptoKlines(
  symbol: string,
  timeframe: Timeframe,
  limit: number = 160
): Promise<Candle[] | null> {
  const binanceSymbol = cryptoSymbolMap[symbol];
  if (!binanceSymbol) return null;

  const binanceInterval = intervalToBinanceMap[timeframe] || '15m';

  try {
    const res = await fetch(
      `https://api.binance.com/api/v3/klines?symbol=${binanceSymbol}&interval=${binanceInterval}&limit=${limit}`
    );
    if (!res.ok) return null;
    const rawBars = await res.json();

    if (!Array.isArray(rawBars) || rawBars.length === 0) return null;

    const candles: Candle[] = rawBars.map((b: any) => ({
      time: Math.floor(b[0] / 1000),
      open: parseFloat(b[1]),
      high: parseFloat(b[2]),
      low: parseFloat(b[3]),
      close: parseFloat(b[4]),
      volume: parseFloat(b[5])
    }));

    return candles;
  } catch {
    return null;
  }
}

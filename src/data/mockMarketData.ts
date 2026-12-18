import type { Asset, Candle, Timeframe } from '../types';

export interface MarketStatus {
  isOpen: boolean;
  statusBadge: string;
  reason: string;
  nextOpenTime: string;
  isCrypto24x7: boolean;
}

export const ASSET_LIST: Asset[] = [
  // --- 1. POPULAR CRYPTO ASSETS (24/7 Live Binance Feeds) ---
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin / US Dollar (24/7 Live Crypto)',
    category: 'CRYPTO',
    price: 64997.50,
    change24h: 0.41,
    high24h: 65390.99,
    low24h: 64525.00,
    volume24h: '$36.8B',
    digits: 2,
    sparkline: [64520, 64750, 64680, 64920, 65010, 64890, 64997.50],
    icon: '₿'
  },
  {
    symbol: 'ETH/USD',
    name: 'Ethereum / US Dollar (24/7 Live Crypto)',
    category: 'CRYPTO',
    price: 1919.50,
    change24h: 1.85,
    high24h: 1960.00,
    low24h: 1890.00,
    volume24h: '$16.8B',
    digits: 2,
    sparkline: [2570, 2610, 2590, 2635, 2660, 2620, 2642.80],
    icon: 'Ξ'
  },
  {
    symbol: 'SOL/USD',
    name: 'Solana / US Dollar (24/7 Live Crypto)',
    category: 'CRYPTO',
    price: 154.20,
    change24h: 3.80,
    high24h: 158.40,
    low24h: 148.60,
    volume24h: '$4.9B',
    digits: 2,
    sparkline: [147, 150, 149, 153, 156, 152, 154.20],
    icon: '◎'
  },
  {
    symbol: 'XRP/USD',
    name: 'XRP / US Dollar (Ripple)',
    category: 'CRYPTO',
    price: 1.0430,
    change24h: 4.85,
    high24h: 1.0850,
    low24h: 0.9980,
    volume24h: '$3.8B',
    digits: 4,
    sparkline: [0.99, 1.01, 1.03, 1.043],
    icon: '✕'
  },
  {
    symbol: 'ARC/USD',
    name: 'ARC / US Dollar (AI Decentralized Cloud)',
    category: 'CRYPTO',
    price: 0.0485,
    change24h: 6.20,
    high24h: 0.0520,
    low24h: 0.0450,
    volume24h: '$14.2M',
    digits: 4,
    sparkline: [0.045, 0.046, 0.048, 0.0485],
    icon: '⚡'
  },
  {
    symbol: 'DOGE/USD',
    name: 'Dogecoin / US Dollar',
    category: 'CRYPTO',
    price: 0.1080,
    change24h: 1.65,
    high24h: 0.1150,
    low24h: 0.1020,
    volume24h: '$1.4B',
    digits: 4,
    sparkline: [0.102, 0.105, 0.107, 0.108],
    icon: 'Ð'
  },
  {
    symbol: 'BNB/USD',
    name: 'BNB / US Dollar (Binance Coin)',
    category: 'CRYPTO',
    price: 585.40,
    change24h: 1.20,
    high24h: 595.00,
    low24h: 575.00,
    volume24h: '$1.2B',
    digits: 2,
    sparkline: [575, 580, 582, 585.4],
    icon: '🟡'
  },
  {
    symbol: 'ADA/USD',
    name: 'Cardano / US Dollar (ADA)',
    category: 'CRYPTO',
    price: 0.3650,
    change24h: 2.10,
    high24h: 0.3780,
    low24h: 0.3520,
    volume24h: '$450M',
    digits: 4,
    sparkline: [0.352, 0.36, 0.365],
    icon: '₳'
  },
  {
    symbol: 'AVAX/USD',
    name: 'Avalanche / US Dollar (AVAX)',
    category: 'CRYPTO',
    price: 24.80,
    change24h: 3.40,
    high24h: 25.90,
    low24h: 23.80,
    volume24h: '$380M',
    digits: 2,
    sparkline: [23.8, 24.2, 24.8],
    icon: '🔺'
  },
  {
    symbol: 'LINK/USD',
    name: 'Chainlink / US Dollar (LINK)',
    category: 'CRYPTO',
    price: 11.85,
    change24h: 2.80,
    high24h: 12.30,
    low24h: 11.40,
    volume24h: '$290M',
    digits: 2,
    sparkline: [11.4, 11.6, 11.85],
    icon: '🔗'
  },
  {
    symbol: 'NEAR/USD',
    name: 'NEAR Protocol / US Dollar',
    category: 'CRYPTO',
    price: 4.85,
    change24h: 5.10,
    high24h: 5.10,
    low24h: 4.55,
    volume24h: '$410M',
    digits: 2,
    sparkline: [4.55, 4.7, 4.85],
    icon: 'Ⓝ'
  },
  {
    symbol: 'SUI/USD',
    name: 'Sui Network / US Dollar',
    category: 'CRYPTO',
    price: 0.8950,
    change24h: 7.40,
    high24h: 0.9400,
    low24h: 0.8200,
    volume24h: '$350M',
    digits: 4,
    sparkline: [0.82, 0.86, 0.895],
    icon: '💧'
  },
  {
    symbol: 'PEPE/USD',
    name: 'Pepe / US Dollar',
    category: 'CRYPTO',
    price: 0.00000845,
    change24h: 8.90,
    high24h: 0.00000910,
    low24h: 0.00000780,
    volume24h: '$890M',
    digits: 8,
    sparkline: [0.0000078, 0.0000082, 0.00000845],
    icon: '🐸'
  },
  {
    symbol: 'SHIB/USD',
    name: 'Shiba Inu / US Dollar',
    category: 'CRYPTO',
    price: 0.00001420,
    change24h: 2.10,
    high24h: 0.00001480,
    low24h: 0.00001380,
    volume24h: '$310M',
    digits: 8,
    sparkline: [0.0000138, 0.000014, 0.0000142],
    icon: '🐕'
  },

  // --- 2. COMMODITIES & PRECIOUS METALS ---
  {
    symbol: 'XAU/USD',
    name: 'Gold Spot / U.S. Dollar (Forex / Commodities)',
    category: 'COMMODITIES',
    price: 2431.500,
    change24h: 0.85,
    high24h: 2445.600,
    low24h: 2418.200,
    volume24h: '$31.4B',
    digits: 3,
    sparkline: [2415, 2428, 2422, 2438, 2442, 2426, 2431.500],
    icon: '🥇'
  },
  {
    symbol: 'XAG/USD',
    name: 'Silver Spot / U.S. Dollar',
    category: 'COMMODITIES',
    price: 28.450,
    change24h: 1.40,
    high24h: 28.900,
    low24h: 27.950,
    volume24h: '$8.4B',
    digits: 3,
    sparkline: [27.95, 28.2, 28.45],
    icon: '🥈'
  },
  {
    symbol: 'USOIL',
    name: 'WTI Crude Oil Spot',
    category: 'COMMODITIES',
    price: 76.80,
    change24h: -0.65,
    high24h: 77.90,
    low24h: 75.80,
    volume24h: '$12.1B',
    digits: 2,
    sparkline: [77.5, 76.9, 76.8],
    icon: '🛢️'
  },

  // --- 3. INDIAN EQUITIES & INDICES (NSE / BSE) ---
  {
    symbol: 'NIFTY 50',
    name: 'NIFTY 50 Index (NSE India)',
    category: 'INDICES',
    price: 24367.50,
    change24h: -0.27,
    high24h: 24480.00,
    low24h: 24290.00,
    volume24h: '₹2.1T',
    digits: 2,
    sparkline: [24450, 24420, 24380, 24310, 24390, 24367.50],
    icon: '🇮🇳'
  },
  {
    symbol: 'BANK NIFTY',
    name: 'Nifty Bank Index (NSE India)',
    category: 'INDICES',
    price: 50480.00,
    change24h: -0.45,
    high24h: 50890.00,
    low24h: 50250.00,
    volume24h: '₹1.5T',
    digits: 2,
    sparkline: [50750, 50600, 50400, 50320, 50550, 50480.00],
    icon: '🏦'
  },
  {
    symbol: 'SENSEX',
    name: 'BSE SENSEX 30 Index',
    category: 'INDICES',
    price: 79705.90,
    change24h: -0.30,
    high24h: 80100.00,
    low24h: 79450.00,
    volume24h: '₹950B',
    digits: 2,
    sparkline: [79900, 79800, 79705.9],
    icon: '📊'
  },
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd (NSE)',
    category: 'STOCKS',
    price: 2965.40,
    change24h: 0.85,
    high24h: 2990.00,
    low24h: 2940.00,
    volume24h: '₹48B',
    digits: 2,
    sparkline: [2945, 2955, 2965.4],
    icon: '🔷'
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services (NSE)',
    category: 'STOCKS',
    price: 4215.80,
    change24h: 1.10,
    high24h: 4250.00,
    low24h: 4180.00,
    volume24h: '₹32B',
    digits: 2,
    sparkline: [4180, 4200, 4215.8],
    icon: '💼'
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd (NSE)',
    category: 'STOCKS',
    price: 1655.20,
    change24h: -0.40,
    high24h: 1675.00,
    low24h: 1640.00,
    volume24h: '₹41B',
    digits: 2,
    sparkline: [1670, 1660, 1655.2],
    icon: '🏦'
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd (NSE)',
    category: 'STOCKS',
    price: 1785.60,
    change24h: 1.45,
    high24h: 1805.00,
    low24h: 1760.00,
    volume24h: '₹28B',
    digits: 2,
    sparkline: [1760, 1775, 1785.6],
    icon: '🖥️'
  },
  {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Ltd (NSE)',
    category: 'STOCKS',
    price: 1045.30,
    change24h: 2.30,
    high24h: 1060.00,
    low24h: 1020.00,
    volume24h: '₹35B',
    digits: 2,
    sparkline: [1025, 1035, 1045.3],
    icon: '🚗'
  },

  // --- 4. GLOBAL INDICES & US TECH EQUITIES ---
  {
    symbol: 'SPX',
    name: 'S&P 500 Index (Wall Street)',
    category: 'INDICES',
    price: 5346.50,
    change24h: 0.47,
    high24h: 5360.20,
    low24h: 5320.10,
    volume24h: '$42.1B',
    digits: 2,
    sparkline: [5310, 5325, 5338, 5340, 5352, 5346.50],
    icon: '📈'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation (NASDAQ)',
    category: 'STOCKS',
    price: 128.40,
    change24h: 1.40,
    high24h: 130.50,
    low24h: 126.80,
    volume24h: '$28.4B',
    digits: 2,
    sparkline: [126, 127.2, 126.9, 128.1, 129.2, 128.40],
    icon: '🟩'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc. (NASDAQ)',
    category: 'STOCKS',
    price: 214.80,
    change24h: 2.15,
    high24h: 219.50,
    low24h: 209.80,
    volume24h: '$18.2B',
    digits: 2,
    sparkline: [210, 212, 214.8],
    icon: '⚡'
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc. (NASDAQ)',
    category: 'STOCKS',
    price: 221.50,
    change24h: 0.65,
    high24h: 223.40,
    low24h: 219.80,
    volume24h: '$14.6B',
    digits: 2,
    sparkline: [220, 220.8, 221.5],
    icon: '🍎'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation (NASDAQ)',
    category: 'STOCKS',
    price: 448.20,
    change24h: 0.90,
    high24h: 452.00,
    low24h: 444.50,
    volume24h: '$12.4B',
    digits: 2,
    sparkline: [445, 446.5, 448.2],
    icon: '🪟'
  },

  // --- 5. MAJOR FOREX CURRENCY PAIRS ---
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    category: 'FOREX',
    price: 1.0815,
    change24h: -0.12,
    high24h: 1.0845,
    low24h: 1.0792,
    volume24h: '$118B',
    digits: 4,
    sparkline: [1.0830, 1.0825, 1.0810, 1.0820, 1.0815],
    icon: '💶'
  },
  {
    symbol: 'GBP/USD',
    name: 'British Pound / US Dollar',
    category: 'FOREX',
    price: 1.2940,
    change24h: 0.25,
    high24h: 1.2985,
    low24h: 1.2910,
    volume24h: '$84B',
    digits: 4,
    sparkline: [1.292, 1.2935, 1.294],
    icon: '💷'
  },
  {
    symbol: 'USD/JPY',
    name: 'US Dollar / Japanese Yen',
    category: 'FOREX',
    price: 147.60,
    change24h: -0.35,
    high24h: 148.50,
    low24h: 146.90,
    volume24h: '$95B',
    digits: 2,
    sparkline: [148.1, 147.8, 147.6],
    icon: '💴'
  }
];

export const getMarketStatus = (asset: Asset): MarketStatus => {
  if (asset.category === 'CRYPTO') {
    return {
      isOpen: true,
      statusBadge: '24/7 LIVE FEED',
      reason: 'Cryptocurrency markets trade continuously with live Binance orderflow.',
      nextOpenTime: '24/7 Non-stop',
      isCrypto24x7: true
    };
  }

  if (asset.category === 'COMMODITIES' || asset.category === 'FOREX') {
    return {
      isOpen: true,
      statusBadge: 'GLOBAL MARKET OPEN',
      reason: 'Precious metals & global currency liquidity active across global desks.',
      nextOpenTime: 'Closes Friday 22:00 GMT',
      isCrypto24x7: false
    };
  }

  // NSE Indian Equities & Indices
  if (asset.category === 'INDICES' && (asset.symbol.includes('NIFTY') || asset.symbol.includes('SENSEX'))) {
    return {
      isOpen: true,
      statusBadge: 'NSE LIVE TICK',
      reason: 'National Stock Exchange of India (NSE) regular trading hours 09:15 - 15:30 IST.',
      nextOpenTime: 'Mon-Fri 09:15 IST',
      isCrypto24x7: false
    };
  }

  // US Equities (NYSE / NASDAQ)
  return {
    isOpen: true,
    statusBadge: 'MARKET OPEN',
    reason: 'Regular trading hours 09:30 - 16:00 EST. Real-time candlestick data feed active.',
    nextOpenTime: 'Mon-Fri 09:30 EST',
    isCrypto24x7: false
  };
};

export const getHistoricalCandles = (
  symbol: string,
  timeframe: Timeframe,
  count: number = 100
): Candle[] => {
  const asset = ASSET_LIST.find(a => a.symbol === symbol) || ASSET_LIST[0];
  const now = Math.floor(Date.now() / 1000);
  const tfSeconds: Record<Timeframe, number> = {
    '1m': 60,
    '5m': 300,
    '15m': 900,
    '1h': 3600,
    '4h': 14400,
    '1D': 86400
  };

  const step = tfSeconds[timeframe] || 900;
  const candles: Candle[] = [];
  let base = asset.price * 0.95;

  for (let i = count; i >= 0; i--) {
    const time = now - i * step;
    const volatility = asset.price * 0.005;
    const change = (Math.sin(i * 0.15) + (Math.random() - 0.48)) * volatility;
    const open = base;
    const close = base + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.6;
    const low = Math.min(open, close) - Math.random() * volatility * 0.6;
    const volume = Math.floor(Math.random() * 5000) + 500;

    candles.push({
      time,
      open: Number(open.toFixed(asset.digits)),
      high: Number(high.toFixed(asset.digits)),
      low: Number(low.toFixed(asset.digits)),
      close: Number(close.toFixed(asset.digits)),
      volume
    });

    base = close;
  }

  return candles;
};

export const generateCandleSeries = (
  param1: any = 'BTC/USD',
  param2: any = '15m',
  param3: any = 100
): Candle[] => {
  const symbol = typeof param1 === 'string' && isNaN(Number(param1)) ? param1 : 'BTC/USD';
  const tf: Timeframe = (typeof param2 === 'string' && ['1m', '5m', '15m', '1h', '4h', '1D'].includes(param2)
    ? param2
    : (typeof param3 === 'string' ? param3 : '15m')) as Timeframe;
  const count: number = typeof param2 === 'number' ? param2 : (typeof param3 === 'number' ? param3 : 100);
  return getHistoricalCandles(symbol, tf, count);
};

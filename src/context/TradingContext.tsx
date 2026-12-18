import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type {
  Asset,
  BacktestResult,
  BrokerIntegration,
  Candle,
  DrawingItem,
  IndicatorConfig,
  MarketSession,
  Order,
  Position,
  Strategy,
  SupportedLanguage,
  Timeframe,
  TradeJournalEntry
} from '../types';
import { ASSET_LIST, getMarketStatus, type MarketStatus } from '../data/mockMarketData';
import { getFixedHistoricalCandles } from '../data/historicalDataStore';
import { fetchLiveCryptoTicker, fetchLiveCryptoKlines, fetchInstantLivePrice, fetchAllLiveCryptoPrices } from '../services/liveMarketData';
import { PRESET_STRATEGIES, generateAIDecisionExplanation, type AIDecisionExplanation } from '../engine/aiStrategyEngine';
import { runBacktest } from '../engine/backtestEngine';
import { translations, type TranslationDictionary } from '../i18n/translations';

export type PlatformView =
  | 'HOME'
  | 'PRESENTATION'
  | 'CHART'
  | 'AI_STRATEGY'
  | 'YOUTUBE_IMPORT'
  | 'BACKTEST'
  | 'PAPER_TRADING'
  | 'TRADE_JOURNAL'
  | 'MARKET_SESSIONS'
  | 'PORTFOLIO'
  | 'BROKER_GATEWAY'
  | 'MARKET_INTEL'
  | 'ALPHA_ZOO'
  | 'AGENT_SWARM'
  | 'SHADOW_ACCOUNT'
  | 'LOGIN';

interface TradingContextType {
  activeAsset: Asset;
  setActiveAsset: (asset: Asset) => void;
  timeframe: Timeframe;
  setTimeframe: (tf: Timeframe) => void;
  candles: Candle[];
  livePrice: number;
  livePrices: Record<string, number>;
  priceChange: number;
  marketStatus: MarketStatus;
  indicatorConfig: IndicatorConfig;
  setIndicatorConfig: React.Dispatch<React.SetStateAction<IndicatorConfig>>;
  activeTab: PlatformView;
  setActiveTab: (view: PlatformView) => void;
  activeStrategy: Strategy;
  setActiveStrategy: (strat: Strategy) => void;
  strategies: Strategy[];
  addStrategy: (strat: Strategy) => void;
  backtestResult: BacktestResult | null;
  runStrategyBacktest: (strat?: Strategy, capital?: number) => void;
  demoBalance: number;
  resetDemoBalance: () => void;
  topUpDemoBalance: (amount?: number) => void;
  positions: Position[];
  orders: Order[];
  tradeJournal: TradeJournalEntry[];
  addJournalEntry: (entry: TradeJournalEntry) => void;
  exportJournalCSV: () => void;
  exportJournalPDF: () => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  aiCopilotOpen: boolean;
  setAiCopilotOpen: (open: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  orderPanelOpen: boolean;
  setOrderPanelOpen: React.Dispatch<React.SetStateAction<boolean>>;
  aiDecisionModal: { isOpen: boolean; data: AIDecisionExplanation | null };
  setAiDecisionModal: (val: { isOpen: boolean; data: AIDecisionExplanation | null }) => void;
  marketSessions: MarketSession[];
  sessionLockActive: boolean;
  setSessionLockActive: (active: boolean) => void;
  brokers: BrokerIntegration[];
  updateBroker: (broker: BrokerIntegration) => void;
  executePaperOrder: (side: 'BUY' | 'SELL', quantity: number, orderType: 'MARKET' | 'LIMIT', limitPrice?: number, sl?: number, tp?: number) => void;
  closePosition: (positionId: string) => void;
  drawings: DrawingItem[];
  addDrawing: (drawing: DrawingItem) => void;
  clearDrawings: () => void;
  activeDrawingTool: 'NONE' | 'TRENDLINE' | 'HORIZONTAL_LINE' | 'FIBONACCI' | 'RISK_REWARD_LONG' | 'RISK_REWARD_SHORT';
  setActiveDrawingTool: (tool: 'NONE' | 'TRENDLINE' | 'HORIZONTAL_LINE' | 'FIBONACCI' | 'RISK_REWARD_LONG' | 'RISK_REWARD_SHORT') => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  currentUser: { name: string; email: string } | null;
  loginUser: (email: string, name?: string) => void;
  logoutUser: () => void;
}

const defaultIndicatorConfig: IndicatorConfig = {
  ema9: true,
  ema21: true,
  ema50: false,
  ema200: false,
  rsi: true,
  macd: false,
  bollinger: false,
  orderBlocks: true,
  fairValueGaps: true,
  volumeProfile: true,
  supertrend: false,
  vwap: false,
  stochRsi: false,
  multiTimeframeEma: false
};

const initialBrokers: BrokerIntegration[] = [
  {
    id: 'BINANCE',
    name: 'Binance Futures & Spot (24/7 Live Feed)',
    logo: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=100&auto=format&fit=crop&q=80',
    connected: true,
    isTestnet: true,
    apiKeyMasked: 'vm_9824...f81a',
    apiSecretMasked: 'sec_771...99bc',
    supportedAssets: ['CRYPTO'],
    webhookUrl: 'https://api.anamark.io/v1/webhook/binance/live_982'
  },
  {
    id: 'ALPACA',
    name: 'Alpaca Markets (US Equities & Crypto)',
    logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=100&auto=format&fit=crop&q=80',
    connected: true,
    isTestnet: true,
    apiKeyMasked: 'PK_4419...2291',
    apiSecretMasked: 'SK_882...114a',
    supportedAssets: ['STOCKS', 'CRYPTO', 'INDICES'],
    webhookUrl: 'https://api.anamark.io/v1/webhook/alpaca/paper_441'
  },
  {
    id: 'IBKR',
    name: 'Interactive Brokers TWS API',
    logo: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=100&auto=format&fit=crop&q=80',
    connected: true,
    isTestnet: false,
    apiKeyMasked: 'ib_usr_55...44',
    apiSecretMasked: 'ib_sec_99...00',
    supportedAssets: ['FOREX', 'COMMODITIES', 'INDICES', 'STOCKS'],
    webhookUrl: 'https://api.anamark.io/v1/webhook/ibkr/tws_live'
  },
  {
    id: 'ZERODHA',
    name: 'Zerodha Kite Connect / AngelOne',
    logo: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=100&auto=format&fit=crop&q=80',
    connected: false,
    isTestnet: true,
    apiKeyMasked: 'kite_api_77...',
    apiSecretMasked: 'kite_sec_88...',
    supportedAssets: ['INDICES', 'STOCKS', 'COMMODITIES'],
    webhookUrl: 'https://api.anamark.io/v1/webhook/zerodha/kite_live'
  },
  {
    id: 'MT5',
    name: 'MetaTrader 5 (MT5 / cTrader)',
    logo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=100&auto=format&fit=crop&q=80',
    connected: true,
    isTestnet: true,
    apiKeyMasked: 'mt5_srv_11...99',
    apiSecretMasked: 'mt5_sec_33...77',
    supportedAssets: ['FOREX', 'COMMODITIES', 'INDICES'],
    webhookUrl: 'https://api.anamark.io/v1/webhook/mt5/bridge_ea'
  }
];

const initialSessions: MarketSession[] = [
  {
    id: 'session_sydney',
    name: 'Sydney Session',
    city: 'Sydney (AEST / Forex)',
    flag: '🇦🇺',
    openGmt: '22:00',
    closeGmt: '07:00',
    isOpenNow: true,
    killzoneName: 'Sydney Open Liquidity Accumulation',
    killzoneActive: true,
    timeUntilNextEvent: 'Active Now'
  },
  {
    id: 'session_tokyo',
    name: 'Tokyo Session',
    city: 'Tokyo (JST / Forex)',
    flag: '🇯🇵',
    openGmt: '00:00',
    closeGmt: '09:00',
    isOpenNow: true,
    killzoneName: 'Asian Range High/Low Liquidity Setup',
    killzoneActive: true,
    timeUntilNextEvent: 'Active Now'
  },
  {
    id: 'session_london',
    name: 'London Session',
    city: 'London (BST / Forex)',
    flag: '🇬🇧',
    openGmt: '08:00',
    closeGmt: '17:00',
    isOpenNow: true,
    killzoneName: 'London Judas Swing & Open Expansion',
    killzoneActive: true,
    timeUntilNextEvent: 'Active Now'
  },
  {
    id: 'session_ny',
    name: 'New York Session',
    city: 'New York (EDT / Forex)',
    flag: '🇺🇸',
    openGmt: '13:00',
    closeGmt: '22:00',
    isOpenNow: false,
    killzoneName: 'NY Silver Bullet & AM Expansion',
    killzoneActive: false,
    timeUntilNextEvent: 'Opens 13:00 UTC'
  },
  {
    id: 'session_india',
    name: 'Indian Markets',
    city: 'Mumbai (NSE / BSE)',
    flag: '🇮🇳',
    openGmt: '03:45',
    closeGmt: '10:00',
    isOpenNow: false,
    killzoneName: 'NSE Morning Opening Volatility',
    killzoneActive: false,
    timeUntilNextEvent: 'Opens 09:15 AM IST'
  },
  {
    id: 'session_crypto',
    name: 'Crypto Global Markets',
    city: 'Global Decentralized (24/7)',
    flag: '🌐',
    openGmt: '00:00',
    closeGmt: '24:00',
    isOpenNow: true,
    killzoneName: '24/7/365 Non-Stop Open Session',
    killzoneActive: true,
    timeUntilNextEvent: 'Always Active (24/7)'
  }
];

const initialJournal: TradeJournalEntry[] = [
  {
    id: 'journal_1',
    symbol: 'BTC/USD',
    side: 'BUY',
    entryPrice: 64750.00,
    exitPrice: 64997.50,
    quantity: 0.5,
    pnl: 123.75,
    pnlPercent: 0.38,
    entryTime: Date.now() - 86400000 * 1.2,
    exitTime: Date.now() - 86400000 * 1.1,
    strategyName: 'Crypto 9/21 EMA Momentum Breakout',
    aiDecisionRationale: {
      marketStructure: 'Clean Bullish BOS sweeping local 15m range resistance',
      confluenceFactors: [
        '9 EMA crossed above 21 EMA on 15m timeframe',
        'RSI held above 52 baseline momentum support',
        'High-volume rejection off key institutional demand zone'
      ],
      confluenceScore: 96,
      riskRewardRatio: 2.5,
      riskLevel: 'LOW',
      exitReason: 'TAKE_PROFIT_HIT'
    },
    tags: ['Crypto', 'Bitcoin', 'EMA_Cross', 'TrendFollowing'],
    notes: 'Flawless execution on 24/7 live Binance crypto feed.',
    emotionalRating: 'DISCIPLINED'
  }
];

const TradingContext = createContext<TradingContextType | undefined>(undefined);

export const TradingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Default to 24/7 Live Bitcoin BTC/USD at ~$64,997.50
  const [activeAsset, setActiveAssetInternal] = useState<Asset>(ASSET_LIST[0]);
  const [timeframe, setTimeframeInternal] = useState<Timeframe>('15m');
  const [candles, setCandles] = useState<Candle[]>(() =>
    getFixedHistoricalCandles(ASSET_LIST[0].symbol, '15m', 240)
  );
  const [livePrice, setLivePrice] = useState<number>(ASSET_LIST[0].price);
  const [livePrices, setLivePrices] = useState<Record<string, number>>(() => {
    const initialMap: Record<string, number> = {};
    ASSET_LIST.forEach(a => {
      initialMap[a.symbol] = a.price;
    });
    return initialMap;
  });
  const [priceChange, setPriceChange] = useState<number>(ASSET_LIST[0].change24h);
  const [marketStatus, setMarketStatus] = useState<MarketStatus>(() => getMarketStatus(ASSET_LIST[0]));

  const [indicatorConfig, setIndicatorConfig] = useState<IndicatorConfig>(defaultIndicatorConfig);
  const [activeTab, setActiveTab] = useState<PlatformView>('HOME');
  const [strategies, setStrategies] = useState<Strategy[]>(PRESET_STRATEGIES);
  const [activeStrategy, setActiveStrategy] = useState<Strategy>(PRESET_STRATEGIES[0]);
  
  // Deterministic Initial Backtest Result on Fixed Historical Candles
  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(() =>
    runBacktest(
      PRESET_STRATEGIES[0],
      getFixedHistoricalCandles(ASSET_LIST[0].symbol, '15m', 240),
      50000
    )
  );

  const [demoBalance, setDemoBalance] = useState<number>(100000.0);
  const [positions, setPositions] = useState<Position[]>([
    {
      id: 'pos_init_btc',
      symbol: 'BTC/USD',
      side: 'BUY',
      entryPrice: 64750.00,
      currentPrice: 64997.50,
      quantity: 0.5,
      unrealizedPnL: 123.75,
      unrealizedPnLPercent: 0.38,
      takeProfit: 65800.00,
      stopLoss: 64200.00,
      entryTime: Date.now() - 3600000,
      aiConfluenceScore: 96
    }
  ]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tradeJournal, setTradeJournal] = useState<TradeJournalEntry[]>(initialJournal);
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [aiCopilotOpen, setAiCopilotOpen] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false); // Collapsible on user click
  const [orderPanelOpen, setOrderPanelOpen] = useState<boolean>(false); // Collapsible on user demand
  const [aiDecisionModal, setAiDecisionModal] = useState<{
    isOpen: boolean;
    data: AIDecisionExplanation | null;
  }>({ isOpen: false, data: null });
  const [marketSessions] = useState<MarketSession[]>(initialSessions);
  const [sessionLockActive, setSessionLockActive] = useState<boolean>(false);
  const [brokers, setBrokers] = useState<BrokerIntegration[]>(initialBrokers);

  // Theme State (persistent)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return (localStorage.getItem('anamark-theme') as 'dark' | 'light') || 'dark'; } catch { return 'dark'; }
  });
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('anamark-theme', next); } catch {}
      return next;
    });
  };

  // Synchronize theme to document root & body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.body.setAttribute('data-theme', theme);
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Auth User State
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const stored = localStorage.getItem('anamark-user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const loginUser = (email: string, name?: string) => {
    const userObj = {
      name: name || email.split('@')[0],
      email
    };
    setCurrentUser(userObj);
    try {
      localStorage.setItem('anamark-user', JSON.stringify(userObj));
    } catch {}
  };

  const logoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('anamark-user');
    } catch {}
  };

  // Drawing Tools State
  const [drawings, setDrawings] = useState<DrawingItem[]>([]);
  const [activeDrawingTool, setActiveDrawingTool] = useState<
    'NONE' | 'TRENDLINE' | 'HORIZONTAL_LINE' | 'FIBONACCI' | 'RISK_REWARD_LONG' | 'RISK_REWARD_SHORT'
  >('NONE');

  const addDrawing = (d: DrawingItem) => {
    setDrawings(prev => [...prev, d]);
  };

  const clearDrawings = () => {
    setDrawings([]);
  };

  // Asset switcher with Live Binance API fetching
  const setActiveAsset = (asset: Asset) => {
    setActiveAssetInternal(asset);
    setLivePrice(asset.price);
    setPriceChange(asset.change24h);
    setMarketStatus(getMarketStatus(asset));
    
    // Fixed historical series for backtesting and analysis
    const newCandles = getFixedHistoricalCandles(asset.symbol, timeframe, 240);
    setCandles(newCandles);

    // If Crypto, fetch live Binance real-time klines and instant spot price
    if (asset.category === 'CRYPTO') {
      fetchLiveCryptoKlines(asset.symbol, timeframe).then(liveBars => {
        if (liveBars && liveBars.length > 0) {
          setCandles(liveBars);
        }
      });
      fetchInstantLivePrice(asset.symbol).then(instPrice => {
        if (instPrice) {
          setLivePrice(instPrice);
        }
      });
      fetchLiveCryptoTicker(asset.symbol).then(ticker => {
        if (ticker) {
          setPriceChange(ticker.change24h);
        }
      });
    }
  };

  // Timeframe switcher with fixed historical backing
  const setTimeframe = (tf: Timeframe) => {
    setTimeframeInternal(tf);
    if (activeAsset.category === 'CRYPTO') {
      fetchLiveCryptoKlines(activeAsset.symbol, tf).then(liveBars => {
        if (liveBars && liveBars.length > 0) {
          setCandles(liveBars);
        } else {
          setCandles(getFixedHistoricalCandles(activeAsset.symbol, tf, 240));
        }
      });
    } else {
      setCandles(getFixedHistoricalCandles(activeAsset.symbol, tf, 240));
    }
  };

  // Initial live fetch on mount for crypto
  useEffect(() => {
    if (activeAsset.category === 'CRYPTO') {
      fetchInstantLivePrice(activeAsset.symbol).then(instPrice => {
        if (instPrice) {
          setLivePrice(instPrice);
        }
      });
      fetchLiveCryptoTicker(activeAsset.symbol).then(ticker => {
        if (ticker) {
          setPriceChange(ticker.change24h);
        }
      });
      fetchLiveCryptoKlines(activeAsset.symbol, timeframe).then(liveBars => {
        if (liveBars && liveBars.length > 0) {
          setCandles(liveBars);
        }
      });
    }
  }, [activeAsset.symbol, activeAsset.category, timeframe]);

  // Real-time live polling & micro-ticking:
  useEffect(() => {
    const currentStatus = getMarketStatus(activeAsset);
    setMarketStatus(currentStatus);

    if (!currentStatus.isOpen) {
      setLivePrice(activeAsset.price);
      return;
    }

    // Instant spot sync every 3.5 seconds
    const binanceSyncTimer = setInterval(() => {
      fetchAllLiveCryptoPrices().then(prices => {
        if (prices && Object.keys(prices).length > 0) {
          setLivePrices(prev => ({ ...prev, ...prices }));
          if (prices[activeAsset.symbol]) {
            setLivePrice(prices[activeAsset.symbol]);
          }
        }
      });
    }, 3500);

    // Micro-tick animation loop
    const microTickTimer = setInterval(() => {
      const volatility = activeAsset.price * 0.0001;
      const delta = (Math.random() - 0.49) * volatility;
      
      setLivePrice(prev => {
        const nextPrice = Number((prev + delta).toFixed(activeAsset.digits));
        
        // Update active candle
        setCandles(oldCandles => {
          if (oldCandles.length === 0) return oldCandles;
          const copy = [...oldCandles];
          const last = { ...copy[copy.length - 1] };
          last.close = nextPrice;
          last.high = Math.max(last.high, nextPrice);
          last.low = Math.min(last.low, nextPrice);
          copy[copy.length - 1] = last;
          return copy;
        });

        // Update unrealized PnL on positions
        setPositions(oldPos =>
          oldPos.map(pos => {
            if (pos.symbol !== activeAsset.symbol) return pos;
            const diff = pos.side === 'BUY' ? nextPrice - pos.entryPrice : pos.entryPrice - nextPrice;
            const pnl = diff * pos.quantity;
            const pnlPercent = (diff / pos.entryPrice) * 100;
            return {
              ...pos,
              currentPrice: nextPrice,
              unrealizedPnL: Number(pnl.toFixed(2)),
              unrealizedPnLPercent: Number(pnlPercent.toFixed(2))
            };
          })
        );

        return nextPrice;
      });
    }, 1200);

    return () => {
      clearInterval(binanceSyncTimer);
      clearInterval(microTickTimer);
    };
  }, [activeAsset]);

  const addStrategy = (strat: Strategy) => {
    setStrategies(prev => [strat, ...prev]);
    setActiveStrategy(strat);
  };

  /**
   * Deterministic Backtesting:
   * Uses fixed historical candlestick dataset for the strategy's timeframe and asset.
   * Produces 100% consistent, repeatable, reproducible, and accurate data every time!
   */
  const runStrategyBacktest = (strat?: Strategy, capital: number = 50000) => {
    const targetStrat = strat || activeStrategy;
    const fixedHistoricalCandles = getFixedHistoricalCandles(activeAsset.symbol, targetStrat.timeframe, 260);
    const res = runBacktest(targetStrat, fixedHistoricalCandles, capital);
    setBacktestResult(res);
  };

  const topUpDemoBalance = (amount: number = 10000) => {
    setDemoBalance(prev => prev + amount);
  };

  const resetDemoBalance = () => {
    setDemoBalance(100000.0);
    setPositions([]);
    setOrders([]);
  };

  const addJournalEntry = (entry: TradeJournalEntry) => {
    setTradeJournal(prev => [entry, ...prev]);
  };

  const exportJournalCSV = () => {
    const headers = 'ID,Symbol,Side,EntryPrice,ExitPrice,Quantity,PnL,PnLPercent,Strategy,ExitReason,Time\n';
    const rows = tradeJournal
      .map(
        j =>
          `${j.id},${j.symbol},${j.side},${j.entryPrice},${j.exitPrice},${j.quantity},${j.pnl},${j.pnlPercent}%,${j.strategyName},${j.aiDecisionRationale.exitReason},${new Date(j.entryTime).toISOString()}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ANAMARK_Trade_Journal_${Date.now()}.csv`;
    link.click();
  };

  const exportJournalPDF = () => {
    window.print();
  };

  const updateBroker = (b: BrokerIntegration) => {
    setBrokers(prev => prev.map(item => (item.id === b.id ? b : item)));
  };

  const executePaperOrder = (
    side: 'BUY' | 'SELL',
    quantity: number,
    orderType: 'MARKET' | 'LIMIT',
    limitPrice?: number,
    sl?: number,
    tp?: number
  ) => {
    const execPrice = orderType === 'MARKET' ? livePrice : (limitPrice || livePrice);
    const cost = execPrice * quantity;

    if (demoBalance < cost && side === 'BUY') {
      alert('Insufficient demo virtual balance!');
      return;
    }

    const orderId = `ord_${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      symbol: activeAsset.symbol,
      side,
      type: orderType,
      price: execPrice,
      quantity,
      status: 'FILLED',
      timestamp: Date.now(),
      executedPrice: execPrice,
      stopLoss: sl,
      takeProfit: tp
    };

    setOrders(prev => [newOrder, ...prev]);

    const newPosition: Position = {
      id: `pos_${Date.now()}`,
      symbol: activeAsset.symbol,
      side,
      entryPrice: execPrice,
      currentPrice: livePrice,
      quantity,
      unrealizedPnL: 0,
      unrealizedPnLPercent: 0,
      takeProfit: tp || (side === 'BUY' ? execPrice * 1.025 : execPrice * 0.975),
      stopLoss: sl || (side === 'BUY' ? execPrice * 0.99 : execPrice * 1.01),
      entryTime: Date.now(),
      aiConfluenceScore: 95
    };

    setPositions(prev => [newPosition, ...prev]);

    // Open AI Decision Rationale Modal
    const explanation = generateAIDecisionExplanation(
      side === 'BUY' ? 'BUY_LONG' : 'SELL_SHORT',
      activeAsset.symbol,
      execPrice,
      52
    );
    setAiDecisionModal({ isOpen: true, data: explanation });
  };

  const closePosition = (posId: string) => {
    const pos = positions.find(p => p.id === posId);
    if (!pos) return;

    const finalPnL = pos.unrealizedPnL;
    const finalPnLPercent = pos.unrealizedPnLPercent;

    setDemoBalance(prev => prev + (pos.entryPrice * pos.quantity) + finalPnL);
    setPositions(prev => prev.filter(p => p.id !== posId));

    // Record in Trade Journal
    const journalEntry: TradeJournalEntry = {
      id: `j_${Date.now()}`,
      symbol: pos.symbol,
      side: pos.side,
      entryPrice: pos.entryPrice,
      exitPrice: livePrice,
      quantity: pos.quantity,
      pnl: finalPnL,
      pnlPercent: finalPnLPercent,
      entryTime: pos.entryTime,
      exitTime: Date.now(),
      strategyName: activeStrategy.name,
      aiDecisionRationale: {
        marketStructure: `Dynamic closure at $${livePrice.toFixed(activeAsset.digits)}`,
        confluenceFactors: [
          'Position closed in strict alignment with risk management threshold',
          'SMC Structural target fulfilled'
        ],
        confluenceScore: pos.aiConfluenceScore,
        riskRewardRatio: activeStrategy.riskRewardRatio,
        riskLevel: 'LOW',
        exitReason: finalPnL >= 0 ? 'TAKE_PROFIT_HIT' : 'STOP_LOSS_HIT'
      },
      tags: [pos.symbol.replace('/', ''), pos.side, 'LivePaper'],
      notes: `Closed with ${finalPnL >= 0 ? '+' : ''}$${finalPnL.toFixed(2)} (${finalPnLPercent}%) outcome.`,
      emotionalRating: finalPnL >= 0 ? 'DISCIPLINED' : 'CALM'
    };

    addJournalEntry(journalEntry);
  };

  const currentDict = translations[language] || translations.en;

  return (
    <TradingContext.Provider
      value={{
        activeAsset,
        setActiveAsset,
        timeframe,
        setTimeframe,
        candles,
        livePrice,
        livePrices,
        priceChange,
        marketStatus,
        indicatorConfig,
        setIndicatorConfig,
        activeTab,
        setActiveTab,
        activeStrategy,
        setActiveStrategy,
        strategies,
        addStrategy,
        backtestResult,
        runStrategyBacktest,
        demoBalance,
        resetDemoBalance,
        topUpDemoBalance,
        positions,
        orders,
        tradeJournal,
        addJournalEntry,
        exportJournalCSV,
        exportJournalPDF,
        language,
        setLanguage,
        t: currentDict,
        aiCopilotOpen,
        setAiCopilotOpen,
        sidebarOpen,
        setSidebarOpen,
        orderPanelOpen,
        setOrderPanelOpen,
        aiDecisionModal,
        setAiDecisionModal,
        marketSessions,
        sessionLockActive,
        setSessionLockActive,
        brokers,
        updateBroker,
        executePaperOrder,
        closePosition,
        drawings,
        addDrawing,
        clearDrawings,
        activeDrawingTool,
        setActiveDrawingTool,
        theme,
        toggleTheme,
        currentUser,
        loginUser,
        logoutUser
      }}
    >
      {children}
    </TradingContext.Provider>
  );
};

export const useTrading = () => {
  const context = useContext(TradingContext);
  if (!context) {
    throw new Error('useTrading must be used within a TradingProvider');
  }
  return context;
};

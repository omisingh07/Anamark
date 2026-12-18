export type AssetClass = 'CRYPTO' | 'FOREX' | 'STOCKS' | 'COMMODITIES' | 'INDICES';

export interface Asset {
  symbol: string;
  name: string;
  category: AssetClass;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  digits: number;
  sparkline: number[];
  icon: string;
}

export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1D';

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface IndicatorConfig {
  ema9: boolean;
  ema21: boolean;
  ema50: boolean;
  ema200: boolean;
  rsi: boolean;
  macd: boolean;
  bollinger: boolean;
  orderBlocks: boolean;
  fairValueGaps: boolean;
  volumeProfile: boolean;
  supertrend: boolean;
  vwap: boolean;
  stochRsi: boolean;
  multiTimeframeEma: boolean;
}

export type OrderType = 'MARKET' | 'LIMIT' | 'STOP_LOSS' | 'TAKE_PROFIT';
export type OrderSide = 'BUY' | 'SELL';
export type OrderStatus = 'PENDING' | 'FILLED' | 'CANCELLED' | 'REJECTED';

export interface Order {
  id: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  price: number;
  quantity: number;
  takeProfit?: number;
  stopLoss?: number;
  status: OrderStatus;
  timestamp: number;
  executedPrice?: number;
  aiRationale?: string;
  screenshotUrl?: string;
}

export interface Position {
  id: string;
  symbol: string;
  side: OrderSide;
  entryPrice: number;
  currentPrice: number;
  quantity: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  takeProfit?: number;
  stopLoss?: number;
  entryTime: number;
  aiConfluenceScore: number;
}

export type RuleType = 'ENTRY_LONG' | 'ENTRY_SHORT' | 'EXIT_LONG' | 'EXIT_SHORT' | 'RISK_MANAGEMENT';

export interface StrategyRule {
  id: string;
  type: RuleType;
  indicatorA: string;
  operator: '>' | '<' | '>=' | '<=' | 'CROSSES_ABOVE' | 'CROSSES_BELOW' | 'EQUALS' | 'BETWEEN';
  indicatorB: string;
  value?: number;
  timeframe: Timeframe;
  description: string;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  timeframe: Timeframe;
  assetClass: AssetClass;
  targetSymbols: string[];
  rules: StrategyRule[];
  riskPerTradePercent: number;
  riskRewardRatio: number;
  stopLossAtrMultiplier: number;
  sessionFilter: 'LONDON' | 'NEW_YORK' | 'ASIAN' | 'INDIAN' | 'LONDON_NY_OVERLAP' | 'ANY';
  source: 'PLAIN_ENGLISH' | 'YOUTUBE_IMPORT' | 'PRESET' | 'MANUAL';
  sourceUrl?: string;
  createdAt: number;
  author: string;
  winRateEstimate: number;
}

export interface BacktestTrade {
  id: string;
  entryIndex: number;
  exitIndex: number;
  entryTime: number;
  exitTime: number;
  side: OrderSide;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  pnl: number;
  pnlPercent: number;
  exitReason: 'TP' | 'SL' | 'SIGNAL_EXIT' | 'END_OF_DATA';
  aiReason: string;
}

export interface BacktestResult {
  strategyId: string;
  strategyName: string;
  symbol: string;
  timeframe: Timeframe;
  initialCapital: number;
  finalCapital: number;
  netProfit: number;
  netProfitPercent: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRatePercent: number;
  profitFactor: number;
  maxDrawdownPercent: number;
  maxDrawdownDollar: number;
  sharpeRatio: number;
  sortinoRatio: number;
  avgTradeProfit: number;
  avgWin: number;
  avgLoss: number;
  winLossRatio: number;
  expectancy: number;
  maxConsecutiveWins: number;
  maxConsecutiveLosses: number;
  equityCurve: { time: number; equity: number; drawdownPercent: number }[];
  trades: BacktestTrade[];
  monthlyReturns: { month: string; year: number; returnPercent: number }[];
  monteCarloRuns: { runId: number; finalEquity: number; path: number[] }[];
}

export interface YouTubeStrategyAnalysis {
  url: string;
  videoTitle: string;
  channelName: string;
  thumbnailUrl: string;
  duration: string;
  extractedStrategy: {
    name: string;
    summary: string;
    recommendedAssetClass: AssetClass;
    recommendedTimeframe: Timeframe;
    indicators: string[];
    entryRulesLong: string[];
    entryRulesShort: string[];
    stopLossRule: string;
    takeProfitRule: string;
    riskManagementNotes: string;
    claimedWinRate: string;
    difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  };
}

export interface TradeJournalEntry {
  id: string;
  symbol: string;
  side: OrderSide;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  pnl: number;
  pnlPercent: number;
  entryTime: number;
  exitTime: number;
  strategyName: string;
  aiDecisionRationale: {
    marketStructure: string;
    confluenceFactors: string[];
    confluenceScore: number;
    riskRewardRatio: number;
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    exitReason: string;
  };
  screenshotDataUrl?: string;
  tags: string[];
  notes: string;
  emotionalRating: 'DISCIPLINED' | 'FOMO' | 'GREED' | 'FEAR' | 'CALM';
}

export interface MarketSession {
  id: string;
  name: string;
  city: string;
  flag: string;
  openGmt: string;
  closeGmt: string;
  isOpenNow: boolean;
  killzoneName: string;
  killzoneActive: boolean;
  timeUntilNextEvent: string;
}

export interface BrokerIntegration {
  id: 'BINANCE' | 'ALPACA' | 'IBKR' | 'ZERODHA' | 'MT5';
  name: string;
  logo: string;
  connected: boolean;
  isTestnet: boolean;
  testnetMode?: boolean;
  status?: string;
  apiKeyMasked: string;
  apiSecretMasked: string;
  supportedAssets: AssetClass[];
  assetCoverage?: string[];
  webhookUrl: string;
}

export interface DrawingItem {
  id: string;
  type: 'TRENDLINE' | 'HORIZONTAL_LINE' | 'FIBONACCI' | 'RISK_REWARD_LONG' | 'RISK_REWARD_SHORT' | 'PRICE_RULER' | 'FIB_EXTENSION' | 'RECTANGLE';
  x1: number;
  y1: number;
  x2?: number;
  y2?: number;
  price1: number;
  price2?: number;
  color: string;
  label?: string;
}

export type SupportedLanguage = 'en' | 'es' | 'hi' | 'ja' | 'de' | 'zh' | 'fr' | 'ar';

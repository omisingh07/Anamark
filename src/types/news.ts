// ============================================================
// ANAMARK — Market Intelligence Type System
// All types used across the News & Market Intelligence module.
// ============================================================

export type ImpactLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'MINIMAL';
export type SentimentType = 'BULLISH' | 'BEARISH' | 'NEUTRAL' | 'MIXED';
export type NewsCategory =
  | 'MACRO'
  | 'CRYPTO'
  | 'FOREX'
  | 'INSTITUTIONAL'
  | 'REGULATION'
  | 'ETF'
  | 'ON_CHAIN'
  | 'CENTRAL_BANK'
  | 'EARNINGS'
  | 'GEOPOLITICAL';

export type SourceQuality = 1 | 2 | 3 | 4 | 5;
export type SourceVerification = 'VERIFIED' | 'UNCONFIRMED';

export interface AssetSentiment {
  asset: string;       // e.g. "BTC", "USD", "EUR/USD"
  sentiment: SentimentType;
  note: string;        // "Potentially supportive", "Historically associated with bearish pressure"
}

export interface MarketReaction {
  priceChange: number;        // % change after event
  volumeChange: number;       // % change in volume
  timeWindowMinutes: number;  // observation window
  priceBefore: number;
  priceAfter: number;
  note: string;               // "Price and volume both increased following the event..."
}

export interface NewsArticle {
  id: string;
  headline: string;
  summary: string;             // 1–2 sentence plain summary
  aiInterpretation: string;    // Structured, no markdown symbols in output
  source: string;
  sourceUrl: string;
  sourceQuality: SourceQuality;   // 1–5 stars
  verification: SourceVerification;
  publishedAt: string;            // ISO 8601
  category: NewsCategory;
  sentiment: SentimentType;
  impactLevel: ImpactLevel;
  impactScore: number;            // 0–100
  impactScoreMethodology: string; // Short explanation of how score was derived
  affectedAssets: AssetSentiment[];
  marketReaction?: MarketReaction;
  tags: string[];
  isDemo: boolean;
}

export interface MacroEvent {
  id: string;
  time: string;           // "09:30" local display time
  timeUtc: string;        // ISO 8601
  country: string;
  countryCode: string;    // ISO 3166 alpha-2 for flag
  countryFlag: string;    // Emoji flag
  event: string;
  previous: string;
  forecast: string;
  actual: string | null;  // null = upcoming
  impactLevel: ImpactLevel;
  affectedCurrencies: string[];
  aiInterpretation: string | null; // null = upcoming
  isUpcoming: boolean;
  surprise?: 'BEAT' | 'MISS' | 'IN_LINE'; // null for upcoming
  isDemo: boolean;
}

export interface InstitutionalFlow {
  id: string;
  metric: string;
  value: string;
  change: string;
  trend: 'UP' | 'DOWN' | 'NEUTRAL';
  sentiment: SentimentType;
  period: string;        // "24h", "7d"
  interpretation: string;
  isDemo: boolean;
}

export interface CryptoIntelEvent {
  id: string;
  type: 'REGULATION' | 'ETF' | 'EXCHANGE' | 'ON_CHAIN' | 'INSTITUTIONAL' | 'DERIVATIVES';
  headline: string;
  details: string;
  impactLevel: ImpactLevel;
  affectedAssets: string[];
  sentiment: SentimentType;
  source: string;
  publishedAt: string;
  isDemo: boolean;
}

export interface CentralBankProfile {
  id: string;
  name: string;
  shortName: string;
  country: string;
  flag: string;
  currency: string;
  currentRate: string;
  previousRate: string;
  nextMeeting: string;
  lastDecision: string;
  stance: SentimentType;  // BEARISH = hawkish, BULLISH = dovish for currency
  stanceLabel: string;    // "Hawkish", "Dovish", "Neutral", "Data Dependent"
  isDemo: boolean;
}

export interface WhyMovingFactor {
  rank: number;
  title: string;
  description: string;
  impact: ImpactLevel;
  category: string;
}

export interface MarketConfirmation {
  metric: string;
  value: string;
  trend: 'UP' | 'DOWN' | 'NEUTRAL';
  sentiment: SentimentType;
}

export interface WhyMovingAnalysis {
  asset: string;
  price: number;
  priceChange: number;
  direction: 'UP' | 'DOWN';
  factors: WhyMovingFactor[];
  marketConfirmation: MarketConfirmation[];
  anamarkView: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  generatedAt: string;
  disclaimer: string;
  isDemo: boolean;
}

// Provider abstraction interface — swap mock for real APIs without changing components
export interface INewsProvider {
  getNews(category?: NewsCategory, limit?: number): Promise<NewsArticle[]>;
  getMacroEvents(daysAhead?: number): Promise<MacroEvent[]>;
  getInstitutionalFlows(): Promise<InstitutionalFlow[]>;
  getCryptoIntelEvents(): Promise<CryptoIntelEvent[]>;
  getCentralBanks(): Promise<CentralBankProfile[]>;
  getWhyMovingAnalysis(asset: string): Promise<WhyMovingAnalysis>;
}

export type NewsTab = 'ALL' | 'FOREX' | 'CRYPTO' | 'MACRO' | 'INSTITUTIONAL';
export type NewsFilter = {
  search: string;
  category: NewsCategory | 'ALL';
  impact: ImpactLevel | 'ALL';
  sentiment: SentimentType | 'ALL';
};

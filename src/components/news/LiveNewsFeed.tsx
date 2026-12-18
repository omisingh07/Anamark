import React, { useEffect, useState, useCallback, useRef } from 'react';
import type { LiveNewsItem, NewsImpact, NewsComment } from '../../services/liveNewsService';
import { useTrading } from '../../context/TradingContext';
import {
  Search,
  ArrowRight,
  Bitcoin,
  ExternalLink,
  MessageSquare,
  ChevronDown,
  RefreshCw,
  Volume2,
  VolumeX,
  Radio,
  DollarSign,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  Tag
} from 'lucide-react';

export type FeedTab = 'ALL' | 'CRYPTO' | 'FOREX' | 'SAVED';

// ── INSTITUTIONAL 3D FOLDER SVGS ──
export const RedFolderIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="15" height="12" viewBox="0 0 15 12" fill="none" className={`inline-block shrink-0 align-middle ${className}`}>
    <path d="M1 2C1 1.44772 1.44772 1 2 1H5L6.5 2.5H13C13.5523 2.5 14 2.94772 14 3.5V10C14 10.5523 13.5523 11 13 11H2C1.44772 11 1 10.5523 1 10V2Z" fill="#DC2626" stroke="#991B1B" strokeWidth="0.8"/>
    <path d="M1 4.5H14" stroke="#EF4444" strokeWidth="0.8"/>
  </svg>
);

export const OrangeFolderIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="15" height="12" viewBox="0 0 15 12" fill="none" className={`inline-block shrink-0 align-middle ${className}`}>
    <path d="M1 2C1 1.44772 1.44772 1 2 1H5L6.5 2.5H13C13.5523 2.5 14 2.94772 14 3.5V10C14 10.5523 13.5523 11 13 11H2C1.44772 11 1 10.5523 1 10V2Z" fill="#D97706" stroke="#92400E" strokeWidth="0.8"/>
    <path d="M1 4.5H14" stroke="#F59E0B" strokeWidth="0.8"/>
  </svg>
);

export const YellowFolderIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="15" height="12" viewBox="0 0 15 12" fill="none" className={`inline-block shrink-0 align-middle ${className}`}>
    <path d="M1 2C1 1.44772 1.44772 1 2 1H5L6.5 2.5H13C13.5523 2.5 14 2.94772 14 3.5V10C14 10.5523 13.5523 11 13 11H2C1.44772 11 1 10.5523 1 10V2Z" fill="#CA8A04" stroke="#854D0E" strokeWidth="0.8"/>
    <path d="M1 4.5H14" stroke="#EAB308" strokeWidth="0.8"/>
  </svg>
);

export const DocumentNewsIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-[#667085] shrink-0 mt-0.5">
    <path d="M3 2a1 1 0 011-1h6.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V14a1 1 0 01-1 1H4a1 1 0 01-1-1V2zm7 0v3a1 1 0 001 1h3L10 2zM5 8a.5.5 0 000 1h6a.5.5 0 000-1H5zm0 2.5a.5.5 0 000 1h6a.5.5 0 000-1H5zm0 2.5a.5.5 0 000 1h4a.5.5 0 000-1H5z"/>
  </svg>
);

// Central Bank Rates List
const CENTRAL_BANK_RATES = [
  { flag: '🇦🇺', currency: 'AUD', rate: '4.35%', country: 'Australia' },
  { flag: '🇬🇧', currency: 'GBP', rate: '3.75%', country: 'United Kingdom' },
  { flag: '🇺🇸', currency: 'USD', rate: '3.75%', country: 'United States' },
  { flag: '🇳🇿', currency: 'NZD', rate: '2.50%', country: 'New Zealand' },
  { flag: '🇪🇺', currency: 'EUR', rate: '2.40%', country: 'Eurozone' },
  { flag: '🇨🇦', currency: 'CAD', rate: '2.25%', country: 'Canada' },
  { flag: '🇯🇵', currency: 'JPY', rate: '<1.00%', country: 'Japan' },
  { flag: '🇨🇭', currency: 'CHF', rate: '0.00%', country: 'Switzerland' },
  { flag: '🇮🇳', currency: 'INR', rate: '6.50%', country: 'India' }
];

// Top Crypto Asset Rates for CoinDesk Tab
const TOP_CRYPTO_ASSETS = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$64,894', change: '+2.4%', isPositive: true },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,485', change: '+3.8%', isPositive: true },
  { symbol: 'SOL', name: 'Solana', price: '$152.60', change: '+6.2%', isPositive: true },
  { symbol: 'XRP', name: 'Ripple', price: '$0.584', change: '+1.4%', isPositive: true },
  { symbol: 'BNB', name: 'BNB', price: '$588.20', change: '+0.9%', isPositive: true },
  { symbol: 'DOGE', name: 'Dogecoin', price: '$0.114', change: '+4.1%', isPositive: true },
  { symbol: 'AVAX', name: 'Avalanche', price: '$24.80', change: '+3.5%', isPositive: true }
];

// ── DEDICATED PURE FOREX FACTORY MACRO STORIES POOL ──
const PURE_FOREX_STORIES: LiveNewsItem[] = [
  {
    id: 'ff_01',
    title: "Canadian woman fled to Arizona after 'porch pirating' over $43K in gold and silver",
    description: "Authorities intercepted suspect following coordinated multi-state bullion theft recovery investigation.",
    url: 'https://www.fox10phoenix.com',
    source: 'fox10phoenix.com',
    sourceDomain: 'fox10phoenix.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 2 * 60 * 1000), // 2m ago
    category: 'Commodities',
    tags: ['Gold', 'Silver', 'Bullion'],
    isLive: true,
    impactLevel: 'NONE',
    commentsCount: 2,
    affectedAssets: ['Gold', 'Silver']
  },
  {
    id: 'ff_02',
    title: 'Patience is wearing thin with the Fed’s approach to inflation',
    description: 'Market participants express growing impatience over Federal Reserve hesitation on policy easing as labor market signals diverge.',
    url: 'https://www.aol.com',
    source: 'aol.com',
    sourceDomain: 'aol.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 6 * 60 * 1000), // 6m ago
    category: 'Central Bank',
    tags: ['Fed', 'Inflation', 'USD', 'InterestRates'],
    isLive: true,
    impactLevel: 'NONE',
    commentsCount: 4,
    affectedAssets: ['USD', 'EUR/USD', 'Gold']
  },
  {
    id: 'ff_03',
    title: "Is the Fed's Credibility Crisis Over?",
    description: 'Analysis of post-meeting rate expectations and central bank credibility metrics across primary bond dealer desks.',
    url: 'https://robinjbrooks.substack.com',
    source: 'robinjbrooks.substack.com',
    sourceDomain: 'robinjbrooks.substack.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 14 * 60 * 1000), // 14m ago
    category: 'Analysis',
    tags: ['Fed', 'Substack', 'Bonds'],
    isLive: true,
    impactLevel: 'NONE',
    commentsCount: 0,
    affectedAssets: ['USD', 'US10Y']
  },
  {
    id: 'ff_04',
    title: "Fed's Bowman: Policy 'well positioned' to return inflation to 2%",
    description: "Federal Reserve Governor Bowman stated in prepared remarks that current policy remains restrictive enough to guide inflation to target.",
    url: 'https://breakingthenews.net',
    source: 'breakingthenews.net',
    sourceDomain: 'breakingthenews.net',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 25 * 60 * 1000), // 25m ago
    category: 'Speech',
    tags: ['Fed', 'Bowman', 'Hawkish'],
    isLive: true,
    impactLevel: 'MEDIUM',
    commentsCount: 3,
    affectedAssets: ['USD', 'EUR/USD']
  },
  {
    id: 'ff_05',
    title: "China's inflation down from 1.0% to 0.5% in July",
    description: "Consumer price metrics in China eased to 0.5% annualized, reflecting moderate consumer demand in domestic retail markets.",
    url: 'https://breakingthenews.net',
    source: 'breakingthenews.net',
    sourceDomain: 'breakingthenews.net',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 38 * 60 * 1000), // 38m ago
    category: 'Macro Data',
    tags: ['China', 'Inflation', 'CPI', 'Asia'],
    isLive: true,
    impactLevel: 'LOW',
    commentsCount: 1,
    affectedAssets: ['AUD/USD', 'USD/CNH']
  },
  {
    id: 'ff_06',
    title: "Crooks posing as fed agents arrested after trying to scam 85-year-old out of $250K",
    description: "Law enforcement arrested two individuals in targeted financial fraud investigation.",
    url: 'https://nypost.com',
    source: 'nypost.com',
    sourceDomain: 'nypost.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 55 * 60 * 1000), // 55m ago
    category: 'General News',
    tags: ['Security', 'Fraud'],
    isLive: true,
    impactLevel: 'NONE',
    commentsCount: 0,
    affectedAssets: ['USD']
  },
  {
    id: 'ff_07',
    title: "USD/JPY Weekly Outlook: Yen shorts cleansed as US inflation takes over",
    description: "Technical positioning indicates heavy short-covering across Tokyo and London liquidity desks as US CPI approaches.",
    url: 'https://www.forex.com',
    source: 'forex.com',
    sourceDomain: 'forex.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 75 * 60 * 1000), // 1.2h ago
    category: 'Technical Outlook',
    tags: ['USDJPY', 'Yen', 'TechnicalAnalysis'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 8,
    affectedAssets: ['USD/JPY', 'JPY']
  },
  {
    id: 'ff_08',
    title: 'ECB President Lagarde: Disinflation process is well on track toward 2% target',
    description: 'European Central Bank remarks confirm steady disinflationary trajectory with data-dependent rate policy.',
    url: 'https://www.ecb.europa.eu',
    source: 'reuters.com',
    sourceDomain: 'reuters.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 95 * 60 * 1000),
    category: 'Central Bank',
    tags: ['ECB', 'Lagarde', 'EUR'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 12,
    affectedAssets: ['EUR/USD', 'EUR/GBP']
  },
  {
    id: 'ff_09',
    title: 'US Initial Jobless Claims drop to 218K vs 224K expected',
    description: 'Labor market tightness persists with weekly filings remaining below consensus forecast.',
    url: 'https://www.forexfactory.com',
    source: 'forexfactory.com',
    sourceDomain: 'forexfactory.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 120 * 60 * 1000),
    category: 'Macro Release',
    tags: ['Claims', 'USD', 'NFP'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 19,
    affectedAssets: ['USD', 'Gold', 'DXY']
  },
  {
    id: 'ff_10',
    title: 'Bank of England signals neutral stance as UK wage growth softens to 4.9%',
    description: 'Monetary Policy Committee votes 6-3 to maintain Bank Rate at 5.00% pending autumn inflation indicators.',
    url: 'https://www.bankofengland.co.uk',
    source: 'ft.com',
    sourceDomain: 'ft.com',
    sourceType: 'FOREX',
    publishedAt: new Date(Date.now() - 150 * 60 * 1000),
    category: 'Central Bank',
    tags: ['BOE', 'GBP', 'Sterling'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 7,
    affectedAssets: ['GBP/USD', 'EUR/GBP']
  }
];

// ── DEDICATED PURE COINDESK CRYPTO STORIES POOL ──
const PURE_COINDESK_STORIES: LiveNewsItem[] = [
  {
    id: 'cd_01',
    title: "Bitcoin spot ETF net inflows surge past $524M as institutional accumulation intensifies",
    description: "BlackRock IBIT and Fidelity FBTC leading wholesale allocations as aggregate spot holdings reach new highs.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 3 * 60 * 1000), // 3m ago
    category: 'Institutional',
    tags: ['Bitcoin', 'ETF', 'BlackRock'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 16,
    affectedAssets: ['BTC', 'ETH']
  },
  {
    id: 'cd_02',
    title: "Ethereum Layer 2 daily transaction count sets all-time record at 14.8 Million",
    description: "Arbitrum, Base, and Optimism processed over 85% of aggregate smart contract throughput with negligible gas fees.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 8 * 60 * 1000), // 8m ago
    category: 'On-Chain',
    tags: ['Ethereum', 'Layer2', 'Base', 'Arbitrum'],
    isLive: true,
    impactLevel: 'MEDIUM',
    commentsCount: 9,
    affectedAssets: ['ETH', 'ARB', 'OP']
  },
  {
    id: 'cd_03',
    title: "Solana decentralized exchange volume tops $3.8B in 24h, leading alternative Layer 1s",
    description: "Raydium and Orca liquidity pools registered record swap volume across decentralized token pairs.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 17 * 60 * 1000), // 17m ago
    category: 'DeFi',
    tags: ['Solana', 'SOL', 'DeFi'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 12,
    affectedAssets: ['SOL', 'RAY']
  },
  {
    id: 'cd_04',
    title: "SEC issues updated custodial guidance for institutional crypto staking providers",
    description: "Regulatory statement provides clearer framework for registered asset managers offering staking yields.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 29 * 60 * 1000), // 29m ago
    category: 'Regulation',
    tags: ['SEC', 'Regulation', 'Staking'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 22,
    affectedAssets: ['ETH', 'SOL', 'ADA']
  },
  {
    id: 'cd_05',
    title: "Bitcoin mining hash rate crosses 680 EH/s following efficiency hardware deployments",
    description: "Global network security and computing difficulty set new peak following post-halving ASIC upgrades.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 48 * 60 * 1000), // 48m ago
    category: 'Mining',
    tags: ['Bitcoin', 'Mining', 'HashRate'],
    isLive: true,
    impactLevel: 'LOW',
    commentsCount: 4,
    affectedAssets: ['BTC']
  },
  {
    id: 'cd_06',
    title: "MicroStrategy purchases additional 12,200 Bitcoin for $786 Million",
    description: "Corporate treasury holdings reach 226,330 BTC purchased at an average price of $36,798 per coin.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 70 * 60 * 1000), // 1.1h ago
    category: 'Corporate Treasury',
    tags: ['MicroStrategy', 'Saylor', 'BTC'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 31,
    affectedAssets: ['BTC', 'MSTR']
  },
  {
    id: 'cd_07',
    title: "Tether USDT market capitalization crosses $118 Billion milestone",
    description: "Stablecoin supply expansion points to persistent dollar on-ramp liquidity into cryptocurrency markets.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 95 * 60 * 1000),
    category: 'Stablecoins',
    tags: ['Tether', 'USDT', 'Liquidity'],
    isLive: true,
    impactLevel: 'MEDIUM',
    commentsCount: 7,
    affectedAssets: ['USDT', 'BTC']
  },
  {
    id: 'cd_08',
    title: "Binance announces zero-maker-fee promotions for EUR and GBP spot crypto trading pairs",
    description: "Exchange seeks to attract European institutional volume following regulatory MiCA compliance filings.",
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    publishedAt: new Date(Date.now() - 130 * 60 * 1000),
    category: 'Exchanges',
    tags: ['Binance', 'BNB', 'MiCA'],
    isLive: true,
    impactLevel: 'LOW',
    commentsCount: 5,
    affectedAssets: ['BNB', 'BTC']
  }
];

// ── STREAMING STORY GENERATORS ──
const STREAM_FOREX_NEW: Omit<LiveNewsItem, 'id' | 'publishedAt'>[] = [
  {
    title: 'Fed Chair Powell: Policy rate well in restrictive territory, economic trajectory resilient',
    description: 'Federal Reserve Chairman remarks in Washington highlight balanced inflation and employment risks.',
    url: 'https://www.reuters.com',
    source: 'reuters.com',
    sourceDomain: 'reuters.com',
    sourceType: 'FOREX',
    category: 'Central Bank',
    tags: ['Fed', 'Powell', 'USD'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 15,
    affectedAssets: ['USD', 'EUR/USD', 'Gold']
  },
  {
    title: 'Gold spot breaks above $2,430/oz on safe-haven sovereign central bank purchases',
    description: 'Spot bullion reached new weekly high as sovereign reserves continue structural diversification.',
    url: 'https://www.bloomberg.com',
    source: 'bloomberg.com',
    sourceDomain: 'bloomberg.com',
    sourceType: 'FOREX',
    category: 'Commodities',
    tags: ['Gold', 'XAU/USD', 'Metals'],
    isLive: true,
    impactLevel: 'MEDIUM',
    commentsCount: 8,
    affectedAssets: ['Gold', 'Silver']
  },
  {
    title: 'Bank of Japan Governor Ueda: Next rate step depends on wage-price virtuous cycle',
    description: 'Tokyo briefing emphasizes monitored inflation expectations and corporate service prices.',
    url: 'https://www.forexfactory.com',
    source: 'forexfactory.com',
    sourceDomain: 'forexfactory.com',
    sourceType: 'FOREX',
    category: 'BOJ Policy',
    tags: ['JPY', 'BOJ', 'USDJPY'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 11,
    affectedAssets: ['USD/JPY', 'JPY', 'Nikkei']
  },
  {
    title: 'WTI Crude Oil rises 1.9% to $78.85 on Red Sea maritime advisory rerouting',
    description: 'Energy traders price shipping route risk premium into prompt delivery contracts.',
    url: 'https://www.reuters.com',
    source: 'reuters.com',
    sourceDomain: 'reuters.com',
    sourceType: 'FOREX',
    category: 'Energy',
    tags: ['Oil', 'WTI', 'Energy'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 9,
    affectedAssets: ['USOIL', 'USD/CAD']
  }
];

const STREAM_CRYPTO_NEW: Omit<LiveNewsItem, 'id' | 'publishedAt'>[] = [
  {
    title: 'Bitcoin breaks past $65,200 as Coinbase spot premium signals wholesale US accumulation',
    description: 'Order book depth shows sustained bid support following morning spot ETF creations.',
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    category: 'Market Breakout',
    tags: ['BTC', 'Bitcoin', 'Coinbase'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 18,
    affectedAssets: ['BTC', 'ETH']
  },
  {
    title: 'Solana DEX 24-hour volume surpasses $4.1 Billion amid decentralized liquidity surge',
    description: 'Automated market makers on Solana processed record active volume across top pools.',
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    category: 'DeFi',
    tags: ['SOL', 'Solana', 'DeFi'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 14,
    affectedAssets: ['SOL', 'JTO']
  },
  {
    title: 'BlackRock IBIT spot Bitcoin ETF records $410M single-day net inflow',
    description: 'Institutional allocation desks absorbed over 6,300 BTC in primary market creations.',
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    category: 'ETF Inflows',
    tags: ['IBIT', 'BlackRock', 'BTC'],
    isLive: true,
    impactLevel: 'HIGH',
    commentsCount: 25,
    affectedAssets: ['BTC']
  },
  {
    title: 'Ethereum staking ratio hits new peak of 28.4% of total circulating supply',
    description: 'Over 34.2 million ETH now secured across proof-of-stake validator nodes.',
    url: 'https://www.coindesk.com',
    source: 'coindesk.com',
    sourceDomain: 'coindesk.com',
    sourceType: 'CRYPTO',
    category: 'Staking',
    tags: ['ETH', 'Ethereum', 'Staking'],
    isLive: true,
    impactLevel: 'MEDIUM',
    commentsCount: 6,
    affectedAssets: ['ETH', 'LDO']
  }
];

function formatStoryTime(date: Date): string {
  const diff = Math.max(0, Date.now() - date.getTime());
  const s = Math.floor(diff / 1000);
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (s < 40) return 'Just now';
  if (m < 60) return `${m} min ago`;
  if (h < 24) return `${h} hr ago`;
  if (d < 7) return `${d}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const getInitialItemsForTab = (tab: FeedTab): LiveNewsItem[] => {
  if (tab === 'CRYPTO') return [...PURE_COINDESK_STORIES];
  if (tab === 'FOREX') return [...PURE_FOREX_STORIES];
  // ALL: Combined chronological
  return [...PURE_FOREX_STORIES, ...PURE_COINDESK_STORIES].sort(
    (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime()
  );
};

interface LiveNewsFeedProps {
  initialTab?: FeedTab;
  compact?: boolean;
}

export const LiveNewsFeed: React.FC<LiveNewsFeedProps> = ({
  initialTab = 'ALL',
  compact = false
}) => {
  const { theme } = useTrading();
  const isLight = theme === 'light';

  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#080A0F',
    bgSecondary: isLight ? '#EEF2F6' : '#0D1015',
    bgCard: isLight ? '#FFFFFF' : '#11141A',
    bgRowAlt: isLight ? '#FAFBFC' : '#0B0E14',
    bgHover: isLight ? '#F1F5F9' : '#11141A',
    border: isLight ? '#E3E8EF' : '#202631',
    borderSubtle: isLight ? '#EEF2F6' : '#171C25',
    textPrimary: isLight ? '#0F172A' : '#F1F5F9',
    textSecondary: isLight ? '#475569' : '#8B95A5',
    textMuted: isLight ? '#94A3B8' : '#667085',
    accentBlue: '#3B82F6',
    profit: '#18B981',
    loss: '#EF5B67',
    warning: '#D9A441'
  };

  const [activeTab, setActiveTab] = useState<FeedTab>(initialTab);
  const [items, setItems] = useState<LiveNewsItem[]>(() => getInitialItemsForTab(initialTab));
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [submitUrl, setSubmitUrl] = useState('');
  const [submitToast, setSubmitToast] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);
  const [selectedImpact, setSelectedImpact] = useState<'ALL' | NewsImpact>('ALL');
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(15);
  const [userCommentText, setUserCommentText] = useState<{ [key: string]: string }>({});
  const [, setTimeTick] = useState(0);
  const [lastStreamTime, setLastStreamTime] = useState<Date>(new Date());
  const [newStoryFlashId, setNewStoryFlashId] = useState<string | null>(null);

  // Advanced Terminal States
  const [savedStoryIds, setSavedStoryIds] = useState<string[]>(['ff_02', 'cd_01']);
  const [aiModalStory, setAiModalStory] = useState<LiveNewsItem | null>(null);
  const [selectedTagFilter, setSelectedTagFilter] = useState<string | null>(null);
  const [speakingStoryId, setSpeakingStoryId] = useState<string | null>(null);

  const streamForexIdxRef = useRef(0);
  const streamCryptoIdxRef = useRef(0);
  const streamIntervalRef = useRef<number | null>(null);

  const cryptoKeywords = ['btc', 'bitcoin', 'crypto', 'eth', 'ethereum', 'sol', 'solana', 'xrp', 'doge', 'token', 'coin', 'defi', 'nft'];
  const isSearchingCryptoInForex = activeTab === 'FOREX' && searchQuery.trim().length > 0 && cryptoKeywords.some(k => searchQuery.toLowerCase().includes(k));

  const toggleSaveStory = (id: string) => {
    setSavedStoryIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSpeakHeadline = (story: LiveNewsItem) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (speakingStoryId === story.id) {
        setSpeakingStoryId(null);
        return;
      }
      const textToSpeak = `${story.sourceDomain || story.source} reports: ${story.title}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingStoryId(null);
      utterance.onerror = () => setSpeakingStoryId(null);
      setSpeakingStoryId(story.id);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Sync state whenever initialTab changes
  useEffect(() => {
    setActiveTab(initialTab);
    setCurrentPage(1);
    setItems(getInitialItemsForTab(initialTab));
  }, [initialTab]);

  // 10-Second Time Ticker for live timecode incrementing
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeTick(t => t + 1);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handleTabSwitch = (tab: FeedTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setItems(getInitialItemsForTab(tab));
  };

  // Inject real breaking story into current active feed
  const injectNextStreamingHeadline = useCallback(() => {
    let template: Omit<LiveNewsItem, 'id' | 'publishedAt'>;

    if (activeTab === 'CRYPTO') {
      const pool = STREAM_CRYPTO_NEW;
      template = pool[streamCryptoIdxRef.current % pool.length];
      streamCryptoIdxRef.current += 1;
    } else if (activeTab === 'FOREX') {
      const pool = STREAM_FOREX_NEW;
      template = pool[streamForexIdxRef.current % pool.length];
      streamForexIdxRef.current += 1;
    } else {
      // ALL
      if (streamForexIdxRef.current % 2 === 0) {
        template = STREAM_FOREX_NEW[streamForexIdxRef.current % STREAM_FOREX_NEW.length];
        streamForexIdxRef.current += 1;
      } else {
        template = STREAM_CRYPTO_NEW[streamCryptoIdxRef.current % STREAM_CRYPTO_NEW.length];
        streamCryptoIdxRef.current += 1;
      }
    }

    const newId = `stream_${Date.now()}`;
    const newStory: LiveNewsItem = {
      ...template,
      id: newId,
      publishedAt: new Date(),
      isLive: true
    };

    setItems(prev => [newStory, ...prev]);
    setLastStreamTime(new Date());
    setNewStoryFlashId(newId);
    setTimeout(() => setNewStoryFlashId(null), 2200);

    // Audio cue if enabled
    if (audioEnabled) {
      try {
        const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = 880;
        gain.gain.value = 0.05;
        osc.start();
        setTimeout(() => {
          osc.stop();
          audioCtx.close();
        }, 120);
      } catch {
        // audio error ignored
      }
    }
  }, [activeTab, audioEnabled]);

  // Instant Manual Refresh
  const handleManualRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      injectNextStreamingHeadline();
      setLoading(false);
      setSubmitToast('Feed synchronized with live wire.');
      setTimeout(() => setSubmitToast(null), 2500);
    }, 300);
  };

  // Real-Time Auto-Stream Cycle (Every 12–14 seconds)
  useEffect(() => {
    if (!isStreaming) {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
      return;
    }

    streamIntervalRef.current = window.setInterval(() => {
      injectNextStreamingHeadline();
    }, 13000);

    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    };
  }, [isStreaming, injectNextStreamingHeadline]);

  const handleSubmitNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitUrl.trim()) return;

    let domain = 'news_source.com';
    try {
      if (submitUrl.startsWith('http')) {
        domain = new URL(submitUrl).hostname.replace('www.', '');
      } else {
        domain = submitUrl.split('/')[0] || 'custom_news';
      }
    } catch {
      domain = 'submitted_url';
    }

    const newItem: LiveNewsItem = {
      id: `usr_${Date.now()}`,
      title: submitUrl.startsWith('http') ? `Verified market wire from ${domain}` : submitUrl,
      description: `User-submitted headline: ${submitUrl}`,
      url: submitUrl.startsWith('http') ? submitUrl : `https://${submitUrl}`,
      source: domain,
      sourceDomain: domain,
      sourceType: activeTab === 'CRYPTO' ? 'CRYPTO' : 'FOREX',
      publishedAt: new Date(),
      category: 'Wire',
      tags: ['News', 'Breaking'],
      isLive: true,
      impactLevel: 'HIGH',
      commentsCount: 1,
      comments: [{ id: `c_sub`, author: 'TraderCommunity', text: 'Verified submission.', time: 'Just now' }]
    };

    setItems(prev => [newItem, ...prev]);
    setNewStoryFlashId(newItem.id);
    setTimeout(() => setNewStoryFlashId(null), 2000);
    setSubmitUrl('');
    setSubmitToast(`News submitted: ${domain}`);
    setTimeout(() => setSubmitToast(null), 3000);
  };

  const handleAddComment = (storyId: string) => {
    const text = userCommentText[storyId];
    if (!text || !text.trim()) return;

    const newComment: NewsComment = {
      id: `usr_${Date.now()}`,
      author: 'Trader_You',
      text: text.trim(),
      time: 'Just now'
    };

    setItems(prev =>
      prev.map(item => {
        if (item.id === storyId) {
          return {
            ...item,
            commentsCount: (item.commentsCount || 0) + 1,
            comments: [newComment, ...(item.comments || [])]
          };
        }
        return item;
      })
    );

    setUserCommentText(prev => ({ ...prev, [storyId]: '' }));
  };

  // Filter items by active tab (Forex vs Crypto vs All vs Saved), Impact, Tag & Search
  const filtered = items.filter(item => {
    // 1. Tab filtering
    if (activeTab === 'SAVED') {
      if (!savedStoryIds.includes(item.id)) return false;
    } else {
      if (activeTab === 'FOREX' && item.sourceType !== 'FOREX') return false;
      if (activeTab === 'CRYPTO' && item.sourceType !== 'CRYPTO') return false;
    }

    // 2. Impact filter
    if (selectedImpact !== 'ALL' && item.impactLevel !== selectedImpact) return false;

    // 3. Tag pill filter
    if (selectedTagFilter) {
      const tagLower = selectedTagFilter.toLowerCase().replace('#', '');
      const matchesTag =
        item.tags.some(t => t.toLowerCase().includes(tagLower)) ||
        item.title.toLowerCase().includes(tagLower) ||
        (item.affectedAssets && item.affectedAssets.some(a => a.toLowerCase().includes(tagLower)));
      if (!matchesTag) return false;
    }

    // 4. Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.sourceDomain?.toLowerCase().includes(q) ||
        item.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedItems = filtered.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div
      className="flex-1 flex h-full w-full select-none"
      style={{
        display: 'flex',
        flexDirection: 'row',
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        height: '100%',
        width: '100%',
        backgroundColor: T.bgPrimary,
        color: T.textPrimary,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '12px',
        maxHeight: compact ? '600px' : 'none'
      }}
    >
      {/* ────────────────────────────────────────────────────────── */}
      {/* ── LEFT SIDEBAR (Bloomberg / Reuters Financial Style) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <aside
        style={{
          width: '260px',
          minWidth: '240px',
          maxWidth: '280px',
          flexShrink: 0,
          backgroundColor: T.bgSecondary,
          borderRight: `1px solid ${T.border}`,
          padding: '12px 14px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        {/* 1. TOP FEED SWITCHER */}
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => handleTabSwitch('FOREX')}
            style={{
              flex: 1,
              padding: '5px 6px',
              borderRadius: '4px',
              fontSize: '10.5px',
              fontWeight: activeTab === 'FOREX' ? 600 : 500,
              backgroundColor: activeTab === 'FOREX' ? (isLight ? '#FFFFFF' : '#11141A') : (isLight ? '#F1F5F9' : '#080A0F'),
              color: activeTab === 'FOREX' ? T.textPrimary : T.textSecondary,
              border: activeTab === 'FOREX' ? `1px solid ${T.accentBlue}` : `1px solid ${T.border}`,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              boxShadow: activeTab === 'FOREX' && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
            }}
          >
            <DollarSign style={{ width: '11px', height: '11px', color: T.profit }} />
            <span>Forex</span>
          </button>

          <button
            onClick={() => handleTabSwitch('CRYPTO')}
            style={{
              flex: 1,
              padding: '5px 6px',
              borderRadius: '4px',
              fontSize: '10.5px',
              fontWeight: activeTab === 'CRYPTO' ? 600 : 500,
              backgroundColor: activeTab === 'CRYPTO' ? (isLight ? '#FFFFFF' : '#11141A') : (isLight ? '#F1F5F9' : '#080A0F'),
              color: activeTab === 'CRYPTO' ? T.textPrimary : T.textSecondary,
              border: activeTab === 'CRYPTO' ? `1px solid ${T.accentBlue}` : `1px solid ${T.border}`,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              boxShadow: activeTab === 'CRYPTO' && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
            }}
          >
            <Bitcoin style={{ width: '11px', height: '11px', color: '#F59E0B' }} />
            <span>CoinDesk</span>
          </button>

          <button
            onClick={() => handleTabSwitch('SAVED')}
            style={{
              flex: 1,
              padding: '5px 6px',
              borderRadius: '4px',
              fontSize: '10.5px',
              fontWeight: activeTab === 'SAVED' ? 600 : 500,
              backgroundColor: activeTab === 'SAVED' ? (isLight ? '#FFFFFF' : '#11141A') : (isLight ? '#F1F5F9' : '#080A0F'),
              color: activeTab === 'SAVED' ? T.textPrimary : T.textSecondary,
              border: activeTab === 'SAVED' ? `1px solid ${T.accentBlue}` : `1px solid ${T.border}`,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              boxShadow: activeTab === 'SAVED' && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
            }}
          >
            <Bookmark style={{ width: '11px', height: '11px', color: '#A855F7' }} />
            <span>Saved ({savedStoryIds.length})</span>
          </button>
        </div>

        {/* 2. SEARCH BOX */}
        <div style={{ position: 'relative' }}>
          <Search
            style={{
              position: 'absolute',
              left: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '13px',
              height: '13px',
              color: T.textMuted
            }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={activeTab === 'CRYPTO' ? "Filter CoinDesk wire (BTC, ETH, ETF)..." : "Filter FF stories (Fed, CPI, Gold, Yen)..."}
            style={{
              width: '100%',
              padding: '6px 8px 6px 26px',
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '4px',
              fontSize: '11px',
              color: T.textPrimary,
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* 3. SUBMIT NEWS URL */}
        <div
          style={{
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: '6px',
            padding: '10px'
          }}
        >
          <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Submit News Story
          </span>
          <form onSubmit={handleSubmitNews} style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <input
              type="text"
              value={submitUrl}
              onChange={e => setSubmitUrl(e.target.value)}
              placeholder="Paste headline or news URL..."
              style={{
                width: '100%',
                padding: '5px 8px',
                backgroundColor: T.bgPrimary,
                border: `1px solid ${T.border}`,
                borderRadius: '4px',
                fontSize: '11px',
                color: T.textPrimary,
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            <button
              type="submit"
              disabled={!submitUrl.trim()}
              style={{
                padding: '5px',
                backgroundColor: '#1D4ED8',
                color: '#FFFFFF',
                border: '1px solid #2563EB',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                opacity: submitUrl.trim() ? 1 : 0.4
              }}
            >
              Submit News
            </button>
          </form>

          {submitToast && (
            <div style={{ marginTop: '6px', fontSize: '10px', color: '#34D399', fontFamily: 'monospace' }}>
              ✓ {submitToast}
            </div>
          )}
        </div>

        {/* 4. IMPACT LEGEND */}
        <div
          style={{
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: '6px',
            padding: '10px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Impact Filter
            </span>
            {selectedImpact !== 'ALL' && (
              <span
                onClick={() => { setSelectedImpact('ALL'); setCurrentPage(1); }}
                style={{ fontSize: '9.5px', color: '#3B82F6', cursor: 'pointer' }}
              >
                Reset
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '11px' }}>
            <div
              onClick={() => { setSelectedImpact(selectedImpact === 'HIGH' ? 'ALL' : 'HIGH'); setCurrentPage(1); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: selectedImpact === 'HIGH' ? (isLight ? 'rgba(239, 68, 68, 0.1)' : '#2A1518') : 'transparent',
                border: selectedImpact === 'HIGH' ? `1px solid ${isLight ? 'rgba(239, 68, 68, 0.3)' : '#4C1D24'}` : '1px solid transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RedFolderIcon />
                <span style={{ color: T.textPrimary, fontWeight: selectedImpact === 'HIGH' ? 600 : 400 }}>High Impact</span>
              </div>
              <span style={{ fontSize: '9px', color: '#EF4444', fontFamily: 'monospace' }}>&gt;40 Pips</span>
            </div>

            <div
              onClick={() => { setSelectedImpact(selectedImpact === 'MEDIUM' ? 'ALL' : 'MEDIUM'); setCurrentPage(1); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: selectedImpact === 'MEDIUM' ? (isLight ? 'rgba(245, 158, 11, 0.1)' : '#2A2210') : 'transparent',
                border: selectedImpact === 'MEDIUM' ? `1px solid ${isLight ? 'rgba(245, 158, 11, 0.3)' : '#78350F'}` : '1px solid transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <OrangeFolderIcon />
                <span style={{ color: T.textPrimary, fontWeight: selectedImpact === 'MEDIUM' ? 600 : 400 }}>Medium Impact</span>
              </div>
              <span style={{ fontSize: '9px', color: '#F59E0B', fontFamily: 'monospace' }}>15–40 Pips</span>
            </div>

            <div
              onClick={() => { setSelectedImpact(selectedImpact === 'LOW' ? 'ALL' : 'LOW'); setCurrentPage(1); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: selectedImpact === 'LOW' ? (isLight ? '#F1F5F9' : '#151922') : 'transparent',
                border: selectedImpact === 'LOW' ? `1px solid ${T.border}` : '1px solid transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <YellowFolderIcon />
                <span style={{ color: T.textPrimary, fontWeight: selectedImpact === 'LOW' ? 600 : 400 }}>Low Impact</span>
              </div>
              <span style={{ fontSize: '9px', color: T.textSecondary, fontFamily: 'monospace' }}>&lt;15 Pips</span>
            </div>
          </div>

          <div style={{ fontSize: '10px', color: T.textMuted, marginTop: '8px', lineHeight: '1.4', borderTop: `1px solid ${T.border}`, paddingTop: '6px' }}>
            Breaking news is defined as new information with market-moving potential.{' '}
            <span
              onClick={() => setShowMoreModal(true)}
              style={{ color: '#3B82F6', textDecoration: 'underline', cursor: 'pointer', fontWeight: 500 }}
            >
              (more)
            </span>
          </div>
        </div>

        {/* 5. CENTRAL BANK RATES / CRYPTO MOVERS TABLE */}
        <div
          style={{
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: '6px',
            padding: '10px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {activeTab === 'CRYPTO' ? 'Crypto 24h Performance' : 'Central Bank Rates'}
            </span>
            <span style={{ fontSize: '9px', color: T.textMuted }}>
              {activeTab === 'CRYPTO' ? 'Binance' : 'Official'}
            </span>
          </div>

          {activeTab === 'CRYPTO' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              {TOP_CRYPTO_ASSETS.map(asset => (
                <div
                  key={asset.symbol}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '3px 4px',
                    borderRadius: '3px',
                    fontSize: '10.5px'
                  }}
                >
                  <span style={{ fontWeight: 600, color: T.textPrimary, fontFamily: 'monospace' }}>{asset.symbol}</span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span style={{ color: T.textSecondary, fontFamily: 'monospace' }}>{asset.price}</span>
                    <span style={{ color: '#34D399', fontWeight: 600, fontFamily: 'monospace', fontSize: '9.5px' }}>{asset.change}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              {CENTRAL_BANK_RATES.map(item => (
                <div
                  key={item.currency}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '3px 4px',
                    borderRadius: '3px',
                    fontSize: '10.5px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span>{item.flag}</span>
                    <span style={{ fontWeight: 600, color: T.textPrimary, fontFamily: 'monospace' }}>{item.currency}</span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontWeight: 600,
                      color: '#34D399',
                      backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                      border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                      padding: '1px 5px',
                      borderRadius: '3px'
                    }}
                  >
                    {item.rate}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── RIGHT MAIN NEWS FEED (Institutional Dense Rows) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <main
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          backgroundColor: T.bgPrimary,
          overflow: 'hidden'
        }}
      >
        {/* 1. TERMINAL HEADER BAR */}
        <div
          style={{
            height: '38px',
            backgroundColor: T.bgSecondary,
            borderBottom: `1px solid ${T.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            flexShrink: 0
          }}
        >
          {/* Left Title Tab */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                color: T.textPrimary,
                fontWeight: 600,
                fontSize: '12px',
                borderBottom: '2px solid #3B82F6',
                paddingBottom: '6px',
                paddingTop: '4px'
              }}
            >
              {activeTab === 'CRYPTO'
                ? 'CoinDesk / Crypto & Web3 Wire'
                : activeTab === 'FOREX'
                ? 'Forex Factory / Latest Stories'
                : activeTab === 'SAVED'
                ? 'Saved Bookmarked Wire Stories'
                : 'News / Latest Stories'}
            </span>

            {selectedImpact !== 'ALL' && (
              <span
                onClick={() => { setSelectedImpact('ALL'); setCurrentPage(1); }}
                style={{
                  fontSize: '10px',
                  backgroundColor: T.bgCard,
                  border: `1px solid ${T.border}`,
                  color: T.textSecondary,
                  padding: '1px 6px',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                Impact: {selectedImpact} ✕
              </span>
            )}

            {selectedTagFilter && (
              <span
                onClick={() => { setSelectedTagFilter(null); setCurrentPage(1); }}
                style={{
                  fontSize: '10px',
                  backgroundColor: '#3B82F6',
                  color: '#FFFFFF',
                  padding: '1px 6px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                Tag: {selectedTagFilter} ✕
              </span>
            )}
          </div>

          {/* Right Controls: Sync / Bell / Stream Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Live Sync Button */}
            <button
              onClick={handleManualRefresh}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 8px',
                borderRadius: '4px',
                backgroundColor: T.bgCard,
                border: `1px solid ${T.border}`,
                color: T.textSecondary,
                fontSize: '10.5px',
                cursor: 'pointer'
              }}
              title="Click to refresh wire feed immediately"
            >
              <RefreshCw style={{ width: '11px', height: '11px', color: '#3B82F6' }} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              style={{
                background: 'none',
                border: 'none',
                color: audioEnabled ? '#00E5A0' : T.textMuted,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
              title={audioEnabled ? 'Audio alerts ON' : 'Audio alerts OFF'}
            >
              {audioEnabled ? <Volume2 style={{ width: '13px', height: '13px' }} /> : <VolumeX style={{ width: '13px', height: '13px' }} />}
            </button>

            {/* Stream Checkbox */}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                color: isStreaming ? T.textPrimary : T.textSecondary,
                fontSize: '11px',
                fontWeight: 500,
                backgroundColor: isStreaming ? (isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22') : T.bgCard,
                border: `1px solid ${isStreaming ? (isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31') : T.border}`,
                padding: '2px 7px',
                borderRadius: '4px'
              }}
            >
              <input
                type="checkbox"
                checked={isStreaming}
                onChange={e => setIsStreaming(e.target.checked)}
                style={{ cursor: 'pointer', accentColor: '#00E5A0', width: '11px', height: '11px' }}
              />
              <span style={{ color: isStreaming ? '#34D399' : T.textSecondary, fontWeight: 600 }}>Stream</span>
              {isStreaming && (
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#00E5A0', animation: 'pulse 1.5s infinite' }} />
              )}
            </label>
          </div>
        </div>

        {/* 2. FOREX FACTORY PAGINATION BAR (Matching Screenshot 1 2 3 4 5 6 -> 8) */}
        <div
          style={{
            padding: '4px 12px',
            backgroundColor: T.bgSecondary,
            borderBottom: `1px solid ${T.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '10.5px'
          }}
        >
          {/* Pagination Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            {Array.from({ length: Math.min(6, totalPages) }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                style={{
                  minWidth: '22px',
                  height: '20px',
                  padding: '0 4px',
                  borderRadius: '3px',
                  fontSize: '10.5px',
                  fontFamily: 'monospace',
                  fontWeight: currentPage === p ? 700 : 500,
                  cursor: 'pointer',
                  border: currentPage === p ? '1px solid #16A34A' : `1px solid ${T.border}`,
                  backgroundColor: currentPage === p ? '#22C55E' : T.bgCard,
                  color: currentPage === p ? '#FFFFFF' : T.textSecondary
                }}
              >
                {p}
              </button>
            ))}

            {totalPages > 6 && (
              <>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  style={{
                    height: '20px',
                    padding: '0 6px',
                    borderRadius: '3px',
                    fontSize: '10.5px',
                    fontFamily: 'monospace',
                    cursor: 'pointer',
                    border: `1px solid ${T.border}`,
                    backgroundColor: T.bgCard,
                    color: T.textSecondary
                  }}
                >
                  →
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  style={{
                    minWidth: '22px',
                    height: '20px',
                    padding: '0 4px',
                    borderRadius: '3px',
                    fontSize: '10.5px',
                    fontFamily: 'monospace',
                    cursor: 'pointer',
                    border: currentPage === totalPages ? '1px solid #16A34A' : `1px solid ${T.border}`,
                    backgroundColor: currentPage === totalPages ? '#22C55E' : T.bgCard,
                    color: currentPage === totalPages ? '#FFFFFF' : T.textSecondary
                  }}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: T.textSecondary, fontSize: '10px' }}>
            <span>Showing {startIndex + 1}–{Math.min(filtered.length, startIndex + itemsPerPage)} of {filtered.length} stories</span>
            <span style={{ color: T.textMuted }}>·</span>
            <span style={{ color: isStreaming ? '#34D399' : T.textMuted, display: 'flex', alignItems: 'center', gap: '3px' }}>
              <Radio style={{ width: '10px', height: '10px' }} />
              {isStreaming ? `Live streaming (last: ${formatStoryTime(lastStreamTime)})` : 'Streaming paused'}
            </span>
          </div>
        </div>

        {/* 2b. QUICK TOPIC TAG PILLS STRIP */}
        <div
          style={{
            padding: '4px 12px',
            backgroundColor: T.bgPrimary,
            borderBottom: `1px solid ${T.borderSubtle}`,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            overflowX: 'auto',
            fontSize: '10px'
          }}
        >
          <span style={{ color: T.textMuted, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
            <Tag style={{ width: '10px', height: '10px', color: T.accentBlue }} />
            TOPICS:
          </span>
          {['Fed', 'CPI', 'Gold', 'BTC', 'ETF', 'ECB', 'Inflation', 'BOJ'].map(tg => {
            const isSel = selectedTagFilter?.toLowerCase() === tg.toLowerCase();
            return (
              <button
                key={tg}
                onClick={() => {
                  setSelectedTagFilter(isSel ? null : tg);
                  setCurrentPage(1);
                }}
                style={{
                  padding: '2px 7px',
                  borderRadius: '10px',
                  fontSize: '9.5px',
                  fontWeight: isSel ? 600 : 500,
                  cursor: 'pointer',
                  border: isSel ? '1px solid #3B82F6' : `1px solid ${T.border}`,
                  backgroundColor: isSel ? '#3B82F6' : T.bgCard,
                  color: isSel ? '#FFFFFF' : T.textSecondary,
                  transition: 'all 0.12s'
                }}
              >
                #{tg}
              </button>
            );
          })}
        </div>

        {/* 3. RESTRAINED NOTICE: SEARCHING CRYPTO IN FOREX */}
        {isSearchingCryptoInForex && (
          <div
            style={{
              margin: '8px 12px',
              padding: '10px 14px',
              backgroundColor: '#11141A',
              border: '1px solid #202631',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: '#F59E0B', fontSize: '11px' }}>
                Note: Forex Factory focuses on Forex & Macro (Not Crypto)
              </div>
              <div style={{ color: '#8B95A5', fontSize: '11px' }}>
                Bitcoin & Crypto stories are covered under <strong>CoinDesk Crypto News</strong>.
              </div>
            </div>

            <button
              onClick={() => handleTabSwitch('CRYPTO')}
              style={{
                padding: '4px 10px',
                backgroundColor: '#1D4ED8',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '11px',
                borderRadius: '4px',
                border: '1px solid #2563EB',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Bitcoin style={{ width: '12px', height: '12px' }} />
              <span>Switch to CoinDesk</span>
              <ArrowRight style={{ width: '10px', height: '10px' }} />
            </button>
          </div>
        )}

        {/* 4. NEWS STORIES LIST */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {loading && displayedItems.length === 0 ? (
            <div style={{ padding: '24px', color: '#667085', textAlign: 'center', fontSize: '11px' }}>
              Loading financial wire feed...
            </div>
          ) : displayedItems.length === 0 ? (
            <div style={{ padding: '32px', color: '#667085', textAlign: 'center', fontSize: '11px' }}>
              No stories match your filter or search query.
            </div>
          ) : (
            displayedItems.map((story, index) => {
              const isExpanded = expandedStoryId === story.id;
              const hasComments = (story.commentsCount || 0) > 0 || (story.comments && story.comments.length > 0);
              const isAlternate = index % 2 === 1;
              const isFlashing = newStoryFlashId === story.id;

              return (
                <div
                  key={story.id}
                  style={{
                    padding: '8px 12px',
                    borderBottom: `1px solid ${T.borderSubtle}`,
                    backgroundColor: isFlashing
                      ? (isLight ? 'rgba(0, 200, 150, 0.12)' : '#0F2A22')
                      : isAlternate
                      ? T.bgRowAlt
                      : T.bgPrimary,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    transition: 'background-color 0.25s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = T.bgHover)}
                  onMouseLeave={e =>
                    (e.currentTarget.style.backgroundColor = isFlashing
                      ? (isLight ? 'rgba(0, 200, 150, 0.12)' : '#0F2A22')
                      : isAlternate
                      ? T.bgRowAlt
                      : T.bgPrimary)
                  }
                >
                  {/* Headline Line */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                    <DocumentNewsIcon />

                    <a
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: isLight ? '#1D4ED8' : '#3B82F6',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        lineHeight: '1.35',
                        display: 'inline'
                      }}
                      onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                      onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
                    >
                      {story.title}
                    </a>
                  </div>

                  {/* Metadata Line */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px',
                      color: T.textSecondary,
                      paddingLeft: '20px',
                      flexWrap: 'wrap'
                    }}
                  >
                    {/* Impact Folder */}
                    {story.impactLevel === 'HIGH' && <RedFolderIcon />}
                    {story.impactLevel === 'MEDIUM' && <OrangeFolderIcon />}
                    {story.impactLevel === 'LOW' && <YellowFolderIcon />}

                    {/* Source Domain Link */}
                    <a
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#8B95A5', textDecoration: 'underline' }}
                    >
                      From {story.sourceDomain || story.source}
                    </a>

                    <span style={{ color: '#667085' }}>|</span>

                    {/* Dynamic Relative Timestamp */}
                    <span style={{ color: '#8B95A5', fontFamily: 'monospace' }}>
                      {formatStoryTime(story.publishedAt)}
                    </span>

                    {/* Comments Count Toggle */}
                    {hasComments && (
                      <>
                        <span style={{ color: '#667085' }}>|</span>
                        <span
                          onClick={() => setExpandedStoryId(isExpanded ? null : story.id)}
                          style={{
                            color: isExpanded ? '#3B82F6' : '#10B981',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '2px',
                            fontWeight: 500
                          }}
                        >
                          <span>{story.commentsCount || 1} {story.commentsCount === 1 ? 'comment' : 'comments'}</span>
                          <ChevronDown
                            style={{
                              width: '11px',
                              height: '11px',
                              transform: isExpanded ? 'rotate(180deg)' : 'none',
                              transition: 'transform 0.15s'
                            }}
                          />
                        </span>
                      </>
                    )}

                    {/* Interactive Action Badges */}
                    <span style={{ color: T.textMuted }}>|</span>
                    
                    {/* TTS Audio Reader Button */}
                    <button
                      onClick={() => handleSpeakHeadline(story)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '1px 4px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        color: speakingStoryId === story.id ? '#10B981' : T.textMuted,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '2px',
                        fontSize: '9.5px'
                      }}
                      title="Read headline aloud"
                    >
                      <Volume2 style={{ width: '11px', height: '11px', color: speakingStoryId === story.id ? '#10B981' : T.textMuted }} />
                      {speakingStoryId === story.id && <span style={{ color: '#10B981', fontWeight: 600 }}>Speaking...</span>}
                    </button>

                    {/* AI Impact Synthesis Button */}
                    <button
                      onClick={() => setAiModalStory(story)}
                      style={{
                        background: 'none',
                        border: `1px solid ${isLight ? 'rgba(147, 51, 234, 0.3)' : '#581C87'}`,
                        backgroundColor: isLight ? 'rgba(147, 51, 234, 0.08)' : '#2E1065',
                        color: '#C084FC',
                        padding: '1px 5px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        fontSize: '9.5px',
                        fontWeight: 600
                      }}
                      title="View AI Market Impact & Trade Analysis"
                    >
                      <Sparkles style={{ width: '10px', height: '10px', color: '#C084FC' }} />
                      <span>AI Impact</span>
                    </button>

                    {/* Bookmark Toggle Button */}
                    <button
                      onClick={() => toggleSaveStory(story.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '1px 4px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        color: savedStoryIds.includes(story.id) ? '#A855F7' : T.textMuted,
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}
                      title={savedStoryIds.includes(story.id) ? 'Saved to bookmarks' : 'Save story'}
                    >
                      {savedStoryIds.includes(story.id) ? (
                        <BookmarkCheck style={{ width: '12px', height: '12px', color: '#A855F7' }} />
                      ) : (
                        <Bookmark style={{ width: '12px', height: '12px', color: T.textMuted }} />
                      )}
                    </button>

                    {/* Affected Assets Chips */}
                    {story.affectedAssets && story.affectedAssets.length > 0 && (
                      <div style={{ display: 'flex', gap: '3px', marginLeft: 'auto' }}>
                        {story.affectedAssets.slice(0, 3).map((ast, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '9.5px',
                              fontFamily: 'monospace',
                              color: T.textSecondary,
                              backgroundColor: T.bgCard,
                              border: `1px solid ${T.border}`,
                              padding: '0 4px',
                              borderRadius: '2px'
                            }}
                          >
                            {ast}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Expandable Discussion & Context Drawer */}
                  {isExpanded && (
                    <div
                      style={{
                        marginLeft: '20px',
                        marginTop: '6px',
                        marginBottom: '4px',
                        padding: '8px 10px',
                        backgroundColor: T.bgCard,
                        border: `1px solid ${T.border}`,
                        borderRadius: '4px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      {story.description && (
                        <div style={{ fontSize: '11px', color: '#CBD5E1', lineHeight: '1.4' }}>
                          {story.description}
                        </div>
                      )}

                      {story.comments && story.comments.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #202631', paddingTop: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#8B95A5', fontWeight: 600 }}>
                            <MessageSquare style={{ width: '11px', height: '11px', color: '#10B981' }} />
                            <span>Trader Insights:</span>
                          </div>
                          {story.comments.map(c => (
                            <div key={c.id} style={{ fontSize: '11px', color: '#8B95A5' }}>
                              <strong style={{ color: '#34D399', fontFamily: 'monospace' }}>{c.author}: </strong>
                              <span style={{ color: '#F1F5F9' }}>{c.text} </span>
                              <span style={{ fontSize: '9px', color: '#667085' }}>({c.time})</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Comment Input */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <input
                          type="text"
                          value={userCommentText[story.id] || ''}
                          onChange={e => setUserCommentText({ ...userCommentText, [story.id]: e.target.value })}
                          onKeyDown={e => {
                            if (e.key === 'Enter') handleAddComment(story.id);
                          }}
                          placeholder="Post trader note..."
                          style={{
                            flex: 1,
                            padding: '4px 8px',
                            fontSize: '11px',
                            backgroundColor: '#0D1015',
                            color: '#F1F5F9',
                            border: '1px solid #202631',
                            borderRadius: '4px',
                            outline: 'none'
                          }}
                        />
                        <button
                          onClick={() => handleAddComment(story.id)}
                          style={{
                            padding: '4px 10px',
                            backgroundColor: '#1D4ED8',
                            color: '#FFFFFF',
                            fontSize: '11px',
                            fontWeight: 600,
                            border: '1px solid #2563EB',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Post
                        </button>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '2px' }}>
                        <a
                          href={story.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '10px', color: '#3B82F6', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '3px' }}
                        >
                          <span>Open full coverage</span>
                          <ExternalLink style={{ width: '10px', height: '10px' }} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── DEFINITION "(more)" MODAL ── */}
      {/* ────────────────────────────────────────────────────────── */}
      {showMoreModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px'
          }}
        >
          <div
            style={{
              backgroundColor: '#0D1015',
              border: '1px solid #202631',
              borderRadius: '6px',
              maxWidth: '480px',
              width: '100%',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              color: '#F1F5F9',
              fontSize: '12px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #202631', paddingBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '13px', color: '#F1F5F9' }}>Market Impact Methodology</span>
              <button
                onClick={() => setShowMoreModal(false)}
                style={{ background: 'none', border: 'none', color: '#8B95A5', cursor: 'pointer', fontSize: '14px' }}
              >
                ✕
              </button>
            </div>

            <p style={{ lineHeight: '1.45', color: '#8B95A5', margin: 0 }}>
              <strong style={{ color: '#F1F5F9' }}>Breaking news</strong> is defined as unscheduled or high-relevance information with immediate price volatility potential across currency pairs, commodities, and digital assets.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RedFolderIcon />
                <span><strong style={{ color: '#EF4444' }}>Red (High Impact):</strong> FOMC, Rate Decisions, CPI, NFP, Geopolitical alerts.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <OrangeFolderIcon />
                <span><strong style={{ color: '#F59E0B' }}>Orange (Medium Impact):</strong> PMI, Retail Sales, Inventories, PPI.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <YellowFolderIcon />
                <span><strong style={{ color: '#EAB308' }}>Yellow (Low Impact):</strong> Speech remarks, minor regional activity indices.</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #202631', paddingTop: '8px' }}>
              <button
                onClick={() => setShowMoreModal(false)}
                style={{
                  padding: '5px 12px',
                  backgroundColor: '#1D4ED8',
                  color: '#FFFFFF',
                  border: '1px solid #2563EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── AI IMPACT ANALYSIS & TRADE RATIONALE MODAL ── */}
      {/* ────────────────────────────────────────────────────────── */}
      {aiModalStory && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px'
          }}
        >
          <div
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${isLight ? '#E3E8EF' : 'rgba(147, 51, 234, 0.4)'}`,
              boxShadow: isLight ? '0 10px 25px rgba(0,0,0,0.1)' : '0 0 40px rgba(147, 51, 234, 0.25)',
              borderRadius: '8px',
              maxWidth: '540px',
              width: '100%',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              color: T.textPrimary,
              fontSize: '12px'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${T.border}`, paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(147, 51, 234, 0.15)', color: '#C084FC' }}>
                  <Sparkles style={{ width: '16px', height: '16px' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: T.textPrimary }}>AI Market Impact & Trade Intelligence</div>
                  <div style={{ fontSize: '10px', color: T.textSecondary, fontFamily: 'monospace' }}>
                    {aiModalStory.sourceDomain || aiModalStory.source} • {formatStoryTime(aiModalStory.publishedAt)}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setAiModalStory(null)}
                style={{ background: 'none', border: 'none', color: T.textMuted, cursor: 'pointer', fontSize: '16px' }}
              >
                ✕
              </button>
            </div>

            {/* Headline Title */}
            <div style={{ fontSize: '13px', fontWeight: 600, color: T.textPrimary, lineHeight: '1.4' }}>
              "{aiModalStory.title}"
            </div>

            {/* Confluence Rating & Bias Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: '9.5px', color: T.textMuted, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                  CONFLUENCE SCORE
                </div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#34D399', fontFamily: 'monospace', marginTop: '2px' }}>
                  88 / 100
                </div>
                <div style={{ fontSize: '9.5px', color: T.textSecondary, marginTop: '2px' }}>
                  High Volatility Potential
                </div>
              </div>

              <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: '9.5px', color: T.textMuted, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                  DIRECTIONAL BIAS
                </div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: aiModalStory.impactLevel === 'HIGH' ? '#EF4444' : '#F59E0B', fontFamily: 'monospace', marginTop: '4px' }}>
                  {aiModalStory.impactLevel === 'HIGH' ? 'BULLISH USD ▲' : 'NEUTRAL / MIXED'}
                </div>
                <div style={{ fontSize: '9.5px', color: T.textSecondary, marginTop: '2px' }}>
                  Est. Move: 35–50 Pips
                </div>
              </div>
            </div>

            {/* Affected Assets & Key Levels */}
            <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, color: T.textSecondary, display: 'flex', justifyContent: 'space-between' }}>
                <span>PRIMARY IMPACTED ASSETS</span>
                <span style={{ fontFamily: 'monospace', color: '#3B82F6' }}>
                  {aiModalStory.affectedAssets?.join(', ') || 'USD, EUR/USD, Gold'}
                </span>
              </div>
              <div style={{ fontSize: '10.5px', color: T.textSecondary, lineHeight: '1.4' }}>
                <strong style={{ color: T.textPrimary }}>Trade Setup:</strong> Breakout expected above resistance pivot. Look for retest before entry.
              </div>
            </div>

            {/* AI Executive Summary */}
            <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: isLight ? 'rgba(59, 130, 246, 0.08)' : '#0F172A', border: `1px solid ${isLight ? 'rgba(59, 130, 246, 0.2)' : '#1E293B'}` }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#3B82F6', marginBottom: '4px' }}>
                🤖 AI Institutional Executive Brief
              </div>
              <div style={{ fontSize: '11px', color: T.textPrimary, lineHeight: '1.45' }}>
                {aiModalStory.description || "The wire item highlights structural liquidity shifts across global trading desks. High-impact macro events typically trigger directional breakout moves within 15 to 45 minutes of release."}
              </div>
            </div>

            {/* Footer Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${T.border}`, paddingTop: '10px' }}>
              <a
                href={aiModalStory.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '11px', color: '#3B82F6', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
              >
                <span>Read Full Wire Article</span>
                <ExternalLink style={{ width: '12px', height: '12px' }} />
              </a>

              <button
                onClick={() => setAiModalStory(null)}
                style={{
                  padding: '6px 14px',
                  backgroundColor: '#1D4ED8',
                  color: '#FFFFFF',
                  border: '1px solid #2563EB',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '11px'
                }}
              >
                Close Briefing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

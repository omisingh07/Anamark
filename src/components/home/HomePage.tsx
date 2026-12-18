import React, { useState, useEffect } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  TrendingUp,
  Brain,
  BarChart3,
  Flame,
  BookOpen,
  Globe2,
  PieChart,
  Cpu,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  FileCode2,
  ShieldCheck,
  Zap,
  Play
} from 'lucide-react';
import { RedFolderIcon, OrangeFolderIcon, YellowFolderIcon } from '../news/LiveNewsFeed';

// Live Ticker Strip Assets Data with subtle dynamic tick simulation
interface TickerAsset {
  symbol: string;
  name: string;
  price: string;
  rawPrice: number;
  change: string;
  rawChange: number;
  isPositive: boolean;
  volume: string;
}

const INITIAL_MARKET_TICKERS: TickerAsset[] = [
  { symbol: 'BTC/USD', name: 'Bitcoin', price: '$64,894.95', rawPrice: 64894.95, change: '+2.45%', rawChange: 2.45, isPositive: true, volume: '$28.4B' },
  { symbol: 'EUR/USD', name: 'Euro / Dollar', price: '1.0924', rawPrice: 1.0924, change: '-0.12%', rawChange: -0.12, isPositive: false, volume: '$65.2B' },
  { symbol: 'XAU/USD', name: 'Gold Spot', price: '$2,418.50', rawPrice: 2418.50, change: '+0.85%', rawChange: 0.85, isPositive: true, volume: '$8.6B' },
  { symbol: 'NASDAQ', name: 'US Tech 100', price: '18,540.25', rawPrice: 18540.25, change: '+1.15%', rawChange: 1.15, isPositive: true, volume: '$32.8B' },
  { symbol: 'ETH/USD', name: 'Ethereum', price: '$3,485.20', rawPrice: 3485.20, change: '+3.80%', rawChange: 3.80, isPositive: true, volume: '$14.2B' }
];

// Sample Market Intelligence Stories
const HOME_NEWS_STORIES = [
  {
    id: 'hn_1',
    category: 'MACRO',
    title: 'US inflation expectations shift ahead of major CPI release',
    source: 'Bloomberg Terminal',
    time: '18m ago',
    impact: 'HIGH' as const,
    affected: ['USD', 'XAU/USD', 'EUR/USD']
  },
  {
    id: 'hn_2',
    category: 'CRYPTO',
    title: 'Spot Bitcoin ETF net inflows record $524M as institutional accumulation strengthens',
    source: 'CoinDesk Pro',
    time: '42m ago',
    impact: 'HIGH' as const,
    affected: ['BTC', 'ETH', 'MSTR']
  },
  {
    id: 'hn_3',
    category: 'FOREX',
    title: 'ECB President Lagarde: Disinflation process is well on track toward 2% target',
    source: 'Reuters Financial',
    time: '1h ago',
    impact: 'MEDIUM' as const,
    affected: ['EUR/USD', 'EUR/GBP', 'DAX']
  },
  {
    id: 'hn_4',
    category: 'COMMODITIES',
    title: 'Gold holds above key $2,400 pivot as central bank reserve accumulation continues',
    source: 'Financial Times',
    time: '2h ago',
    impact: 'LOW' as const,
    affected: ['XAU/USD', 'DXY', 'US10Y']
  }
];

// Realistic Strategy Presets for AI Compiler Interactive Demo
const STRATEGY_PRESETS = [
  {
    id: 'ict_sweep',
    label: 'London Liquidity Sweep',
    prompt: 'During London session, if price sweeps Asian high and prints a 15m Market Structure Shift downward with Fair Value Gap, open Short targeting Asian low with 2R reward.',
    name: 'London Asian Range Liquidity Sweep',
    rules: [
      { label: 'Session Condition', val: 'London Session (07:00 – 16:00 GMT)' },
      { label: 'Liquidity Filter', val: 'Asian High/Low Sweep (>5 pips)' },
      { label: 'Trigger Confirmation', val: '15m MSS + FVG Discount Retracement' },
      { label: 'Risk / Reward Bracket', val: 'Stop-Loss at Sweep High, Take-Profit 2.0R' }
    ]
  },
  {
    id: 'ema_trend',
    label: 'EMA Trend Continuation',
    prompt: 'Buy when 4H EMA 50 is above EMA 200, price pulls back to 15m VWAP, and RSI dips below 35 before crossing back up.',
    name: 'Multi-Timeframe VWAP Pullback Trend',
    rules: [
      { label: 'Higher Timeframe Filter', val: '4H Trend: EMA 50 > EMA 200' },
      { label: 'Execution Level', val: '15m Session VWAP Interaction' },
      { label: 'Momentum Filter', val: 'RSI(14) Oversold Cross (>35)' },
      { label: 'Target & Exit', val: '1.5R Fixed or Trailing EMA 21' }
    ]
  },
  {
    id: 'bb_squeeze',
    label: 'Bollinger Band Squeeze',
    prompt: 'Look for 1-hour Bollinger Band bandwidth below 0.02 followed by a volume surge 2x average and breakout candle close.',
    name: 'Volatility Expansion Breakout',
    rules: [
      { label: 'Volatility Squeeze', val: '1H BB Width < 0.02 Threshold' },
      { label: 'Volume Confirmation', val: 'Volume > 2.0x 20-period SMA' },
      { label: 'Directional Trigger', val: 'Candle Body Close Outside Upper Band' },
      { label: 'Trailing Stop', val: 'Dynamic 20-period EMA Trail' }
    ]
  }
];

export const HomePage: React.FC = () => {
  const {
    setActiveTab,
    theme
  } = useTrading();

  const isLight = theme === 'light';

  // Professional Color Tokens for Light and Dark themes
  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#080A0F',
    bgSecondary: isLight ? '#EEF2F6' : '#0D1015',
    bgCard: isLight ? '#FFFFFF' : '#11141A',
    bgCardElevated: isLight ? '#FAFBFC' : '#151922',
    bgInput: isLight ? '#F8FAFC' : '#080A0F',

    border: isLight ? '#E3E8EF' : '#202631',
    borderSubtle: isLight ? '#EEF2F6' : '#171C25',
    borderStrong: isLight ? '#CBD5E1' : '#2A3342',

    textPrimary: isLight ? '#0F172A' : '#F1F5F9',
    textSecondary: isLight ? '#475569' : '#8B95A5',
    textMuted: isLight ? '#94A3B8' : '#667085',
    textDisabled: isLight ? '#CBD5E1' : '#475569',

    accentGreen: '#00C896',
    accentGreenHover: '#00B386',
    accentGreenDim: isLight ? 'rgba(0, 200, 150, 0.08)' : 'rgba(0, 200, 150, 0.12)',
    accentBlue: '#3B82F6',
    accentBlueDim: isLight ? 'rgba(59, 130, 246, 0.08)' : 'rgba(59, 130, 246, 0.12)',

    profit: '#18B981',
    loss: '#EF5B67',
    warning: '#D9A441',
    neutral: '#718096',

    chartBg: isLight ? '#FFFFFF' : '#0D1015',
    chartGrid: isLight ? '#E8EDF3' : '#171C25',
    chartAxesBg: isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(13, 16, 21, 0.85)',
    chartText: isLight ? '#475569' : '#8B95A5',
    fvgBg: isLight ? 'rgba(0, 200, 150, 0.08)' : 'rgba(0, 200, 150, 0.09)',
    obBg: isLight ? 'rgba(239, 91, 103, 0.08)' : 'rgba(239, 68, 68, 0.12)',
    aiPanelBg: isLight ? 'rgba(0, 200, 150, 0.05)' : '#080A0F',

    shadowSm: isLight ? '0 1px 3px rgba(15, 23, 42, 0.06)' : 'none',
    shadowMd: isLight ? '0 4px 12px rgba(15, 23, 42, 0.06)' : '0 4px 16px rgba(0, 0, 0, 0.35)',

    heroHeadingGradient: isLight
      ? 'linear-gradient(90deg, #0F172A 0%, #0F172A 55%, #00C896 100%)'
      : 'linear-gradient(90deg, #F1F5F9 0%, #E2E8F0 55%, #00E5A0 100%)',
    heroBgGlow: isLight
      ? 'radial-gradient(circle at 50% 0%, rgba(0, 200, 150, 0.08), transparent 40%)'
      : 'radial-gradient(circle at 50% 0%, rgba(0, 242, 157, 0.07), transparent 45%)'
  };

  const [activeNewsCategory, setActiveNewsCategory] = useState<'ALL' | 'FOREX' | 'CRYPTO' | 'MACRO' | 'COMMODITIES'>('ALL');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1m' | '5m' | '15m' | '1h' | '4h' | '1D'>('15m');
  const [activePreset, setActivePreset] = useState(STRATEGY_PRESETS[0]);
  const [tickerAssets, setTickerAssets] = useState<TickerAsset[]>(INITIAL_MARKET_TICKERS);
  const [equityTooltip, setEquityTooltip] = useState<{ day: number; equity: number; benchmark: number; dd: number } | null>(null);

  // Subtle realistic price tick simulation (every 4 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerAssets(prev =>
        prev.map(asset => {
          const delta = (Math.random() - 0.49) * 0.0015 * asset.rawPrice;
          const newRaw = Math.max(0.0001, asset.rawPrice + delta);
          const newChangeRaw = asset.rawChange + (delta / asset.rawPrice) * 10;
          const isPos = newChangeRaw >= 0;
          const formatted = asset.rawPrice < 10 ? newRaw.toFixed(4) : newRaw.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          return {
            ...asset,
            rawPrice: newRaw,
            price: asset.rawPrice < 10 ? formatted : `$${formatted}`,
            rawChange: newChangeRaw,
            change: `${isPos ? '+' : ''}${newChangeRaw.toFixed(2)}%`,
            isPositive: isPos
          };
        })
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const filteredNews = HOME_NEWS_STORIES.filter(
    story => activeNewsCategory === 'ALL' || story.category === activeNewsCategory
  );

  return (
    <div
      className="flex-1 flex flex-col h-full w-full overflow-y-auto custom-scrollbar select-none"
      style={{
        backgroundColor: T.bgPrimary,
        color: T.textPrimary,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >


      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 2. HERO SECTION (Tight, Prominent, Data-Driven) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          padding: '28px 20px 16px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '1020px',
          margin: '0 auto',
          width: '100%',
          backgroundImage: T.heroBgGlow
        }}
      >
        {/* Terminal Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '3px 10px',
            borderRadius: '4px',
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            fontSize: '10px',
            fontWeight: 700,
            color: T.textSecondary,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '12px',
            boxShadow: T.shadowSm
          }}
        >
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: T.accentGreen }} />
          <span>INSTITUTIONAL GRADE ALGORITHMIC TRADING PLATFORM</span>
        </div>

        {/* Hero Headline */}
        <h1
          style={{
            fontSize: 'clamp(26px, 4.2vw, 40px)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: T.textPrimary,
            letterSpacing: '-0.02em',
            margin: '0 0 10px 0',
            maxWidth: '850px'
          }}
        >
          Trade Smarter. Backtest Faster.{' '}
          <span style={{ color: T.accentGreen }}>Execute With Intelligence.</span>
        </h1>

        {/* Hero Subheadline */}
        <p
          style={{
            fontSize: 'clamp(12.5px, 1.6vw, 14.5px)',
            color: T.textSecondary,
            lineHeight: 1.5,
            maxWidth: '680px',
            margin: '0 0 18px 0'
          }}
        >
          ANAMARK is an AI-powered trading intelligence platform built for analysis, strategy development,
          backtesting, and disciplined execution across Forex, Crypto, and Global Equities.
        </p>

        {/* Hero Action CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' }}>
          <button
            onClick={() => setActiveTab('CHART')}
            style={{
              padding: '8px 20px',
              borderRadius: '6px',
              backgroundColor: T.accentGreen,
              border: `1px solid ${T.accentGreen}`,
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'background-color 0.15s, transform 0.1s',
              boxShadow: isLight ? '0 2px 8px rgba(0, 200, 150, 0.25)' : 'none'
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = T.accentGreenHover)}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = T.accentGreen)}
          >
            <span>Open Terminal</span>
            <ArrowRight style={{ width: '14px', height: '14px' }} />
          </button>

          <button
            onClick={() => setActiveTab('AI_STRATEGY')}
            style={{
              padding: '8px 18px',
              borderRadius: '6px',
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              color: T.textPrimary,
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s, background-color 0.15s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = T.accentBlue;
              if (isLight) e.currentTarget.style.backgroundColor = '#F1F5F9';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = T.border;
              if (isLight) e.currentTarget.style.backgroundColor = T.bgCard;
            }}
          >
            <Brain style={{ width: '14px', height: '14px', color: T.accentBlue }} />
            <span>Explore AI Strategy Studio</span>
          </button>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── LIVE MARKET TICKER STRIP ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        id="market-strip"
        style={{
          margin: '0 auto 28px auto',
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          backgroundColor: T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: T.shadowSm
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))'
          }}
        >
          {tickerAssets.map(item => (
            <div
              key={item.symbol}
              onClick={() => setActiveTab('CHART')}
              style={{
                padding: '9px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                borderRight: `1px solid ${T.border}`,
                borderBottom: `1px solid ${T.border}`,
                cursor: 'pointer',
                transition: 'background-color 0.12s'
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = isLight ? '#FFFFFF' : '#11141A')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: T.textPrimary, fontFamily: 'monospace' }}>
                  {item.symbol}
                </span>
                <span style={{ fontSize: '9px', color: T.textMuted }}>{item.name}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '2px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'monospace', color: T.textPrimary }}>
                  {item.price}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    fontWeight: 600,
                    color: item.isPositive ? T.profit : T.loss,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1px'
                  }}
                >
                  {item.isPositive ? <ArrowUpRight style={{ width: '11px', height: '11px' }} /> : <ArrowDownRight style={{ width: '11px', height: '11px' }} />}
                  <span>{item.change}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 3. LIVE MARKET TERMINAL INTERACTIVE PREVIEW ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 48px auto'
        }}
      >
        {/* Terminal Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 14px',
            backgroundColor: T.bgSecondary,
            border: `1px solid ${T.border}`,
            borderBottom: 'none',
            borderTopLeftRadius: '6px',
            borderTopRightRadius: '6px',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '10.5px',
                fontWeight: 700,
                color: T.accentGreen,
                fontFamily: 'monospace'
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: T.accentGreen }} />
              <span>LIVE MARKET TERMINAL</span>
            </span>
            <span style={{ fontSize: '11px', color: T.textMuted }}>·</span>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>
              Strategy Annotated: Liquidity Sweep → MSS → FVG Retracement → Entry (2R)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {/* Timeframes */}
            {(['1m', '5m', '15m', '1h', '4h', '1D'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setSelectedTimeframe(tf)}
                style={{
                  padding: '2px 6px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: selectedTimeframe === tf ? `1px solid ${T.accentBlue}` : '1px solid transparent',
                  backgroundColor: selectedTimeframe === tf ? (isLight ? '#FFFFFF' : '#11141A') : 'transparent',
                  color: selectedTimeframe === tf ? T.textPrimary : T.textSecondary
                }}
              >
                {tf}
              </button>
            ))}

            <button
              onClick={() => setActiveTab('CHART')}
              style={{
                marginLeft: '6px',
                padding: '3px 10px',
                borderRadius: '4px',
                backgroundColor: T.bgCard,
                border: `1px solid ${T.border}`,
                color: T.accentBlue,
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                boxShadow: T.shadowSm
              }}
            >
              <span>Full Chart</span>
              <ExternalLink style={{ width: '10px', height: '10px' }} />
            </button>
          </div>
        </div>

        {/* Terminal Workspace Body */}
        <div
          style={{
            backgroundColor: T.bgPrimary,
            border: `1px solid ${T.border}`,
            borderBottomLeftRadius: '6px',
            borderBottomRightRadius: '6px',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 280px',
            boxShadow: T.shadowMd
          }}
          className="grid-cols-1 lg:grid-cols-[1fr_280px]"
        >
          {/* Main Chart Canvas with Detailed Annotations */}
          <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '340px' }}>
            {/* Chart Top Metadata Strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 800, fontFamily: 'monospace', color: T.textPrimary }}>
                  BTC/USD
                </span>
                <span style={{ fontSize: '10.5px', color: T.textSecondary, fontFamily: 'monospace' }}>15m Institutional</span>
                <span
                  style={{
                    fontSize: '9.5px',
                    padding: '1px 5px',
                    borderRadius: '3px',
                    backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                    color: T.profit,
                    border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                    fontFamily: 'monospace'
                  }}
                >
                  O: $64,720 · H: $65,110 · L: $64,650 · C: $64,894.95
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: T.textSecondary, fontFamily: 'monospace' }}>
                <span style={{ color: T.accentBlue, fontWeight: 600 }}>EMA 9: 64,812.50</span>
                <span>·</span>
                <span style={{ color: T.warning, fontWeight: 600 }}>EMA 21: 64,680.10</span>
                <span>·</span>
                <span style={{ color: T.profit, fontWeight: 600 }}>RSI (14): 58.4</span>
              </div>
            </div>

            {/* Custom High-Density Realistic Trading Chart Graphic */}
            <div
              style={{
                flex: 1,
                width: '100%',
                height: '260px',
                backgroundColor: T.chartBg,
                border: `1px solid ${T.border}`,
                borderRadius: '4px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Subtle grid lines */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `linear-gradient(to right, ${T.chartGrid} 1px, transparent 1px), linear-gradient(to bottom, ${T.chartGrid} 1px, transparent 1px)`,
                  backgroundSize: '45px 28px',
                  opacity: 0.6
                }}
              />

              {/* Price Axis (Right) */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 20,
                  right: 0,
                  width: '55px',
                  borderLeft: `1px solid ${T.border}`,
                  backgroundColor: T.chartAxesBg,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '4px 3px',
                  fontSize: '9px',
                  fontFamily: 'monospace',
                  color: T.chartText,
                  zIndex: 10
                }}
              >
                <span>$65,400</span>
                <span>$65,100</span>
                <span style={{ color: T.accentGreen, fontWeight: 700 }}>$64,894</span>
                <span>$64,600</span>
                <span>$64,300</span>
              </div>

              {/* Time Axis (Bottom) */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 55,
                  height: '20px',
                  borderTop: `1px solid ${T.border}`,
                  backgroundColor: T.chartAxesBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  fontSize: '8.5px',
                  fontFamily: 'monospace',
                  color: T.chartText,
                  zIndex: 10
                }}
              >
                <span>08:30</span>
                <span>09:15</span>
                <span>10:00 (Sweep)</span>
                <span>10:45 (MSS)</span>
                <span>11:30 (Entry)</span>
                <span>12:15</span>
              </div>

              {/* Strategy Annotation 1: Liquidity Sweep Marker */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '17%',
                  padding: '2px 6px',
                  backgroundColor: isLight ? 'rgba(59, 130, 246, 0.10)' : 'rgba(239, 68, 68, 0.15)',
                  border: `1px dashed ${isLight ? T.accentBlue : T.loss}`,
                  borderRadius: '3px',
                  fontSize: '8px',
                  fontFamily: 'monospace',
                  color: isLight ? T.accentBlue : T.loss,
                  zIndex: 5
                }}
              >
                ⚡ Asian High Sweep ($65,180)
              </div>

              {/* Strategy Annotation 2: MSS/BOS Marker */}
              <div
                style={{
                  position: 'absolute',
                  top: '78px',
                  left: '42%',
                  padding: '2px 6px',
                  backgroundColor: isLight ? 'rgba(217, 164, 65, 0.10)' : 'rgba(59, 130, 246, 0.15)',
                  border: `1px dashed ${T.warning}`,
                  borderRadius: '3px',
                  fontSize: '8px',
                  fontFamily: 'monospace',
                  color: T.warning,
                  zIndex: 5
                }}
              >
                ⚡ 15m MSS / Break of Structure ($64,740)
              </div>

              {/* Strategy Annotation 3: FVG Demand Zone */}
              <div
                style={{
                  position: 'absolute',
                  top: '125px',
                  left: '48%',
                  width: '26%',
                  height: '24px',
                  backgroundColor: T.fvgBg,
                  border: `1px dashed ${isLight ? 'rgba(0, 200, 150, 0.5)' : 'rgba(0, 200, 150, 0.4)'}`,
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '6px',
                  fontSize: '8px',
                  fontFamily: 'monospace',
                  color: T.profit,
                  zIndex: 4
                }}
              >
                15m Institutional FVG ($64,680)
              </div>

              {/* Strategy Annotation 4: Long Entry Trigger Marker */}
              <div
                style={{
                  position: 'absolute',
                  top: '142px',
                  left: '54%',
                  padding: '2px 5px',
                  backgroundColor: isLight ? '#FFFFFF' : '#0F2A22',
                  border: `1px solid ${T.accentGreen}`,
                  borderRadius: '2px',
                  fontSize: '8px',
                  fontFamily: 'monospace',
                  color: T.accentGreen,
                  fontWeight: 700,
                  boxShadow: T.shadowSm,
                  zIndex: 6
                }}
              >
                ▲ Long Entry @ $64,720
              </div>

              {/* Take-Profit Line (Dashed Green) */}
              <div
                style={{
                  position: 'absolute',
                  top: '42px',
                  left: '54%',
                  right: '55px',
                  borderTop: `1px dashed ${T.profit}`,
                  display: 'flex',
                  justifyContent: 'flex-end',
                  paddingRight: '6px',
                  zIndex: 5
                }}
              >
                <span
                  style={{
                    backgroundColor: isLight ? '#FFFFFF' : '#0F2A22',
                    border: `1px solid ${isLight ? T.border : '#183D31'}`,
                    color: T.profit,
                    fontSize: '8px',
                    fontFamily: 'monospace',
                    padding: '0 4px',
                    borderRadius: '2px',
                    transform: 'translateY(-50%)',
                    boxShadow: T.shadowSm
                  }}
                >
                  TP: $65,580 (+2.0R)
                </span>
              </div>

              {/* Stop-Loss Line (Dashed Red) */}
              <div
                style={{
                  position: 'absolute',
                  top: '185px',
                  left: '54%',
                  right: '55px',
                  borderTop: `1px dashed ${T.loss}`,
                  display: 'flex',
                  justifyContent: 'flex-end',
                  paddingRight: '6px',
                  zIndex: 5
                }}
              >
                <span
                  style={{
                    backgroundColor: isLight ? '#FFFFFF' : '#2A1518',
                    border: `1px solid ${isLight ? T.border : '#4C1D24'}`,
                    color: T.loss,
                    fontSize: '8px',
                    fontFamily: 'monospace',
                    padding: '0 4px',
                    borderRadius: '2px',
                    transform: 'translateY(-50%)',
                    boxShadow: T.shadowSm
                  }}
                >
                  SL: $64,245 (-1.0R)
                </span>
              </div>

              {/* Candlestick & Indicator Vector Graphic */}
              <svg style={{ position: 'absolute', inset: 0, width: 'calc(100% - 55px)', height: 'calc(100% - 20px)' }}>
                {/* Volume histogram bars at bottom */}
                <rect x="25" y="195" width="6" height="15" fill={isLight ? '#CBD5E1' : '#164E63'} opacity="0.6" />
                <rect x="55" y="185" width="6" height="25" fill={isLight ? '#CBD5E1' : '#164E63'} opacity="0.6" />
                <rect x="85" y="170" width="6" height="40" fill={T.profit} opacity="0.6" />
                <rect x="115" y="160" width="6" height="50" fill={T.loss} opacity="0.6" />
                <rect x="145" y="180" width="6" height="30" fill={T.profit} opacity="0.5" />
                <rect x="175" y="175" width="6" height="35" fill={T.profit} opacity="0.5" />
                <rect x="205" y="165" width="6" height="45" fill={T.accentBlue} opacity="0.6" />
                <rect x="235" y="150" width="6" height="60" fill={T.profit} opacity="0.8" />
                <rect x="265" y="170" width="6" height="40" fill={T.profit} opacity="0.6" />
                <rect x="295" y="155" width="6" height="55" fill={T.profit} opacity="0.7" />

                {/* EMA 21 Yellow Line */}
                <path
                  d="M 10 160 Q 70 150, 130 135 T 200 120 T 270 105 T 340 90 T 420 80 T 500 70"
                  fill="none"
                  stroke={T.warning}
                  strokeWidth="1.2"
                  strokeOpacity="0.85"
                />

                {/* EMA 9 Blue Line */}
                <path
                  d="M 10 170 Q 70 155, 130 125 T 200 110 T 270 95 T 340 78 T 420 68 T 500 58"
                  fill="none"
                  stroke={T.accentBlue}
                  strokeWidth="1.5"
                  strokeOpacity="0.9"
                />

                {/* Sequence of Candlesticks */}
                {/* 1. Asian High Wick Sweep */}
                <line x1="85" y1="20" x2="85" y2="120" stroke={T.loss} strokeWidth="1" />
                <rect x="81" y="45" width="8" height="25" fill={T.loss} />

                {/* 2. Retracement */}
                <line x1="115" y1="50" x2="115" y2="140" stroke={T.loss} strokeWidth="1" />
                <rect x="111" y="65" width="8" height="35" fill={T.loss} />

                {/* 3. MSS Break candle */}
                <line x1="145" y1="90" x2="145" y2="160" stroke={T.profit} strokeWidth="1" />
                <rect x="141" y="100" width="8" height="30" fill={T.profit} />

                {/* 4. Push higher */}
                <line x1="175" y1="75" x2="175" y2="145" stroke={T.profit} strokeWidth="1" />
                <rect x="171" y="85" width="8" height="32" fill={T.profit} />

                {/* 5. Pullback into FVG */}
                <line x1="205" y1="95" x2="205" y2="165" stroke={T.loss} strokeWidth="1" />
                <rect x="201" y="110" width="8" height="28" fill={T.loss} />

                {/* 6. Entry Wick in FVG */}
                <line x1="235" y1="115" x2="235" y2="175" stroke={T.profit} strokeWidth="1.2" />
                <rect x="231" y="125" width="8" height="22" fill={T.profit} />

                {/* 7. Expansion candle */}
                <line x1="265" y1="70" x2="265" y2="140" stroke={T.profit} strokeWidth="1.2" />
                <rect x="261" y="80" width="8" height="38" fill={T.profit} />

                {/* 8. Live Active Candle */}
                <line x1="295" y1="45" x2="295" y2="110" stroke={T.accentGreen} strokeWidth="1.5" />
                <rect x="290" y="52" width="10" height="30" fill={T.accentGreen} />
              </svg>

              {/* Active Price Line Marker */}
              <div
                style={{
                  position: 'absolute',
                  top: '52px',
                  left: 0,
                  right: '55px',
                  borderTop: `1px dashed ${T.accentGreen}`,
                  display: 'flex',
                  justifyContent: 'flex-end',
                  paddingRight: '6px',
                  zIndex: 8
                }}
              >
                <span
                  style={{
                    backgroundColor: T.accentGreen,
                    color: '#FFFFFF',
                    fontSize: '9.5px',
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: '2px',
                    transform: 'translateY(-50%)'
                  }}
                >
                  $64,894.95
                </span>
              </div>
            </div>
          </div>

          {/* Side Order Execution Desk Preview */}
          <div
            style={{
              backgroundColor: T.bgSecondary,
              borderLeft: `1px solid ${T.border}`,
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${T.border}`, paddingBottom: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase' }}>
                Order Execution
              </span>
              <span style={{ fontSize: '9px', color: T.accentGreen, fontFamily: 'monospace', fontWeight: 600 }}>
                PAPER DESK
              </span>
            </div>

            {/* Buy / Sell Quick Switcher */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
              <button
                onClick={() => setActiveTab('CHART')}
                style={{
                  padding: '6px',
                  borderRadius: '4px',
                  backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                  border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                  color: T.profit,
                  fontSize: '11px',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  cursor: 'pointer'
                }}
              >
                BUY LONG
              </button>
              <button
                onClick={() => setActiveTab('CHART')}
                style={{
                  padding: '6px',
                  borderRadius: '4px',
                  backgroundColor: isLight ? 'rgba(239, 91, 103, 0.08)' : '#2A1518',
                  border: `1px solid ${isLight ? 'rgba(239, 91, 103, 0.3)' : '#4C1D24'}`,
                  color: T.loss,
                  fontSize: '11px',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  cursor: 'pointer'
                }}
              >
                SELL SHORT
              </button>
            </div>

            {/* Quantity / Bracket Metrics */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '10.5px', fontFamily: 'monospace' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: T.textSecondary }}>
                <span>Order Type:</span>
                <span style={{ color: T.textPrimary, fontWeight: 600 }}>LIMIT EXECUTION</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: T.textSecondary }}>
                <span>Position Size:</span>
                <span style={{ color: T.textPrimary, fontWeight: 600 }}>0.50 BTC ($32,447)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: T.textSecondary }}>
                <span>Take Profit (TP):</span>
                <span style={{ color: T.profit, fontWeight: 600 }}>$65,580.00 (+2.0R)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: T.textSecondary }}>
                <span>Stop Loss (SL):</span>
                <span style={{ color: T.loss, fontWeight: 600 }}>$64,245.00 (-1.0R)</span>
              </div>
            </div>

            {/* Launch CTA button */}
            <button
              onClick={() => setActiveTab('CHART')}
              style={{
                marginTop: 'auto',
                padding: '8px',
                borderRadius: '4px',
                backgroundColor: T.accentBlue,
                border: `1px solid ${T.accentBlue}`,
                color: '#FFFFFF',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px'
              }}
            >
              <span>Launch Live Terminal</span>
              <ArrowRight style={{ width: '12px', height: '12px' }} />
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 4. SYSTEM ARCHITECTURE (01 — 08) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 48px auto'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentBlue, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            SYSTEM ARCHITECTURE
          </span>
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: T.textPrimary, margin: '4px 0 8px 0', letterSpacing: '-0.01em' }}>
            Everything You Need To Trade With Confidence
          </h2>
          <p style={{ fontSize: '13px', color: T.textSecondary, maxWidth: '620px', margin: '0 auto', lineHeight: '1.45' }}>
            Modular institutional toolsets engineered for discretionary, systematic, and quantitative traders.
          </p>
        </div>

        {/* 8-Grid Core Modules */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '12px'
          }}
        >
          {/* Module 01 */}
          <div
            onClick={() => setActiveTab('CHART')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s, transform 0.1s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = T.accentBlue;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = T.border;
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp style={{ width: '16px', height: '16px', color: T.accentGreen }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>01</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Interactive Terminal</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Real-time charts, multi-timeframe indicators, smart order brackets, and execution tools.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 02 */}
          <div
            onClick={() => setActiveTab('AI_STRATEGY')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Brain style={{ width: '16px', height: '16px', color: T.accentBlue }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>02</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>AI Strategy Studio</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Convert natural English trading ideas and YouTube strategies into structured execution rules.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 03 */}
          <div
            onClick={() => setActiveTab('BACKTEST')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BarChart3 style={{ width: '16px', height: '16px', color: T.warning }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>03</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Backtesting & Monte Carlo</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Test strategies against historical market data, simulate 1,000 drawdown runs, and verify statistical edge.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 04 */}
          <div
            onClick={() => setActiveTab('PAPER_TRADING')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame style={{ width: '16px', height: '16px', color: T.accentGreen }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>04</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Live Paper Desk</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Practice strategies using live market conditions and simulated capital with virtual execution fidelity.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 05 */}
          <div
            onClick={() => setActiveTab('TRADE_JOURNAL')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen style={{ width: '16px', height: '16px', color: T.accentBlue }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>05</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Trade Journal & AI Insights</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Automatically log entries, track psychology tags, and identify recurring execution mistakes.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 06 */}
          <div
            onClick={() => setActiveTab('MARKET_SESSIONS')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Globe2 style={{ width: '16px', height: '16px', color: T.accentGreen }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>06</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Global Sessions & Killzones</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Track London, New York, Asian market hours, overlap windows, and ICT killzone timings.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 07 */}
          <div
            onClick={() => setActiveTab('PORTFOLIO')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PieChart style={{ width: '16px', height: '16px', color: T.warning }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>07</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Institutional Analytics</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Analyze ETF flows, open interest, exchange liquidation heatmaps, and portfolio risk distributions.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>

          {/* Module 08 */}
          <div
            onClick={() => setActiveTab('BROKER_GATEWAY')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '4px', backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Cpu style={{ width: '16px', height: '16px', color: T.accentBlue }} />
              </div>
              <span style={{ fontSize: '10.5px', fontFamily: 'monospace', fontWeight: 700, color: T.textMuted }}>08</span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, margin: 0 }}>Broker Gateway & APIs</h3>
            <p style={{ fontSize: '11.5px', color: T.textSecondary, margin: 0, lineHeight: 1.45 }}>
              Connect Binance, Alpaca, Interactive Brokers, Zerodha, and MetaTrader 5 via encrypted webhook endpoints.
            </p>
            <span style={{ marginTop: 'auto', fontSize: '11px', color: T.accentBlue, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
              Open Module →
            </span>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 5. NEW SECTION: HOW ANAMARK WORKS (Workflow 01–06) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto',
          backgroundColor: T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '24px 20px',
          boxShadow: T.shadowSm
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentGreen, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            CORE METHODOLOGY & WORKFLOW
          </span>
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 800, color: T.textPrimary, margin: '4px 0 8px 0', letterSpacing: '-0.01em' }}>
            From Trading Idea To Validated Strategy.
          </h2>
          <p style={{ fontSize: '12.5px', color: T.textSecondary, maxWidth: '720px', margin: '0 auto', lineHeight: '1.5' }}>
            Describe your setup in plain English. ANAMARK converts it into deterministic rules, tests it against historical data,
            validates risk, and lets you paper trade before execution.
          </p>
        </div>

        {/* 6-Step Horizontal Pipeline Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '8px',
            position: 'relative'
          }}
        >
          {/* Step 1: DESCRIBE */}
          <div
            onClick={() => setActiveTab('AI_STRATEGY')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentGreen)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.accentGreen,
                  backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                  border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                01
              </span>
              <FileCode2 style={{ width: '13px', height: '13px', color: T.textSecondary }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>DESCRIBE</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              Write your trading idea in plain English.
            </p>
          </div>

          {/* Step 2: COMPILE */}
          <div
            onClick={() => setActiveTab('AI_STRATEGY')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.accentBlue,
                  backgroundColor: isLight ? 'rgba(59, 130, 246, 0.08)' : '#1E293B',
                  border: `1px solid ${isLight ? 'rgba(59, 130, 246, 0.3)' : '#334155'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                02
              </span>
              <Brain style={{ width: '13px', height: '13px', color: T.accentBlue }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>COMPILE</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              AI converts idea into structured trading rules.
            </p>
          </div>

          {/* Step 3: BACKTEST */}
          <div
            onClick={() => setActiveTab('BACKTEST')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.warning)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.warning,
                  backgroundColor: isLight ? 'rgba(217, 164, 65, 0.08)' : '#2A2210',
                  border: `1px solid ${isLight ? 'rgba(217, 164, 65, 0.3)' : '#78350F'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                03
              </span>
              <BarChart3 style={{ width: '13px', height: '13px', color: T.warning }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>BACKTEST</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              Run strategy against historical market data.
            </p>
          </div>

          {/* Step 4: VALIDATE */}
          <div
            onClick={() => setActiveTab('BACKTEST')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.profit)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.profit,
                  backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                  border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                04
              </span>
              <ShieldCheck style={{ width: '13px', height: '13px', color: T.profit }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>VALIDATE</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              Analyze expectancy, drawdown & Monte Carlo.
            </p>
          </div>

          {/* Step 5: PAPER TRADE */}
          <div
            onClick={() => setActiveTab('PAPER_TRADING')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentGreen)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.accentGreen,
                  backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                  border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                05
              </span>
              <Play style={{ width: '13px', height: '13px', color: T.accentGreen }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>PAPER TRADE</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              Test against live market with virtual capital.
            </p>
          </div>

          {/* Step 6: EXECUTE */}
          <div
            onClick={() => setActiveTab('BROKER_GATEWAY')}
            style={{
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: '6px',
              padding: '14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: T.shadowSm,
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: T.accentBlue,
                  backgroundColor: isLight ? 'rgba(59, 130, 246, 0.08)' : '#1E293B',
                  border: `1px solid ${isLight ? 'rgba(59, 130, 246, 0.3)' : '#334155'}`,
                  padding: '1px 5px',
                  borderRadius: '3px'
                }}
              >
                06
              </span>
              <Zap style={{ width: '13px', height: '13px', color: T.accentBlue }} />
            </div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary, margin: '2px 0 0 0' }}>EXECUTE</h4>
            <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0, lineHeight: 1.4 }}>
              Connect broker API and execute when ready.
            </p>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 6. AI STRATEGY COMPILER (Interactive & Realistic) ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto',
          backgroundColor: isLight ? '#FFFFFF' : T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '24px',
          boxShadow: T.shadowSm
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentGreen, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              NATURAL LANGUAGE STRATEGY COMPILER
            </span>
            <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 800, color: T.textPrimary, margin: '3px 0 0 0' }}>
              Turn Trading Ideas Into Testable Strategies.
            </h2>
          </div>

          {/* Preset Prompts Switcher */}
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {STRATEGY_PRESETS.map(preset => (
              <button
                key={preset.id}
                onClick={() => setActivePreset(preset)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: activePreset.id === preset.id ? `1px solid ${T.accentBlue}` : `1px solid ${T.border}`,
                  backgroundColor: activePreset.id === preset.id ? (isLight ? '#F1F5F9' : '#11141A') : (isLight ? '#FFFFFF' : '#080A0F'),
                  color: activePreset.id === preset.id ? T.textPrimary : T.textSecondary
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Realistic Strategy Compiler Prompt & Response Card */}
        <div
          style={{
            backgroundColor: isLight ? '#FAFBFC' : '#11141A',
            border: `1px solid ${T.border}`,
            borderRadius: '6px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          {/* User Prompt Box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '10px', fontWeight: 700, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                TRADER INPUT (PLAIN ENGLISH):
              </span>
              <span style={{ fontSize: '9.5px', color: T.textMuted }}>Live compiler demo</span>
            </div>
            <div
              style={{
                backgroundColor: T.bgInput,
                border: `1px solid ${T.border}`,
                borderRadius: '4px',
                padding: '10px 14px',
                fontFamily: 'monospace',
                fontSize: '12px',
                color: T.textPrimary,
                lineHeight: '1.5'
              }}
            >
              “{activePreset.prompt}”
            </div>
          </div>

          {/* AI Response Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '10px', fontWeight: 700, color: T.accentGreen, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                AI STRATEGY COMPILER RESPONSE:
              </span>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  color: T.profit,
                  backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
                  border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
                  padding: '1px 6px',
                  borderRadius: '3px'
                }}
              >
                ✓ Deterministic Rules Compiled
              </span>
            </div>

            <div
              style={{
                backgroundColor: T.aiPanelBg,
                border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.25)' : '#183D31'}`,
                borderRadius: '4px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: T.profit, fontWeight: 700, fontSize: '12px' }}>
                <CheckCircle2 style={{ width: '14px', height: '14px' }} />
                <span>Strategy Detected: {activePreset.name}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '6px', fontSize: '11px', color: T.textPrimary, fontFamily: 'monospace' }}>
                {activePreset.rules.map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ color: T.profit, fontWeight: 700 }}>✓</span>
                    <span style={{ color: T.textSecondary }}>{r.label}:</span>
                    <span style={{ color: T.textPrimary, fontWeight: 600 }}>{r.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '4px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('BACKTEST')}
              style={{
                padding: '7px 16px',
                borderRadius: '4px',
                backgroundColor: T.accentGreen,
                border: `1px solid ${T.accentGreen}`,
                color: '#FFFFFF',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                transition: 'background-color 0.15s'
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = T.accentGreenHover)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = T.accentGreen)}
            >
              <span>Backtest Strategy →</span>
            </button>

            <button
              onClick={() => setActiveTab('AI_STRATEGY')}
              style={{
                padding: '7px 14px',
                borderRadius: '4px',
                backgroundColor: T.bgCard,
                border: `1px solid ${T.border}`,
                color: T.textPrimary,
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
            >
              Modify Strategy in Studio
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 7. PERFORMANCE & BACKTESTING ANALYTICS SECTION ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentBlue, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            HISTORICAL DATA VALIDATION
          </span>
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, color: T.textPrimary, margin: '4px 0 6px 0' }}>
            Know The Numbers Before You Risk Capital.
          </h2>
          <p style={{ fontSize: '13px', color: T.textSecondary, maxWidth: '620px', margin: '0 auto' }}>
            Walk-forward backtesting and Monte Carlo simulation verify risk-adjusted edge and statistical expectancy.
          </p>
        </div>

        {/* Analytics KPI Metrics Cards Bar (Including Expectancy & Sharpe Ratio) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '8px',
            marginBottom: '12px'
          }}
        >
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Win Rate</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.profit, margin: '2px 0' }}>68.4%</div>
            <span style={{ fontSize: '9px', color: T.textMuted }}>234W / 108L</span>
          </div>

          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Profit Factor</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.textPrimary, margin: '2px 0' }}>2.42</div>
            <span style={{ fontSize: '9px', color: T.profit }}>Gross $82.4K</span>
          </div>

          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Net Profit</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.profit, margin: '2px 0' }}>+$48,250.00</div>
            <span style={{ fontSize: '9px', color: T.profit }}>+48.25% Net</span>
          </div>

          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Max Drawdown</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.loss, margin: '2px 0' }}>-6.8%</div>
            <span style={{ fontSize: '9px', color: T.textMuted }}>Recovery: 4d</span>
          </div>

          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Total Trades</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.textPrimary, margin: '2px 0' }}>342</div>
            <span style={{ fontSize: '9px', color: T.textMuted }}>Avg Hold: 3.2h</span>
          </div>

          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Avg R:R</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.accentBlue, margin: '2px 0' }}>1:2.35</div>
            <span style={{ fontSize: '9px', color: T.textMuted }}>Risk-Reward</span>
          </div>

          {/* Expectancy */}
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.4)' : '#183D31'}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.accentGreen, textTransform: 'uppercase', fontWeight: 700 }}>Expectancy</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.accentGreen, margin: '2px 0' }}>+1.48R</div>
            <span style={{ fontSize: '9px', color: T.profit }}>Per Execution</span>
          </div>

          {/* Sharpe Ratio */}
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '12px 14px', boxShadow: T.shadowSm }}>
            <span style={{ fontSize: '10px', color: T.textSecondary, textTransform: 'uppercase', fontWeight: 600 }}>Sharpe Ratio</span>
            <div style={{ fontSize: '17px', fontWeight: 800, fontFamily: 'monospace', color: T.warning, margin: '2px 0' }}>1.82</div>
            <span style={{ fontSize: '9px', color: T.textMuted }}>Risk-Adjusted</span>
          </div>
        </div>

        {/* Equity Curve & Performance Chart Card */}
        <div
          style={{
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: '6px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: T.shadowSm
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: T.textPrimary }}>Equity Growth & Drawdown Vector</span>
              <span style={{ fontSize: '10px', color: T.textMuted, fontFamily: 'monospace' }}>Initial: $100,000 → Current: $148,250</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', fontFamily: 'monospace' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: T.accentGreen }}>
                <span style={{ width: '8px', height: '2px', backgroundColor: T.accentGreen }} /> Strategy Equity
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: T.textSecondary }}>
                <span style={{ width: '8px', height: '2px', backgroundColor: T.textSecondary }} /> Buy & Hold Benchmark
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: T.loss }}>
                <span style={{ width: '8px', height: '2px', backgroundColor: T.loss }} /> Drawdown Zone (-6.8%)
              </span>
            </div>
          </div>

          {/* Interactive Equity Chart SVG Vector with Tooltip hover */}
          <div
            style={{ height: '150px', width: '100%', position: 'relative', cursor: 'crosshair' }}
            onMouseMove={e => {
              const rect = e.currentTarget.getBoundingClientRect();
              const xPercent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              const day = Math.floor(xPercent * 342) + 1;
              const equity = 100000 + xPercent * 48250 + Math.sin(xPercent * 18) * 1200;
              const benchmark = 100000 + xPercent * 14200 + Math.cos(xPercent * 10) * 800;
              const dd = xPercent > 0.45 && xPercent < 0.6 ? -6.8 : -2.1;
              setEquityTooltip({ day, equity, benchmark, dd });
            }}
            onMouseLeave={() => setEquityTooltip(null)}
          >
            <svg style={{ width: '100%', height: '100%' }} preserveAspectRatio="none" viewBox="0 0 800 130">
              {/* Subtle Grid Lines */}
              <line x1="0" y1="30" x2="800" y2="30" stroke={T.chartGrid} strokeWidth="1" strokeDasharray="3,3" />
              <line x1="0" y1="65" x2="800" y2="65" stroke={T.chartGrid} strokeWidth="1" strokeDasharray="3,3" />
              <line x1="0" y1="100" x2="800" y2="100" stroke={T.chartGrid} strokeWidth="1" strokeDasharray="3,3" />

              {/* Drawdown Area Under Performance */}
              <polygon
                points="360,65 420,80 470,72 470,120 360,120"
                fill={T.loss}
                opacity="0.08"
              />

              {/* Buy & Hold Benchmark Gray Line with realistic volatility */}
              <path
                d="M 0 100 L 60 98 L 120 102 L 180 94 L 240 97 L 300 90 L 360 88 L 420 95 L 480 88 L 540 82 L 600 84 L 660 76 L 720 74 L 800 68"
                fill="none"
                stroke={isLight ? '#94A3B8' : '#475569'}
                strokeWidth="1.5"
              />

              {/* Realistic Strategy Equity Line with Natural Consolidation & Growth */}
              <path
                d="M 0 110 L 60 100 L 120 92 L 180 96 L 240 82 L 300 74 L 360 65 L 420 80 L 470 72 L 530 54 L 600 42 L 670 48 L 730 32 L 800 18"
                fill="none"
                stroke={T.accentGreen}
                strokeWidth="2.2"
              />

              {/* Gradient Area Fill */}
              <path
                d="M 0 110 L 60 100 L 120 92 L 180 96 L 240 82 L 300 74 L 360 65 L 420 80 L 470 72 L 530 54 L 600 42 L 670 48 L 730 32 L 800 18 L 800 130 L 0 130 Z"
                fill="url(#greenEquityGradient)"
                opacity={isLight ? '0.08' : '0.10'}
              />

              <defs>
                <linearGradient id="greenEquityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={T.accentGreen} />
                  <stop offset="100%" stopColor={T.bgPrimary} />
                </linearGradient>
              </defs>
            </svg>

            {/* Hover Tooltip Overlay */}
            {equityTooltip && (
              <div
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '14px',
                  backgroundColor: T.bgCard,
                  border: `1px solid ${T.border}`,
                  borderRadius: '4px',
                  padding: '6px 10px',
                  fontSize: '10px',
                  fontFamily: 'monospace',
                  display: 'flex',
                  gap: '12px',
                  boxShadow: T.shadowMd,
                  zIndex: 20
                }}
              >
                <span style={{ color: T.textSecondary }}>Trade #{equityTooltip.day}</span>
                <span style={{ color: T.accentGreen, fontWeight: 700 }}>Strategy: ${equityTooltip.equity.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                <span style={{ color: T.textMuted }}>Buy & Hold: ${equityTooltip.benchmark.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                <span style={{ color: equityTooltip.dd < -3 ? T.loss : T.textSecondary }}>DD: {equityTooltip.dd}%</span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: `1px solid ${T.border}`, paddingTop: '10px' }}>
            <button
              onClick={() => setActiveTab('BACKTEST')}
              style={{
                background: 'none',
                border: 'none',
                color: T.accentBlue,
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>Explore Full Backtesting Engine</span>
              <ArrowRight style={{ width: '12px', height: '12px' }} />
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 8. MARKET INTELLIGENCE SECTION ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentBlue, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              REAL-TIME FINANCIAL WIRE
            </span>
            <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 800, color: T.textPrimary, margin: '3px 0 0 0' }}>
              Market News & Macro Intelligence
            </h2>
          </div>

          {/* Category Switcher Tabs */}
          <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap' }}>
            {(['ALL', 'FOREX', 'CRYPTO', 'MACRO', 'COMMODITIES'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveNewsCategory(cat)}
                style={{
                  padding: '3px 8px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: activeNewsCategory === cat ? `1px solid ${T.accentBlue}` : `1px solid ${T.border}`,
                  backgroundColor: activeNewsCategory === cat ? (isLight ? '#F1F5F9' : '#11141A') : (isLight ? '#FFFFFF' : '#080A0F'),
                  color: activeNewsCategory === cat ? T.textPrimary : T.textSecondary
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Compact News Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '10px'
          }}
        >
          {filteredNews.map(story => (
            <div
              key={story.id}
              onClick={() => setActiveTab('MARKET_INTEL')}
              style={{
                backgroundColor: T.bgCard,
                border: `1px solid ${T.border}`,
                borderRadius: '6px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: T.shadowSm,
                transition: 'border-color 0.12s'
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {story.impact === 'HIGH' ? <RedFolderIcon /> : story.impact === 'MEDIUM' ? <OrangeFolderIcon /> : <YellowFolderIcon />}
                  <span style={{ fontSize: '9.5px', fontWeight: 600, color: story.impact === 'HIGH' ? T.loss : story.impact === 'MEDIUM' ? T.warning : T.accentBlue }}>
                    {story.impact} IMPACT
                  </span>
                </div>
                <span style={{ fontSize: '9.5px', color: T.textMuted, fontFamily: 'monospace' }}>{story.time}</span>
              </div>

              <h4 style={{ fontSize: '12px', fontWeight: 600, color: isLight ? T.textPrimary : T.accentBlue, margin: 0, lineHeight: 1.35 }}>
                {story.title}
              </h4>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${T.border}`, paddingTop: '6px', marginTop: 'auto' }}>
                <span style={{ fontSize: '10px', color: T.textSecondary }}>From {story.source}</span>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {story.affected.map((a, i) => (
                    <span key={i} style={{ fontSize: '9px', fontFamily: 'monospace', color: T.accentBlue, backgroundColor: T.bgSecondary, border: `1px solid ${T.border}`, padding: '1px 4px', borderRadius: '2px' }}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 9. GLOBAL TRADING SESSIONS & VOLATILITY TIMELINE ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto',
          backgroundColor: T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '20px',
          boxShadow: T.shadowSm
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: T.accentGreen, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              GLOBAL MARKET CLOCK & OVERLAPS
            </span>
            <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 800, color: T.textPrimary, margin: '3px 0 0 0' }}>
              Global Trading Sessions & Volatility Windows
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('MARKET_SESSIONS')}
            style={{
              padding: '4px 10px',
              borderRadius: '4px',
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              color: T.accentBlue,
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: T.shadowSm
            }}
          >
            Open Sessions Desk →
          </button>
        </div>

        {/* 24h Visual Timeline Bar */}
        <div
          style={{
            backgroundColor: T.bgCard,
            border: `1px solid ${T.border}`,
            borderRadius: '4px',
            padding: '10px 14px',
            marginBottom: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            boxShadow: T.shadowSm
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', fontFamily: 'monospace', color: T.textMuted }}>
            <span>00:00 GMT</span>
            <span>04:00</span>
            <span>08:00 (London Open)</span>
            <span>12:00 (NY Open / Overlap)</span>
            <span>16:00 (London Close)</span>
            <span>20:00</span>
            <span>24:00</span>
          </div>

          {/* Session Horizontal Multi-bar */}
          <div style={{ height: '14px', width: '100%', backgroundColor: isLight ? '#E2E8F0' : '#080A0F', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
            {/* Asian Bar */}
            <div style={{ position: 'absolute', left: '0%', width: '37.5%', height: '100%', backgroundColor: isLight ? '#94A3B8' : '#334155', opacity: 0.5 }} title="Asian Session (00:00 - 09:00 GMT)" />
            {/* London Bar */}
            <div style={{ position: 'absolute', left: '29.1%', width: '37.5%', height: '100%', backgroundColor: isLight ? '#00C896' : '#065F46', opacity: isLight ? 0.7 : 1 }} title="London Session (07:00 - 16:00 GMT)" />
            {/* NY Bar */}
            <div style={{ position: 'absolute', left: '50%', width: '37.5%', height: '100%', backgroundColor: isLight ? '#3B82F6' : '#1E3A8A', opacity: isLight ? 0.7 : 1 }} title="New York Session (12:00 - 21:00 GMT)" />
            {/* London + NY Overlap (Peak Liquidity) */}
            <div style={{ position: 'absolute', left: '50%', width: '16.6%', height: '100%', backgroundColor: T.accentGreen, opacity: 0.9 }} title="🔥 Peak Overlap Window (12:00 - 16:00 GMT)" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '9.5px', color: T.textSecondary }}>
            <span style={{ color: T.profit, fontWeight: 600 }}>● Active Killzone: London Open & NY Overlap</span>
            <span style={{ color: T.textMuted, fontFamily: 'monospace' }}>Timezone: UTC / London Reference</span>
          </div>
        </div>

        {/* 3 Sessions Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
          {/* Asian */}
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '14px', boxShadow: T.shadowSm }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: T.textPrimary }}>🌏 Asian Session</span>
              <span style={{ fontSize: '9px', color: T.textMuted, backgroundColor: T.bgSecondary, padding: '1px 5px', borderRadius: '3px' }}>CLOSED</span>
            </div>
            <p style={{ fontSize: '11px', color: T.textSecondary, margin: '0 0 8px 0' }}>Tokyo · Sydney · Hong Kong (00:00 – 09:00 GMT)</p>
            <div style={{ fontSize: '10px', color: T.textMuted, borderTop: `1px solid ${T.border}`, paddingTop: '6px' }}>
              Characteristics: Range consolidation & Asian liquidity building.
            </div>
          </div>

          {/* London */}
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.4)' : '#183D31'}`, borderRadius: '6px', padding: '14px', boxShadow: T.shadowSm }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: T.accentGreen }}>🇬🇧 London Session</span>
              <span style={{ fontSize: '9px', color: T.profit, backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22', border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`, padding: '1px 5px', borderRadius: '3px', fontWeight: 700 }}>ACTIVE</span>
            </div>
            <p style={{ fontSize: '11px', color: T.textSecondary, margin: '0 0 8px 0' }}>Frankfurt · London (07:00 – 16:00 GMT)</p>
            <div style={{ fontSize: '10px', color: T.profit, borderTop: `1px solid ${T.border}`, paddingTop: '6px' }}>
              ⚡ London Killzone: Peak European institutional volume expansion.
            </div>
          </div>

          {/* New York */}
          <div style={{ backgroundColor: T.bgCard, border: `1px solid ${T.border}`, borderRadius: '6px', padding: '14px', boxShadow: T.shadowSm }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: T.textPrimary }}>🇺🇸 New York Session</span>
              <span style={{ fontSize: '9px', color: T.profit, backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22', border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`, padding: '1px 5px', borderRadius: '3px', fontWeight: 700 }}>ACTIVE</span>
            </div>
            <p style={{ fontSize: '11px', color: T.textSecondary, margin: '0 0 8px 0' }}>Wall Street (12:00 – 21:00 GMT)</p>
            <div style={{ fontSize: '10px', color: T.accentBlue, borderTop: `1px solid ${T.border}`, paddingTop: '6px' }}>
              🔥 NY AM Killzone & London Overlap: Maximum liquidity depth.
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 10. TRUST & PLATFORM BENCHMARK STATS ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto',
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
          padding: '24px 0'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: T.accentGreen, marginBottom: '2px' }}>Deterministic</div>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>Reproducible Strategy Backtesting</span>
          </div>

          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: T.textPrimary, marginBottom: '2px' }}>100+</div>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>Indicators & Quantitative Tools</span>
          </div>

          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: T.accentBlue, marginBottom: '2px' }}>24/7</div>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>Continuous Market Monitoring</span>
          </div>

          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: T.warning, marginBottom: '2px' }}>Multi-Market</div>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>Forex • Crypto • Metals • Indices</span>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 11. FINAL CTA SECTION ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '1160px',
          width: 'calc(100% - 32px)',
          margin: '0 auto 54px auto',
          backgroundColor: T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '36px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: T.shadowSm
        }}
      >
        <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 800, color: T.textPrimary, margin: '0 0 10px 0', letterSpacing: '-0.01em' }}>
          Build. Test. Analyze. Trade.
        </h2>
        <p style={{ fontSize: '13px', color: T.textSecondary, maxWidth: '580px', margin: '0 0 22px 0', lineHeight: '1.5' }}>
          Stop guessing. Build your strategy in plain English, validate it against historical data,
          and practice execution before risking capital.
        </p>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => setActiveTab('CHART')}
            style={{
              padding: '9px 22px',
              borderRadius: '6px',
              backgroundColor: T.accentGreen,
              border: `1px solid ${T.accentGreen}`,
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: isLight ? '0 2px 8px rgba(0, 200, 150, 0.25)' : 'none',
              transition: 'background-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = T.accentGreenHover)}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = T.accentGreen)}
          >
            <span>Launch ANAMARK →</span>
          </button>

          <button
            onClick={() => setActiveTab('BACKTEST')}
            style={{
              padding: '9px 20px',
              borderRadius: '6px',
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              color: T.textPrimary,
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: T.shadowSm
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = T.accentBlue)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
          >
            Explore Backtesting
          </button>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* ── 12. INSTITUTIONAL FOOTER ── */}
      {/* ────────────────────────────────────────────────────────── */}
      <footer
        style={{
          backgroundColor: T.bgSecondary,
          borderTop: `1px solid ${T.border}`,
          padding: '36px 20px 24px 20px',
          marginTop: 'auto'
        }}
      >
        <div
          style={{
            maxWidth: '1160px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginBottom: '28px'
          }}
        >
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp style={{ width: '16px', height: '16px', color: T.accentGreen }} />
              <span style={{ fontSize: '14px', fontWeight: 800, color: T.textPrimary, letterSpacing: '0.04em' }}>ANAMARK</span>
            </div>
            <p style={{ fontSize: '11px', color: T.textSecondary, lineHeight: 1.45, margin: 0 }}>
              Advanced Algorithmic Trading Terminal & Quantitative Backtesting Engine.
            </p>
          </div>

          {/* Platform Columns */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: T.textSecondary }}>
            <span style={{ fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', marginBottom: '2px' }}>Platform</span>
            <span onClick={() => setActiveTab('CHART')} style={{ cursor: 'pointer' }}>Interactive Terminal</span>
            <span onClick={() => setActiveTab('AI_STRATEGY')} style={{ cursor: 'pointer' }}>AI Strategy Studio</span>
            <span onClick={() => setActiveTab('BACKTEST')} style={{ cursor: 'pointer' }}>Backtesting & Monte Carlo</span>
            <span onClick={() => setActiveTab('PAPER_TRADING')} style={{ cursor: 'pointer' }}>Paper Trading Desk</span>
            <span onClick={() => setActiveTab('PORTFOLIO')} style={{ cursor: 'pointer' }}>Institutional Analytics</span>
          </div>

          {/* Markets Columns */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: T.textSecondary }}>
            <span style={{ fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', marginBottom: '2px' }}>Markets</span>
            <span onClick={() => setActiveTab('CHART')} style={{ cursor: 'pointer' }}>Forex Majors (G10)</span>
            <span onClick={() => setActiveTab('CHART')} style={{ cursor: 'pointer' }}>Cryptocurrency (BTC / ETH / SOL)</span>
            <span onClick={() => setActiveTab('CHART')} style={{ cursor: 'pointer' }}>Precious Metals (XAU / XAG)</span>
            <span onClick={() => setActiveTab('CHART')} style={{ cursor: 'pointer' }}>Indices (NASDAQ / SPX / NIFTY)</span>
          </div>

          {/* Resources & Legal */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: T.textSecondary }}>
            <span style={{ fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', marginBottom: '2px' }}>Resources & Legal</span>
            <span onClick={() => setActiveTab('MARKET_INTEL')} style={{ cursor: 'pointer' }}>Market Intelligence</span>
            <span onClick={() => setActiveTab('BROKER_GATEWAY')} style={{ cursor: 'pointer' }}>Broker Gateway & APIs</span>
            <span style={{ color: T.textSecondary }}>Documentation & Risk Rules</span>
            <span style={{ color: T.textSecondary }}>Data Sources & Privacy</span>
            <span style={{ color: T.textSecondary }}>Terms of Service</span>
          </div>
        </div>

        {/* Footnote Disclosures */}
        <div style={{ maxWidth: '1160px', margin: '0 auto', borderTop: `1px solid ${T.border}`, paddingTop: '16px', fontSize: '10px', color: T.textMuted, lineHeight: 1.45 }}>
          <p style={{ margin: '0 0 6px 0' }}>
            © {new Date().getFullYear()} ANAMARK Trading Technologies. All rights reserved. Built for institutional and professional algorithmic market analysis.
          </p>
          <p style={{ margin: 0 }}>
            *Disclaimer: Backtested results do not guarantee future returns. Simulated trading and historical backtesting are subject to market regime shifts, execution slippage, and spread variance.
          </p>
        </div>
      </footer>
    </div>
  );
};

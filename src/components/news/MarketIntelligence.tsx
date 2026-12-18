import React, { useState } from 'react';
import { MarketMoversBar } from './MarketMoversBar';
import { MacroCalendar } from './MacroCalendar';
import { InstitutionalFlowPanel } from './InstitutionalFlowPanel';
import { CryptoIntelPanel } from './CryptoIntelPanel';
import { ForexMacroPanel } from './ForexMacroPanel';
import { WhyIsMarketMoving } from './WhyIsMarketMoving';
import { LiveNewsFeed } from './LiveNewsFeed';
import {
  Calendar,
  Activity,
  Database,
  Globe2,
  Sparkles,
  RefreshCw,
  Rss,
  Bitcoin,
  DollarSign
} from 'lucide-react';

import { useTrading } from '../../context/TradingContext';

type IntelView =
  | 'FOREX_NEWS'
  | 'CRYPTO_NEWS'
  | 'ALL_NEWS'
  | 'CALENDAR'
  | 'FLOWS'
  | 'CRYPTO_INTEL'
  | 'FOREX_MACRO'
  | 'WHY_MOVING';

interface NavButton {
  id: IntelView;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  isLive?: boolean;
}

const NAV_BUTTONS: NavButton[] = [
  { id: 'FOREX_NEWS', label: 'Forex Factory News', icon: DollarSign, isLive: true },
  { id: 'CRYPTO_NEWS', label: 'CoinDesk Crypto News', icon: Bitcoin, isLive: true },
  { id: 'ALL_NEWS', label: 'All News Stream', icon: Rss, isLive: true },
  { id: 'CALENDAR', label: 'Economic Calendar', icon: Calendar, isLive: true },
  { id: 'FLOWS', label: 'Institutional Flows', icon: Activity },
  { id: 'CRYPTO_INTEL', label: 'On-Chain & Derivatives', icon: Database },
  { id: 'FOREX_MACRO', label: 'Central Banks Tracker', icon: Globe2 },
  { id: 'WHY_MOVING', label: 'Market Drivers Analysis', icon: Sparkles }
];

export const MarketIntelligence: React.FC = () => {
  const { theme } = useTrading();
  const isLight = theme === 'light';
  const [activeView, setActiveView] = useState<IntelView>('FOREX_NEWS');

  const bgPrimary = isLight ? '#F6F8FA' : '#080A0F';
  const bgSecondary = isLight ? '#EEF2F6' : '#0D1015';
  const bgCard = isLight ? '#FFFFFF' : '#11141A';
  const border = isLight ? '#E3E8EF' : '#202631';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const accentBlue = '#3B82F6';
  const profit = '#18B981';

  return (
    <div
      className="flex-1 flex flex-col h-full w-full overflow-hidden select-none"
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        height: '100%',
        width: '100%',
        backgroundColor: bgPrimary,
        overflow: 'hidden',
        userSelect: 'none',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* ── 1. CLEAN INSTITUTIONAL TERMINAL HEADER ── */}
      <header
        style={{
          height: '42px',
          padding: '0 14px',
          backgroundColor: bgSecondary,
          borderBottom: `1px solid ${border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexShrink: 0,
          zIndex: 20
        }}
      >
        {/* Title & Live Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <Globe2 style={{ width: '15px', height: '15px', color: accentBlue }} />
          <h1 style={{ fontSize: '13px', fontWeight: 600, color: textPrimary, margin: 0, letterSpacing: '-0.01em' }}>
            Market Intelligence
          </h1>
          <span
            style={{
              fontSize: '9px',
              fontWeight: 600,
              fontFamily: 'monospace',
              color: profit,
              backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22',
              border: `1px solid ${isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31'}`,
              padding: '1px 5px',
              borderRadius: '3px'
            }}
          >
            LIVE
          </span>
        </div>

        {/* Navigation Segmented Tabs */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            overflowX: 'auto',
            padding: '2px 0',
            flex: 1,
            maxWidth: '860px',
            justifyContent: 'center'
          }}
        >
          {NAV_BUTTONS.map(btn => {
            const Icon = btn.icon;
            const isActive = activeView === btn.id;

            return (
              <button
                key={btn.id}
                onClick={() => setActiveView(btn.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '5px',
                  fontSize: '11px',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.12s',
                  flexShrink: 0,
                  cursor: 'pointer',
                  border: isActive ? `1px solid ${accentBlue}` : `1px solid ${border}`,
                  backgroundColor: isActive ? (isLight ? '#FFFFFF' : bgCard) : (isLight ? '#F1F5F9' : bgPrimary),
                  color: isActive ? textPrimary : textSecondary,
                  boxShadow: isActive && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
                }}
              >
                <Icon style={{ width: '13px', height: '13px', color: isActive ? accentBlue : textSecondary }} />
                <span>{btn.label}</span>
                {btn.isLive && (
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: profit }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Refresh Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '5px 8px',
              borderRadius: '5px',
              backgroundColor: bgCard,
              border: `1px solid ${border}`,
              color: textSecondary,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Refresh news"
          >
            <RefreshCw style={{ width: '13px', height: '13px' }} />
          </button>
        </div>
      </header>

      {/* ── 2. BREAKING MARKET MOVERS TICKER STRIP ── */}
      <MarketMoversBar />

      {/* ── 3. MAIN FULL-HEIGHT WORKSPACE ── */}
      <main
        className="flex-1 flex flex-col h-full w-full overflow-hidden relative"
        style={{
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          height: '100%',
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: bgPrimary
        }}
      >
        {/* 🌐 1. Dedicated Forex Factory News Stream */}
        {activeView === 'FOREX_NEWS' && <LiveNewsFeed key="FOREX_NEWS" initialTab="FOREX" />}

        {/* 🪙 2. Dedicated CoinDesk Crypto News Stream */}
        {activeView === 'CRYPTO_NEWS' && <LiveNewsFeed key="CRYPTO_NEWS" initialTab="CRYPTO" />}

        {/* 📰 3. Combined All News Stream */}
        {activeView === 'ALL_NEWS' && <LiveNewsFeed key="ALL_NEWS" initialTab="ALL" />}

        {/* 📅 4. Forex Factory Economic Calendar */}
        {activeView === 'CALENDAR' && <MacroCalendar />}

        {/* 📊 5. Institutional Flows (ETF, OI, Funding, Liquidations) */}
        {activeView === 'FLOWS' && <InstitutionalFlowPanel />}

        {/* 🔮 6. On-Chain & Derivatives Intelligence */}
        {activeView === 'CRYPTO_INTEL' && <CryptoIntelPanel />}

        {/* 🏦 7. Central Banks Tracker */}
        {activeView === 'FOREX_MACRO' && <ForexMacroPanel />}

        {/* 🤖 8. Why Is Market Moving? Analysis */}
        {activeView === 'WHY_MOVING' && <WhyIsMarketMoving />}
      </main>
    </div>
  );
};

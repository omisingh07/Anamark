import React, { useEffect, useState } from 'react';
import type { InstitutionalFlow } from '../../types/news';
import { newsProvider } from '../../services/newsProviders';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { useTrading } from '../../context/TradingContext';

const TrendIcon: React.FC<{ trend: string }> = ({ trend }) => {
  if (trend === 'UP') return <TrendingUp style={{ width: '13px', height: '13px', color: '#34D399' }} />;
  if (trend === 'DOWN') return <TrendingDown style={{ width: '13px', height: '13px', color: '#F87171' }} />;
  return <Minus style={{ width: '13px', height: '13px', color: '#8B95A5' }} />;
};

export const InstitutionalFlowPanel: React.FC = () => {
  const { theme } = useTrading();
  const isLight = theme === 'light';

  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#080A0F',
    bgSecondary: isLight ? '#EEF2F6' : '#0D1015',
    bgCard: isLight ? '#FFFFFF' : '#11141A',
    border: isLight ? '#E3E8EF' : '#202631',
    textPrimary: isLight ? '#0F172A' : '#F1F5F9',
    textSecondary: isLight ? '#475569' : '#8B95A5',
    textMuted: isLight ? '#94A3B8' : '#667085',
    badgeCard: isLight ? '#F1F5F9' : '#11141A',
    badgeBorder: isLight ? '#E3E8EF' : '#202631',
    badgeText: isLight ? '#475569' : '#8B95A5',
  };

  const [flows, setFlows] = useState<InstitutionalFlow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsProvider.getInstitutionalFlows().then(data => {
      setFlows(data);
      setLoading(false);
    });
  }, []);

  return (
    <div
      className="flex-1 flex flex-col h-full w-full overflow-hidden"
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        height: '100%',
        width: '100%',
        backgroundColor: T.bgPrimary,
        color: T.textPrimary,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '12px 16px',
          backgroundColor: T.bgSecondary,
          borderBottom: `1px solid ${T.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity style={{ width: '15px', height: '15px', color: '#3B82F6' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Institutional Liquidity &amp; Order Flows
          </span>
          <span style={{ fontSize: '9px', fontWeight: 600, color: T.badgeText, backgroundColor: T.badgeCard, border: `1px solid ${T.badgeBorder}`, padding: '1px 5px', borderRadius: '3px' }}>
            CROSS-ASSET
          </span>
        </div>
        <p style={{ fontSize: '11px', color: T.textSecondary, margin: 0 }}>
          Spot ETF creations, exchange balance reserves, open interest, and whale positioning.
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: T.textMuted, fontSize: '11px' }}>
            Loading institutional flow metrics...
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '10px' }}>
            {flows.map(flow => (
              <FlowCard key={flow.id} flow={flow} isLight={isLight} T={T} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface ThemeTokens {
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  badgeCard: string;
  badgeBorder: string;
  badgeText: string;
}

const FlowCard: React.FC<{ flow: InstitutionalFlow; isLight: boolean; T: ThemeTokens }> = ({ flow, isLight, T }) => {
  const [expanded, setExpanded] = useState(false);

  const isBull = flow.sentiment === 'BULLISH';
  const isBear = flow.sentiment === 'BEARISH';
  const isMixed = flow.sentiment === 'MIXED';

  const badgeBg = isLight
    ? (isBull ? 'rgba(16, 185, 129, 0.08)' : isBear ? 'rgba(239, 68, 68, 0.08)' : isMixed ? 'rgba(245, 158, 11, 0.08)' : T.badgeCard)
    : (isBull ? '#0F2A22' : isBear ? '#2A1518' : isMixed ? '#2A2210' : '#151922');
  const badgeBorder = isLight
    ? (isBull ? 'rgba(16, 185, 129, 0.3)' : isBear ? 'rgba(239, 68, 68, 0.3)' : isMixed ? 'rgba(245, 158, 11, 0.3)' : T.border)
    : (isBull ? '#183D31' : isBear ? '#4C1D24' : isMixed ? '#78350F' : '#202631');
  const badgeText = isBull ? '#34D399' : isBear ? '#F87171' : isMixed ? '#F59E0B' : T.badgeText;

  return (
    <div
      style={{
        background: isLight
          ? 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)'
          : 'linear-gradient(135deg, #11141A 0%, #0D1015 100%)',
        border: `1px solid ${T.border}`,
        borderRadius: '6px',
        padding: '12px 14px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        transition: 'border-color 0.12s',
        boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
      }}
      onClick={() => setExpanded(!expanded)}
      onMouseEnter={e => (e.currentTarget.style.borderColor = '#3B82F6')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
    >
      {/* Metric Label */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '10px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {flow.metric}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <TrendIcon trend={flow.trend} />
          <span style={{ fontSize: '9.5px', color: T.textMuted, fontFamily: 'monospace' }}>{flow.period}</span>
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'monospace', color: isBull ? '#34D399' : isBear ? '#F87171' : T.textPrimary }}>
        {flow.value}
      </div>

      {/* Change */}
      <p style={{ fontSize: '10.5px', color: T.textSecondary, margin: 0 }}>{flow.change}</p>

      {/* Sentiment Badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2px' }}>
        <span
          style={{
            padding: '2px 6px',
            borderRadius: '3px',
            fontSize: '9px',
            fontWeight: 600,
            backgroundColor: badgeBg,
            border: `1px solid ${badgeBorder}`,
            color: badgeText
          }}
        >
          {flow.sentiment}
        </span>
        <span style={{ fontSize: '10px', color: '#3B82F6' }}>
          {expanded ? '▲ Less' : '▼ Details'}
        </span>
      </div>

      {/* Expanded Interpretation */}
      {expanded && (
        <p style={{ marginTop: '6px', fontSize: '11px', color: T.textSecondary, lineHeight: '1.45', borderTop: `1px solid ${T.border}`, paddingTop: '6px', margin: 0 }}>
          {flow.interpretation}
        </p>
      )}
    </div>
  );
};

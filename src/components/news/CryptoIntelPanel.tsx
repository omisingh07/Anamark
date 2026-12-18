import React, { useEffect, useState } from 'react';
import type { CryptoIntelEvent } from '../../types/news';
import { newsProvider, getImpactDot, getSentimentColor, getSentimentIcon, formatTimeAgo } from '../../services/newsProviders';
import { Shield, Zap, Database, ArrowLeftRight, Building2, BarChart3 } from 'lucide-react';
import { useTrading } from '../../context/TradingContext';

const typeIcon = (type: string) => {
  switch (type) {
    case 'REGULATION': return <Shield style={{ width: '12px', height: '12px' }} />;
    case 'ETF': return <Building2 style={{ width: '12px', height: '12px' }} />;
    case 'EXCHANGE': return <ArrowLeftRight style={{ width: '12px', height: '12px' }} />;
    case 'ON_CHAIN': return <Database style={{ width: '12px', height: '12px' }} />;
    case 'INSTITUTIONAL': return <Zap style={{ width: '12px', height: '12px' }} />;
    case 'DERIVATIVES': return <BarChart3 style={{ width: '12px', height: '12px' }} />;
    default: return <Zap style={{ width: '12px', height: '12px' }} />;
  }
};

export const CryptoIntelPanel: React.FC = () => {
  const { theme } = useTrading();
  const isLight = theme === 'light';

  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#080A0F',
    bgSecondary: isLight ? '#EEF2F6' : '#0D1015',
    bgCard: isLight ? '#FFFFFF' : '#11141A',
    bgChip: isLight ? '#F1F5F9' : '#080A0F',
    bgChipActive: isLight ? '#FFFFFF' : '#11141A',
    border: isLight ? '#E3E8EF' : '#202631',
    textPrimary: isLight ? '#0F172A' : '#F1F5F9',
    textSecondary: isLight ? '#475569' : '#8B95A5',
    textMuted: isLight ? '#94A3B8' : '#667085',
  };

  const [events, setEvents] = useState<CryptoIntelEvent[]>([]);
  const [activeType, setActiveType] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsProvider.getCryptoIntelEvents().then(data => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  const types = ['ALL', 'REGULATION', 'ETF', 'EXCHANGE', 'ON_CHAIN', 'INSTITUTIONAL', 'DERIVATIVES'];
  const filtered = activeType === 'ALL' ? events : events.filter(e => e.type === activeType);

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
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Database style={{ width: '15px', height: '15px', color: '#3B82F6' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            On-Chain, Derivatives &amp; Regulatory Intelligence
          </span>
          <span style={{ fontSize: '9px', fontWeight: 600, color: T.textSecondary, backgroundColor: T.bgCard, border: `1px solid ${T.border}`, padding: '1px 5px', borderRadius: '3px' }}>
            CRYPTO INTEL
          </span>
        </div>

        {/* Type Filter Chips */}
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
          {types.map(type => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              style={{
                padding: '3px 8px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 600,
                cursor: 'pointer',
                border: activeType === type ? '1px solid #3B82F6' : `1px solid ${T.border}`,
                backgroundColor: activeType === type ? T.bgChipActive : T.bgChip,
                color: activeType === type ? T.textPrimary : T.textSecondary,
                transition: 'all 0.12s'
              }}
            >
              {type.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Event List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: T.textMuted, fontSize: '11px' }}>
            Loading crypto intelligence stream...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px', color: T.textMuted, fontSize: '11px' }}>
            No events for this category.
          </div>
        ) : (
          filtered.map(event => (
            <CryptoIntelCard key={event.id} event={event} isLight={isLight} T={T} />
          ))
        )}
      </div>
    </div>
  );
};

interface ThemeTokens {
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  bgChip: string;
  bgChipActive: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
}

const CryptoIntelCard: React.FC<{ event: CryptoIntelEvent; isLight: boolean; T: ThemeTokens }> = ({ event, isLight, T }) => {
  const dotColor = getImpactDot(event.impactLevel);

  return (
    <div
      style={{
        background: isLight
          ? 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)'
          : 'linear-gradient(135deg, #11141A 0%, #0D1015 100%)',
        border: `1px solid ${T.border}`,
        borderRadius: '6px',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              padding: '2px 6px',
              borderRadius: '3px',
              fontSize: '9.5px',
              fontWeight: 600,
              backgroundColor: T.bgCard,
              border: `1px solid ${T.border}`,
              color: '#3B82F6',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {typeIcon(event.type)}
            <span>{event.type.replace('_', ' ')}</span>
          </span>
          <span style={{ fontSize: '10px', color: T.textMuted, fontFamily: 'monospace' }}>
            {formatTimeAgo(event.publishedAt)}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span className={`w-2 h-2 rounded-full ${dotColor}`} />
          <span style={{ fontSize: '9.5px', color: T.textSecondary, textTransform: 'uppercase' }}>{event.impactLevel}</span>
        </div>
      </div>

      {/* Title */}
      <h4 style={{ fontSize: '12.5px', fontWeight: 600, color: T.textPrimary, margin: '2px 0 0 0', lineHeight: '1.35' }}>
        {event.headline}
      </h4>

      {/* Description */}
      <p style={{ fontSize: '11px', color: T.textSecondary, lineHeight: '1.45', margin: 0 }}>
        {event.details}
      </p>

      {/* Footer Tags */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${T.border}`, paddingTop: '6px', marginTop: '2px' }}>
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
          {event.affectedAssets.map((asset, i) => (
            <span
              key={i}
              className={`text-[9.5px] font-mono font-bold flex items-center gap-0.5 ${getSentimentColor(event.sentiment)}`}
            >
              <span>{asset}</span>
              <span>{getSentimentIcon(event.sentiment)}</span>
            </span>
          ))}
        </div>

        <span style={{ fontSize: '10px', color: T.textMuted }}>
          Source: {event.source}
        </span>
      </div>
    </div>
  );
};

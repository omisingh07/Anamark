import React, { useState } from 'react';
import type { WhyMovingAnalysis } from '../../types/news';
import { newsProvider, getSentimentColor, getImpactColor } from '../../services/newsProviders';
import { Sparkles, ChevronRight, AlertTriangle } from 'lucide-react';
import { useTrading } from '../../context/TradingContext';

const QUICK_QUERIES = [
  { label: 'Why is BTC moving?', asset: 'BTC', emoji: '₿' },
  { label: 'Why is EUR/USD falling?', asset: 'EUR/USD', emoji: '€' },
  { label: 'Why did Gold spike?', asset: 'Gold', emoji: '🥇' }
];

export const WhyIsMarketMoving: React.FC = () => {
  const { theme } = useTrading();
  const isLight = theme === 'light';

  const T = {
    bgPrimary: isLight ? '#F6F8FA' : '#080A0F',
    bgSecondary: isLight ? '#EEF2F6' : '#0D1015',
    bgCard: isLight ? '#FFFFFF' : '#11141A',
    bgInput: isLight ? '#FFFFFF' : '#0D1015',
    border: isLight ? '#E3E8EF' : '#202631',
    borderSubtle: isLight ? '#EEF2F6' : '#171C25',
    textPrimary: isLight ? '#0F172A' : '#F1F5F9',
    textSecondary: isLight ? '#475569' : '#8B95A5',
    textMuted: isLight ? '#94A3B8' : '#667085',
    badgeCard: isLight ? '#F1F5F9' : '#11141A',
    badgeBorder: isLight ? '#E3E8EF' : '#202631',
    badgeText: isLight ? '#475569' : '#8B95A5',
    btnActive: isLight ? '#FFFFFF' : '#11141A',
    btnInactive: isLight ? '#EEF2F6' : '#0D1015',
  };

  const [analysis, setAnalysis] = useState<WhyMovingAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeQuery, setActiveQuery] = useState<string | null>(null);
  const [customQuery, setCustomQuery] = useState('');

  const handleQuery = async (asset: string, label: string) => {
    setLoading(true);
    setActiveQuery(label);
    setAnalysis(null);
    try {
      const result = await newsProvider.getWhyMovingAnalysis(asset);
      setAnalysis(result);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    const q = customQuery.toLowerCase();
    const asset = q.includes('btc') || q.includes('bitcoin') ? 'BTC'
                : q.includes('eur') ? 'EUR/USD'
                : q.includes('gold') || q.includes('xau') ? 'Gold'
                : 'BTC';
    handleQuery(asset, customQuery);
    setCustomQuery('');
  };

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
          <Sparkles style={{ width: '15px', height: '15px', color: '#3B82F6' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Market Drivers &amp; Catalyst Analysis
          </span>
          <span style={{ fontSize: '9px', fontWeight: 600, color: T.badgeText, backgroundColor: T.badgeCard, border: `1px solid ${T.badgeBorder}`, padding: '1px 5px', borderRadius: '3px' }}>
            INTELLIGENCE
          </span>
        </div>
        <p style={{ fontSize: '11px', color: T.textSecondary, margin: 0 }}>
          Multi-factor synthesis of breaking news, macro data, open interest, and order flow.
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Quick Queries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Quick Catalyst Breakdown
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {QUICK_QUERIES.map(q => (
              <button
                key={q.asset}
                onClick={() => handleQuery(q.asset, q.label)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: activeQuery === q.label ? '1px solid #3B82F6' : `1px solid ${T.border}`,
                  backgroundColor: activeQuery === q.label ? T.btnActive : T.btnInactive,
                  color: T.textSecondary,
                  fontSize: '11.5px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.12s',
                  boxShadow: isLight && activeQuery === q.label ? '0 1px 3px rgba(15,23,42,0.08)' : 'none'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{q.emoji}</span>
                  <span style={{ color: T.textPrimary }}>{q.label}</span>
                </span>
                <ChevronRight style={{ width: '13px', height: '13px', color: T.textMuted }} />
              </button>
            ))}
          </div>
        </div>

        {/* Custom Query Input */}
        <form onSubmit={handleCustomSubmit} style={{ display: 'flex', gap: '6px' }}>
          <input
            type="text"
            value={customQuery}
            onChange={e => setCustomQuery(e.target.value)}
            placeholder="Search catalyst for any asset... e.g. Why is USD strong?"
            style={{
              flex: 1,
              padding: '6px 10px',
              borderRadius: '6px',
              backgroundColor: T.bgInput,
              border: `1px solid ${T.border}`,
              color: T.textPrimary,
              fontSize: '11px',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            disabled={!customQuery.trim() || loading}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              backgroundColor: '#1D4ED8',
              border: '1px solid #2563EB',
              color: '#FFFFFF',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              opacity: !customQuery.trim() || loading ? 0.5 : 1
            }}
          >
            Analyze
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div style={{ padding: '24px', textAlign: 'center', color: T.textMuted, fontSize: '11px' }}>
            Synthesizing macroeconomic catalysts and order flow data...
          </div>
        )}

        {/* Analysis Result */}
        {analysis && !loading && (
          <AnalysisResult analysis={analysis} isLight={isLight} T={T} />
        )}
      </div>
    </div>
  );
};

interface ThemeTokens {
  bgPrimary: string;
  bgSecondary: string;
  bgCard: string;
  bgInput: string;
  border: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  badgeCard: string;
  badgeBorder: string;
  badgeText: string;
  btnActive: string;
  btnInactive: string;
}

const AnalysisResult: React.FC<{ analysis: WhyMovingAnalysis; isLight: boolean; T: ThemeTokens }> = ({ analysis, isLight, T }) => {
  const isUp = analysis.direction === 'UP';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Asset Header */}
      <div
        style={{
          background: isLight
            ? 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)'
            : 'linear-gradient(135deg, #11141A 0%, #0D1015 100%)',
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '12px 14px',
          boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '14px', fontWeight: 700, color: T.textPrimary, fontFamily: 'monospace' }}>{analysis.asset}</span>
          <span
            style={{
              padding: '1px 6px',
              borderRadius: '3px',
              fontSize: '10px',
              fontWeight: 600,
              fontFamily: 'monospace',
              backgroundColor: isLight
                ? (isUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)')
                : (isUp ? '#0F2A22' : '#2A1518'),
              border: `1px solid ${isLight
                ? (isUp ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)')
                : (isUp ? '#183D31' : '#4C1D24')}`,
              color: isUp ? '#34D399' : '#F87171'
            }}
          >
            {isUp ? '▲' : '▼'} {Math.abs(analysis.priceChange).toFixed(2)}%
          </span>
        </div>
        <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'monospace', color: T.textPrimary }}>
          ${analysis.price.toLocaleString()}
        </div>
      </div>

      {/* Key Factors */}
      <div
        style={{
          backgroundColor: T.bgCard,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
        }}
      >
        <div style={{ padding: '8px 12px', borderBottom: `1px solid ${T.border}`, backgroundColor: T.bgSecondary }}>
          <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Identified Catalysts
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {analysis.factors.map(factor => (
            <div
              key={factor.rank}
              style={{
                padding: '10px 12px',
                borderBottom: `1px solid ${T.borderSubtle}`,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px'
              }}
            >
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: T.bgSecondary,
                  border: `1px solid ${T.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '9px',
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  color: T.textSecondary,
                  flexShrink: 0,
                  marginTop: '1px'
                }}
              >
                {factor.rank}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary }}>{factor.title}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[8px] font-extrabold border ${getImpactColor(factor.impact)}`}>
                    {factor.impact}
                  </span>
                  <span style={{ fontSize: '9.5px', color: T.textMuted }}>{factor.category}</span>
                </div>
                <p style={{ fontSize: '11px', color: T.textSecondary, lineHeight: '1.45', margin: 0 }}>{factor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Confirmation */}
      <div
        style={{
          backgroundColor: T.bgCard,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
        }}
      >
        <div style={{ padding: '8px 12px', borderBottom: `1px solid ${T.border}`, backgroundColor: T.bgSecondary }}>
          <span style={{ fontSize: '10.5px', fontWeight: 600, color: T.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Cross-Asset Confirmation
          </span>
        </div>
        <div style={{ padding: '10px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '6px' }}>
          {analysis.marketConfirmation.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: T.bgSecondary,
                border: `1px solid ${T.border}`,
                borderRadius: '4px',
                padding: '6px 10px'
              }}
            >
              <span style={{ fontSize: '10.5px', color: T.textSecondary }}>{m.metric}</span>
              <span className={`text-[10px] font-extrabold font-mono ${getSentimentColor(m.sentiment)}`}>
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Institutional Synthesis View */}
      <div
        style={{
          backgroundColor: T.bgCard,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '12px 14px',
          boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Terminal Synthesis
          </span>
          <span
            style={{
              padding: '1px 6px',
              borderRadius: '3px',
              fontSize: '9px',
              fontWeight: 600,
              backgroundColor: isLight ? 'rgba(16, 185, 129, 0.08)' : '#0F2A22',
              border: `1px solid ${isLight ? 'rgba(16, 185, 129, 0.3)' : '#183D31'}`,
              color: '#34D399'
            }}
          >
            Confidence: {analysis.confidence}
          </span>
        </div>
        <p style={{ fontSize: '11.5px', color: T.textSecondary, lineHeight: '1.45', margin: 0 }}>
          {analysis.anamarkView}
        </p>
      </div>

      {/* Disclaimer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '8px',
          backgroundColor: T.bgSecondary,
          border: `1px solid ${T.border}`,
          borderRadius: '6px',
          padding: '8px 12px'
        }}
      >
        <AlertTriangle style={{ width: '13px', height: '13px', color: T.textMuted, flexShrink: 0, marginTop: '2px' }} />
        <p style={{ fontSize: '10px', color: T.textMuted, lineHeight: '1.4', margin: 0 }}>
          {analysis.disclaimer}
        </p>
      </div>
    </div>
  );
};

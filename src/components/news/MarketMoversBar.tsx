import React, { useState, useEffect } from 'react';
import type { NewsArticle } from '../../types/news';
import { newsProvider, getImpactDot, getSentimentColor, getSentimentIcon } from '../../services/newsProviders';
import { useTrading } from '../../context/TradingContext';
import { Flame, ArrowUpRight } from 'lucide-react';

interface MarketMoverProps {
  onSelectArticle?: (article: NewsArticle) => void;
}

export const MarketMoversBar: React.FC<MarketMoverProps> = ({ onSelectArticle }) => {
  const { theme } = useTrading();
  const isLight = theme === 'light';
  const [movers, setMovers] = useState<NewsArticle[]>([]);

  const bgSecondary = isLight ? '#EEF2F6' : '#0D1015';
  const bgCard = isLight ? '#FFFFFF' : '#11141A';
  const border = isLight ? '#E3E8EF' : '#202631';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textMuted = isLight ? '#94A3B8' : '#667085';

  useEffect(() => {
    newsProvider.getNews(undefined, 20).then(articles => {
      setMovers(articles.filter(a => a.impactLevel === 'CRITICAL' || a.impactLevel === 'HIGH').slice(0, 6));
    });
  }, []);

  if (movers.length === 0) return null;

  return (
    <div
      style={{
        height: '34px',
        backgroundColor: bgSecondary,
        borderBottom: `1px solid ${border}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        overflow: 'hidden',
        userSelect: 'none',
        flexShrink: 0,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Label Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingRight: '10px', borderRight: `1px solid ${border}`, flexShrink: 0 }}>
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 6px',
            borderRadius: '4px',
            backgroundColor: isLight ? 'rgba(239, 91, 103, 0.10)' : '#2A1518',
            border: `1px solid ${isLight ? 'rgba(239, 91, 103, 0.3)' : '#4C1D24'}`,
            color: '#EF5B67',
            fontSize: '9.5px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase'
          }}
        >
          <Flame style={{ width: '11px', height: '11px', color: '#EF5B67' }} />
          <span>MARKET MOVERS</span>
        </span>
      </div>

      {/* Horizontal Ticker Strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          padding: '0 10px',
          flex: 1
        }}
      >
        {movers.map(article => {
          const dotColor = getImpactDot(article.impactLevel);
          const topAsset = article.affectedAssets[0];

          return (
            <button
              key={article.id}
              onClick={() => onSelectArticle?.(article)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 8px',
                borderRadius: '4px',
                backgroundColor: bgCard,
                border: `1px solid ${border}`,
                color: textPrimary,
                fontSize: '11px',
                cursor: 'pointer',
                flexShrink: 0,
                textAlign: 'left'
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = isLight ? '#F1F5F9' : '#151922')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = bgCard)}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
              <span style={{ fontWeight: 500, color: textPrimary, maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {article.headline}
              </span>

              {topAsset && (
                <span className={`text-[10px] font-mono font-bold shrink-0 flex items-center gap-0.5 ${getSentimentColor(topAsset.sentiment)}`}>
                  <span>{topAsset.asset}</span>
                  <span>{getSentimentIcon(topAsset.sentiment)}</span>
                </span>
              )}

              <ArrowUpRight style={{ width: '11px', height: '11px', color: textMuted, flexShrink: 0 }} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

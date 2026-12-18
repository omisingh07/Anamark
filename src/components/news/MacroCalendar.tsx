import React, { useEffect, useState } from 'react';
import type { MacroEvent } from '../../types/news';
import { getImpactDot } from '../../services/newsProviders';
import {
  fetchForexFactoryCalendar,
  filterByImpact,
  filterByCurrency
} from '../../services/forexFactoryService';
import { useTrading } from '../../context/TradingContext';
import { Calendar, RefreshCw, Wifi } from 'lucide-react';

const IMPACT_FILTERS = ['ALL', 'HIGH', 'MEDIUM', 'LOW'];
const CURRENCY_FILTERS = ['ALL', 'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'NZD'];

const SurpriseChip: React.FC<{ surprise?: 'BEAT' | 'MISS' | 'IN_LINE'; isLight?: boolean }> = ({ surprise, isLight }) => {
  if (!surprise) return null;
  const map = {
    BEAT: { bg: isLight ? 'rgba(0, 200, 150, 0.08)' : '#0F2A22', border: isLight ? 'rgba(0, 200, 150, 0.3)' : '#183D31', text: '#18B981', label: '▲ Beat' },
    MISS: { bg: isLight ? 'rgba(239, 91, 103, 0.08)' : '#2A1518', border: isLight ? 'rgba(239, 91, 103, 0.3)' : '#4C1D24', text: '#EF5B67', label: '▼ Miss' },
    IN_LINE: { bg: isLight ? '#F1F5F9' : '#151922', border: isLight ? '#E3E8EF' : '#202631', text: isLight ? '#475569' : '#8B95A5', label: '= In-line' }
  };
  const cfg = map[surprise];
  return (
    <span
      style={{
        padding: '1px 5px',
        borderRadius: '3px',
        fontSize: '9px',
        fontWeight: 600,
        backgroundColor: cfg.bg,
        border: `1px solid ${cfg.border}`,
        color: cfg.text,
        fontFamily: 'monospace'
      }}
    >
      {cfg.label}
    </span>
  );
};

export const MacroCalendar: React.FC = () => {
  const { theme } = useTrading();
  const isLight = theme === 'light';

  const bgPrimary = isLight ? '#F6F8FA' : '#080A0F';
  const bgSecondary = isLight ? '#EEF2F6' : '#0D1015';
  const bgCard = isLight ? '#FFFFFF' : '#11141A';
  const border = isLight ? '#E3E8EF' : '#202631';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#667085';
  const accentBlue = '#3B82F6';

  const [events, setEvents] = useState<MacroEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [impactFilter, setImpactFilter] = useState('ALL');
  const [currencyFilter, setCurrencyFilter] = useState('ALL');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchForexFactoryCalendar(true);
      setEvents(data);
      setIsLive(data.some(e => !e.isDemo));
      setLastUpdated(new Date());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filtered = events
    .filter(e => filterByImpact([e], impactFilter).length > 0)
    .filter(e => filterByCurrency([e], currencyFilter).length > 0);

  const upcoming = filtered.filter(e => e.isUpcoming);
  const completed = filtered.filter(e => !e.isUpcoming);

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
        color: textPrimary,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          padding: '12px 16px',
          backgroundColor: bgSecondary,
          borderBottom: `1px solid ${border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar style={{ width: '15px', height: '15px', color: accentBlue }} />
            <span style={{ fontSize: '12px', fontWeight: 600, color: textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Forex Factory Economic Calendar
            </span>
            {isLive && (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '1px 5px',
                  borderRadius: '3px',
                  fontSize: '9px',
                  fontWeight: 600,
                  backgroundColor: '#0F2A22',
                  border: '1px solid #183D31',
                  color: '#34D399'
                }}
              >
                <Wifi style={{ width: '10px', height: '10px' }} />
                <span>LIVE FEED</span>
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {lastUpdated && (
              <span style={{ fontSize: '10px', color: '#667085', fontFamily: 'monospace' }}>
                Updated {lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
            <button
              onClick={loadData}
              disabled={loading}
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor: bgCard,
                border: `1px solid ${border}`,
                color: textSecondary,
                cursor: 'pointer'
              }}
              title="Refresh calendar data"
            >
              <RefreshCw style={{ width: '12px', height: '12px' }} />
            </button>
          </div>
        </div>

        {/* Impact & Currency Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '3px' }}>
            {IMPACT_FILTERS.map(level => (
              <button
                key={level}
                onClick={() => setImpactFilter(level)}
                style={{
                  padding: '3px 8px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: impactFilter === level ? `1px solid ${accentBlue}` : `1px solid ${border}`,
                  backgroundColor: impactFilter === level ? (isLight ? '#FFFFFF' : bgCard) : (isLight ? '#F1F5F9' : bgPrimary),
                  color: impactFilter === level ? textPrimary : textSecondary,
                  boxShadow: impactFilter === level && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
                }}
              >
                {level}
              </button>
            ))}
          </div>

          <div style={{ width: '1px', height: '16px', backgroundColor: border }} />

          <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap' }}>
            {CURRENCY_FILTERS.map(cur => (
              <button
                key={cur}
                onClick={() => setCurrencyFilter(cur)}
                style={{
                  padding: '2px 6px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  fontWeight: 600,
                  fontFamily: 'monospace',
                  cursor: 'pointer',
                  border: currencyFilter === cur ? `1px solid ${accentBlue}` : `1px solid ${border}`,
                  backgroundColor: currencyFilter === cur ? (isLight ? '#FFFFFF' : bgCard) : (isLight ? '#F1F5F9' : bgPrimary),
                  color: currencyFilter === cur ? textPrimary : textSecondary,
                  boxShadow: currencyFilter === cur && isLight ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none'
                }}
              >
                {cur}
              </button>
            ))}
          </div>

          <div style={{ marginLeft: 'auto', fontSize: '10px', color: textMuted, fontFamily: 'monospace' }}>
            <span>{upcoming.length} upcoming · {completed.length} released</span>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ margin: '8px 16px', padding: '6px 10px', backgroundColor: '#2A1518', border: '1px solid #4C1D24', borderRadius: '4px', fontSize: '10px', color: '#F87171' }}>
          Network issue reaching live feed. Displaying cached intelligence.
        </div>
      )}

      {/* Events List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#667085', fontSize: '11px' }}>
            Loading calendar releases...
          </div>
        ) : (
          <>
            {upcoming.length > 0 && (
              <div>
                <div style={{ padding: '6px 16px', backgroundColor: bgSecondary, borderBottom: `1px solid ${border}`, borderTop: `1px solid ${border}` }}>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: '#D9A441', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Upcoming Releases ({upcoming.length})
                  </span>
                </div>
                {upcoming.map(event => (
                  <MacroEventRow key={event.id} event={event} isLight={isLight} />
                ))}
              </div>
            )}

            {completed.length > 0 && (
              <div>
                <div style={{ padding: '6px 16px', backgroundColor: bgSecondary, borderBottom: `1px solid ${border}`, borderTop: `1px solid ${border}` }}>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Released Today ({completed.length})
                  </span>
                </div>
                {completed.map(event => (
                  <MacroEventRow key={event.id} event={event} isLight={isLight} />
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <div style={{ padding: '40px', textAlign: 'center', color: '#667085', fontSize: '11px' }}>
                No economic events match the active currency or impact filters.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const MacroEventRow: React.FC<{ event: MacroEvent; isLight?: boolean }> = ({ event, isLight }) => {
  const [expanded, setExpanded] = useState(false);
  const dotColor = getImpactDot(event.impactLevel);

  const bgRow = event.isUpcoming
    ? (isLight ? '#FFFFFF' : '#0D1015')
    : (isLight ? '#FAFBFC' : '#080A0F');
  const bgHover = isLight ? '#F1F5F9' : '#11141A';
  const border = isLight ? '#E3E8EF' : '#202631';
  const borderSubtle = isLight ? '#EEF2F6' : '#171C25';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#667085';

  return (
    <div
      style={{
        borderBottom: `1px solid ${borderSubtle}`,
        backgroundColor: bgRow,
        cursor: 'pointer',
        transition: 'background-color 0.1s'
      }}
      onClick={() => setExpanded(!expanded)}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = bgHover)}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = bgRow)}
    >
      <div style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Time */}
        <div style={{ width: '48px', flexShrink: 0 }}>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 600, color: textSecondary }}>
            {event.time}
          </span>
        </div>

        {/* Flag + Event Name */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '2px' }}>
            <span style={{ fontSize: '12px' }}>{event.countryFlag}</span>
            <span style={{ fontSize: '10px', color: textMuted, fontFamily: 'monospace' }}>{event.country}</span>
          </div>
          <span style={{ fontSize: '12px', fontWeight: event.isUpcoming ? 600 : 500, color: event.isUpcoming ? textPrimary : textSecondary, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {event.event}
          </span>
        </div>

        {/* Previous / Forecast / Actual */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <div style={{ textAlign: 'center', width: '36px' }}>
            <span style={{ fontSize: '8px', color: textMuted, display: 'block' }}>PREV</span>
            <span style={{ fontSize: '10px', fontFamily: 'monospace', color: textSecondary }}>{event.previous}</span>
          </div>
          <div style={{ textAlign: 'center', width: '36px' }}>
            <span style={{ fontSize: '8px', color: textMuted, display: 'block' }}>FCST</span>
            <span style={{ fontSize: '10px', fontFamily: 'monospace', color: textSecondary }}>{event.forecast}</span>
          </div>
          <div style={{ textAlign: 'center', width: '44px' }}>
            <span style={{ fontSize: '8px', color: textMuted, display: 'block' }}>ACTUAL</span>
            <span
              style={{
                fontSize: '10px',
                fontFamily: 'monospace',
                fontWeight: 600,
                color:
                  event.actual === null
                    ? '#D9A441'
                    : event.surprise === 'BEAT'
                    ? '#18B981'
                    : event.surprise === 'MISS'
                    ? '#EF5B67'
                    : textPrimary
              }}
            >
              {event.actual ?? '—'}
            </span>
          </div>
        </div>

        {/* Impact + Surprise */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          {event.surprise && <SurpriseChip surprise={event.surprise} isLight={isLight} />}
          <span className={`w-2 h-2 rounded-full ${dotColor}`} />
        </div>
      </div>

      {expanded && (
        <div style={{ padding: '8px 16px 12px 16px', backgroundColor: isLight ? '#F8FAFC' : '#11141A', borderTop: `1px solid ${border}` }}>
          <div style={{ fontSize: '11px', color: textSecondary, lineHeight: '1.45' }}>
            {event.aiInterpretation || `Affected currencies and pairs: ${event.affectedCurrencies.join(', ')}`}
          </div>
          <div style={{ display: 'flex', gap: '4px', marginTop: '6px', flexWrap: 'wrap' }}>
            {event.affectedCurrencies.map((c, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '9.5px',
                  fontFamily: 'monospace',
                  padding: '1px 5px',
                  borderRadius: '3px',
                  backgroundColor: isLight ? '#EEF2F6' : '#0D1015',
                  border: `1px solid ${border}`,
                  color: '#3B82F6'
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

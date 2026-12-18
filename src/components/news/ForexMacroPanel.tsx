import React, { useEffect, useState } from 'react';
import type { CentralBankProfile } from '../../types/news';
import { newsProvider } from '../../services/newsProviders';
import { Globe2, Calendar } from 'lucide-react';
import { useTrading } from '../../context/TradingContext';

export const ForexMacroPanel: React.FC = () => {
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

  const StanceStyles = {
    BULLISH: {
      bg: isLight ? 'rgba(16, 185, 129, 0.08)' : '#0F2A22',
      border: isLight ? 'rgba(16, 185, 129, 0.3)' : '#183D31',
      text: '#34D399'
    },
    BEARISH: {
      bg: isLight ? 'rgba(239, 68, 68, 0.08)' : '#2A1518',
      border: isLight ? 'rgba(239, 68, 68, 0.3)' : '#4C1D24',
      text: '#F87171'
    },
    NEUTRAL: {
      bg: T.badgeCard,
      border: T.badgeBorder,
      text: T.badgeText
    },
    MIXED: {
      bg: isLight ? 'rgba(245, 158, 11, 0.08)' : '#2A2210',
      border: isLight ? 'rgba(245, 158, 11, 0.3)' : '#78350F',
      text: '#F59E0B'
    }
  };

  const [banks, setBanks] = useState<CentralBankProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsProvider.getCentralBanks().then(data => {
      setBanks(data);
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
          <Globe2 style={{ width: '15px', height: '15px', color: '#3B82F6' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Central Bank Policy Tracker
          </span>
          <span style={{ fontSize: '9px', fontWeight: 600, color: T.badgeText, backgroundColor: T.badgeCard, border: `1px solid ${T.badgeBorder}`, padding: '1px 5px', borderRadius: '3px' }}>
            G10
          </span>
        </div>
        <p style={{ fontSize: '11px', color: T.textSecondary, margin: 0 }}>
          Official policy interest rates, policy bias stances, and next scheduled rate decisions.
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: T.textMuted, fontSize: '11px' }}>
            Loading central banks data...
          </div>
        ) : (
          banks.map(bank => <CentralBankCard key={bank.id} bank={bank} T={T} StanceStyles={StanceStyles} />)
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

interface StanceStyleMap {
  BULLISH: { bg: string; border: string; text: string };
  BEARISH: { bg: string; border: string; text: string };
  NEUTRAL: { bg: string; border: string; text: string };
  MIXED: { bg: string; border: string; text: string };
}

const CentralBankCard: React.FC<{ bank: CentralBankProfile; T: ThemeTokens; StanceStyles: StanceStyleMap }> = ({ bank, T, StanceStyles }) => {
  const stanceStyle = StanceStyles[bank.stance as keyof StanceStyleMap] || StanceStyles['NEUTRAL'];

  return (
    <div
      style={{
        backgroundColor: T.bgCard,
        border: `1px solid ${T.border}`,
        borderRadius: '6px',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        boxShadow: T.bgCard === '#FFFFFF' ? '0 1px 3px rgba(15,23,42,0.05)' : 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        {/* Left: Bank Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '22px' }}>{bank.flag}</span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: T.textPrimary }}>{bank.shortName}</span>
              <span style={{ fontSize: '10px', color: T.textMuted, fontFamily: 'monospace' }}>({bank.currency})</span>
            </div>
            <span style={{ fontSize: '11px', color: T.textSecondary }}>{bank.name}</span>
          </div>
        </div>

        {/* Right: Rate + Stance */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '15px', fontWeight: 700, fontFamily: 'monospace', color: T.textPrimary, marginBottom: '3px' }}>
            {bank.currentRate}
          </div>
          <span
            style={{
              padding: '2px 6px',
              borderRadius: '3px',
              fontSize: '9.5px',
              fontWeight: 600,
              backgroundColor: stanceStyle.bg,
              border: `1px solid ${stanceStyle.border}`,
              color: stanceStyle.text
            }}
          >
            {bank.stanceLabel}
          </span>
        </div>
      </div>

      {/* Bottom Info Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${T.border}`, paddingTop: '8px', flexWrap: 'wrap', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: T.textSecondary }}>
          <Calendar style={{ width: '12px', height: '12px', color: T.textMuted }} />
          <span>Next Decision: <strong style={{ color: T.textPrimary }}>{bank.nextMeeting}</strong></span>
        </div>
        <div style={{ fontSize: '10.5px', color: T.textSecondary }}>
          <span>{bank.lastDecision}</span>
        </div>
      </div>
    </div>
  );
};

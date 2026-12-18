import React from 'react';
import { useTrading, type PlatformView } from '../context/TradingContext';
import {
  Home,
  TrendingUp,
  Brain,
  Video,
  BarChart3,
  Flame,
  BookOpen,
  Globe2,
  PieChart,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Layers,
  Newspaper
} from 'lucide-react';

interface NavItem {
  id: PlatformView;
  labelKey: keyof typeof import('../i18n/translations').translations['en'];
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  badge?: string;
  badgeColor?: string;
}

const navItems: NavItem[] = [
  { id: 'HOME', labelKey: 'navHome', icon: Home },
  { id: 'CHART', labelKey: 'navChart', icon: TrendingUp },
  { id: 'ALPHA_ZOO', labelKey: 'navBacktesting', icon: Cpu, badge: '450+', badgeColor: 'bg-indigo-500/20 text-indigo-300' },
  { id: 'AGENT_SWARM', labelKey: 'navAiStrategy', icon: Layers, badge: 'SWARM', badgeColor: 'bg-blue-500/20 text-blue-300' },
  { id: 'SHADOW_ACCOUNT', labelKey: 'navTradeJournal', icon: Brain, badge: 'VIBE', badgeColor: 'bg-rose-500/20 text-rose-300' },
  { id: 'AI_STRATEGY', labelKey: 'navAiStrategy', icon: Brain, badge: 'AI', badgeColor: 'bg-cyan-500/20 text-cyan-300' },
  { id: 'YOUTUBE_IMPORT', labelKey: 'navYoutubeImport', icon: Video, badge: 'NEW', badgeColor: 'bg-rose-500/20 text-rose-300' },
  { id: 'BACKTEST', labelKey: 'navBacktesting', icon: BarChart3 },
  { id: 'PAPER_TRADING', labelKey: 'navPaperTrading', icon: Flame, badge: 'LIVE', badgeColor: 'bg-emerald-500/20 text-emerald-300' },
  { id: 'TRADE_JOURNAL', labelKey: 'navTradeJournal', icon: BookOpen },
  { id: 'MARKET_SESSIONS', labelKey: 'navMarketSessions', icon: Globe2 },
  { id: 'PORTFOLIO', labelKey: 'navPortfolio', icon: PieChart },
  { id: 'BROKER_GATEWAY', labelKey: 'navBrokers', icon: Cpu },
  { id: 'MARKET_INTEL', labelKey: 'navMarketIntel', icon: Newspaper, badge: 'LIVE', badgeColor: 'bg-emerald-500/20 text-emerald-300' }
];

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, t, theme } = useTrading();
  const isLight = theme === 'light';

  const bgSidebar = isLight ? '#FFFFFF' : '#0C111C';
  const border = isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.10)';
  const borderSubtle = isLight ? '#EEF2F6' : 'rgba(255, 255, 255, 0.06)';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#64748B';

  return (
    <aside
      className={`anamark-sidebar flex flex-col justify-between shrink-0 select-none transition-all duration-300 ease-in-out z-30 h-full ${
        sidebarOpen ? 'w-64' : 'w-14'
      }`}
      style={{
        backgroundColor: bgSidebar,
        borderRight: `1px solid ${border}`,
        color: textPrimary,
        height: '100%'
      }}
    >
      <div className="p-2 space-y-1">
        {/* Top Header & Toggle Expand/Collapse Button */}
        <div className="flex items-center justify-between px-2 py-1.5 mb-1" style={{ borderBottom: `1px solid ${borderSubtle}` }}>
          {sidebarOpen ? (
            <span className="text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5" style={{ color: textMuted }}>
              <Layers className="w-3.5 h-3.5" style={{ color: '#00C896' }} />
              <span>Main Modules</span>
            </span>
          ) : (
            <span className="mx-auto">
              <Layers className="w-3.5 h-3.5" style={{ color: '#00C896' }} />
            </span>
          )}

          <button
            onClick={() => setSidebarOpen(prev => !prev)}
            className="p-1 rounded-lg transition-colors hover:opacity-80"
            style={{ color: textMuted }}
            title={sidebarOpen ? 'Collapse to Icon Rail' : 'Expand Main Modules Sidebar'}
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4 mx-auto" />}
          </button>
        </div>

        {/* Module Nav Items */}
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            let label = (t[item.labelKey] as string) || item.id;
            if (item.id === 'ALPHA_ZOO') label = 'Alpha Factor Zoo';
            if (item.id === 'AGENT_SWARM') label = 'Agent Swarm Debate';
            if (item.id === 'SHADOW_ACCOUNT') label = 'Shadow Account';

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                }}
                title={label}
                style={
                  isActive
                    ? {
                        backgroundColor: isLight ? 'rgba(0, 200, 150, 0.10)' : 'rgba(0, 200, 150, 0.15)',
                        color: isLight ? '#0F172A' : '#00E5A0',
                        border: `1px solid ${isLight ? '#00C896' : 'rgba(0, 200, 150, 0.4)'}`,
                        fontWeight: 700
                      }
                    : {
                        color: textSecondary
                      }
                }
                className={`w-full flex items-center rounded-xl text-xs transition-all ${
                  sidebarOpen ? 'justify-between px-3 py-2' : 'justify-center p-2'
                } ${!isActive ? (isLight ? 'hover:bg-[#F1F5F9] hover:text-[#0F172A]' : 'hover:bg-white/5 hover:text-white') : ''}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: isActive ? '#00C896' : textMuted }}
                  />
                  {sidebarOpen && <span className="truncate text-xs font-semibold">{label}</span>}
                </div>

                {sidebarOpen && item.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded text-[8px] font-extrabold uppercase tracking-wide border ${
                      isLight
                        ? 'border-[#E3E8EF] bg-[#EEF2F6] text-[#475569]'
                        : `border-white/10 ${item.badgeColor}`
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Mini AI Pro Status Card */}
      {sidebarOpen ? (
        <div className="p-2.5">
          <div
            className="p-2.5 rounded-xl border text-xs space-y-1.5"
            style={{
              backgroundColor: isLight ? '#FAFBFC' : '#11141A',
              borderColor: border,
              boxShadow: isLight ? '0 1px 3px rgba(15, 23, 42, 0.05)' : 'none'
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: '#00C896' }}>
                ANAMARK Neural Core
              </span>
              <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: '#00C896' }}></span>
            </div>
            <p className="text-[10px] leading-tight" style={{ color: textSecondary }}>
              Vectorized Backtesting Ready
            </p>
            <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: isLight ? '#EEF2F6' : '#202631' }}>
              <div className="h-full w-[94%]" style={{ backgroundColor: '#00C896' }}></div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono" style={{ color: textMuted }}>
              <span>Lat: 4ms</span>
              <span>Acc: 98.4%</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-2 text-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-lg border transition-all mx-auto hover:opacity-80"
            style={{
              backgroundColor: isLight ? 'rgba(0, 200, 150, 0.08)' : 'rgba(0, 200, 150, 0.15)',
              borderColor: '#00C896',
              color: '#00C896'
            }}
            title="Expand Main Modules"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
};

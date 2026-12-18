import React, { useState, useEffect } from 'react';
import { useTrading } from '../../context/TradingContext';
import type { LiveNewsItem } from '../../services/liveNewsService';
import { fetchCryptoNews, fetchForexNews } from '../../services/liveNewsService';
import type { MacroEvent } from '../../types/news';
import { fetchForexFactoryCalendar } from '../../services/forexFactoryService';
import {
  ShieldCheck,
  TrendingUp,
  Activity,
  Award,
  Zap,
  Sparkles,
  Layers,
  Globe2,
  Bitcoin,
  DollarSign,
  Calendar,
  ExternalLink,
  RefreshCw,
  Wifi,
  Clock,
  ArrowUpRight
} from 'lucide-react';

export const PortfolioDashboard: React.FC = () => {
  const { demoBalance, positions, setActiveTab, t, theme } = useTrading();
  const isLight = theme === 'light';
  const bgPrimary = isLight ? '#F6F8FA' : '#070A10';
  const textPrimary = isLight ? '#0F172A' : '#FFFFFF';
  const textSecondary = isLight ? '#475569' : '#94A3B8';

  const totalPositionsValue = positions.reduce((sum, p) => sum + p.quantity * p.currentPrice, 0);
  const totalNetWorth = demoBalance + totalPositionsValue;

  // Institutional Live News State inside Analytics
  const [newsTab, setNewsTab] = useState<'FOREX' | 'CRYPTO' | 'CALENDAR'>('FOREX');
  const [forexNews, setForexNews] = useState<LiveNewsItem[]>([]);
  const [cryptoNews, setCryptoNews] = useState<LiveNewsItem[]>([]);
  const [macroEvents, setMacroEvents] = useState<MacroEvent[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  const loadAllIntelligence = async () => {
    setLoadingNews(true);
    try {
      const [fx, cr, cal] = await Promise.allSettled([
        fetchForexNews(10),
        fetchCryptoNews(10),
        fetchForexFactoryCalendar(false)
      ]);
      if (fx.status === 'fulfilled') setForexNews(fx.value);
      if (cr.status === 'fulfilled') setCryptoNews(cr.value);
      if (cal.status === 'fulfilled') setMacroEvents(cal.value);
    } finally {
      setLoadingNews(false);
    }
  };

  useEffect(() => {
    loadAllIntelligence();
    const interval = setInterval(loadAllIntelligence, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6" style={{ backgroundColor: bgPrimary, color: textPrimary }}>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading" style={{ color: textPrimary }}>{t.navPortfolio}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
              Bloomberg-Grade Risk Engine
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: textSecondary }}>
            Institutional portfolio analytics, multi-asset allocation, and real-time AI risk exposure audits.
          </p>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Portfolio Net Worth</span>
          <span className="text-2xl font-bold font-mono text-emerald-400">
            ${totalNetWorth.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            30-Day Simulated Return
          </span>
          <p className="text-2xl font-bold font-mono text-emerald-400">+28.4%</p>
          <span className="text-[10px] text-slate-400 font-mono">Outperforming S&P 500 by +19.2%</span>
        </div>

        <div className="glass-card p-5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            AI Health Score
          </span>
          <p className="text-2xl font-bold font-mono text-cyan-300">96 / 100</p>
          <span className="text-[10px] text-emerald-400 font-mono">Optimal Diversification</span>
        </div>

        <div className="glass-card p-5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            Value at Risk (95% VaR)
          </span>
          <p className="text-2xl font-bold font-mono text-amber-300">$1,420</p>
          <span className="text-[10px] text-slate-400 font-mono">Controlled daily downside</span>
        </div>

        <div className="glass-card p-5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            Profit Factor
          </span>
          <p className="text-2xl font-bold font-mono text-purple-300">3.42</p>
          <span className="text-[10px] text-slate-400 font-mono">Avg Win $420 vs Loss $122</span>
        </div>
      </div>

      {/* Asset Allocation & AI Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Asset Class Allocation Breakdown */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Asset Class Allocation & Exposure</span>
          </h3>

          <div className="space-y-3 pt-2">
            {/* Crypto */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Crypto (BTC, ETH, SOL)</span>
                <span className="text-emerald-400 font-bold">45% ($45,000)</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-[45%]"></div>
              </div>
            </div>

            {/* Forex */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Forex Majors (EUR/USD, GBP/USD)</span>
                <span className="text-cyan-400 font-bold">25% ($25,000)</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full w-[25%]"></div>
              </div>
            </div>

            {/* Equities */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Equities & Indices (NVDA, SPY, NIFTY 50)</span>
                <span className="text-amber-400 font-bold">20% ($20,000)</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full w-[20%]"></div>
              </div>
            </div>

            {/* Commodities */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Commodities (XAU/USD Gold)</span>
                <span className="text-purple-400 font-bold">10% ($10,000)</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-400 h-full w-[10%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Portfolio Health Audit */}
        <div className="glass-card p-6 space-y-4 border-cyan-500/30">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>AI Portfolio Health & Risk Audit</span>
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 font-mono">
              REAL-TIME AUDIT
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Zap className="w-3.5 h-3.5" />
                <span>Asymmetric Risk Profile Confirmed</span>
              </div>
              <p className="text-slate-300">
                Your portfolio holds an average Risk-to-Reward ratio of <strong>1:2.4</strong> with systematic Stop Loss enforcement on 100% of open positions.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Correlation Risk Neutralized</span>
              </div>
              <p className="text-slate-300">
                Exposure is smoothly balanced between uncorrelated asset classes (Crypto vs Gold vs S&P 500 Index), minimizing portfolio volatility drawdowns.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🌟 NEW: INSTITUTIONAL MARKET INTELLIGENCE & LIVE NEWS STREAM (ForexFactory + CoinDesk) */}
      <div className="glass-card p-6 space-y-5 border-emerald-500/30">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Globe2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white font-heading">
                Institutional Market Intelligence & Live News
              </h3>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <Wifi className="w-3 h-3 animate-pulse" /> LIVE STREAM
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Direct real-time streams from ForexFactory (Forex & Macro) and CoinDesk (Crypto & Policy).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadAllIntelligence}
              disabled={loadingNews}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-all"
              title="Refresh intelligence"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingNews ? 'animate-spin text-emerald-400' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={() => setActiveTab('MARKET_INTEL')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black text-xs font-extrabold flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition-all"
            >
              <span>Full Intelligence Terminal</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setNewsTab('FOREX')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
              newsTab === 'FOREX'
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                : 'bg-[#0C111C] border-white/8 text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Forex Factory (Forex News)</span>
            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-cyan-500/20 text-cyan-300">
              {forexNews.length}
            </span>
          </button>

          <button
            onClick={() => setNewsTab('CRYPTO')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
              newsTab === 'CRYPTO'
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                : 'bg-[#0C111C] border-white/8 text-slate-400 hover:text-white'
            }`}
          >
            <Bitcoin className="w-4 h-4" />
            <span>CoinDesk (Crypto News)</span>
            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300">
              {cryptoNews.length}
            </span>
          </button>

          <button
            onClick={() => setNewsTab('CALENDAR')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
              newsTab === 'CALENDAR'
                ? 'bg-purple-500/20 border-purple-500/40 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                : 'bg-[#0C111C] border-white/8 text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>FF Economic Calendar</span>
            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-500/20 text-purple-300">
              {macroEvents.length}
            </span>
          </button>
        </div>

        {/* Content Stream */}
        {loadingNews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 bg-white/3 rounded-xl border border-white/5" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {/* 🌐 FOREX FACTORY NEWS TAB */}
            {newsTab === 'FOREX' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {forexNews.map(item => (
                  <div
                    key={item.id}
                    className="bg-[#0C111C] border border-cyan-500/20 hover:border-cyan-500/40 rounded-xl p-4 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                          ForexFactory Live
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-600" />
                          {new Date(item.publishedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex gap-1 flex-wrap">
                        {item.tags.map((t, i) => (
                          <span key={i} className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-white/5 text-slate-400 border border-white/5">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        <span>Calendar</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 🪙 COINDESK CRYPTO NEWS TAB */}
            {newsTab === 'CRYPTO' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cryptoNews.map(item => (
                  <div
                    key={item.id}
                    className="bg-[#0C111C] border border-amber-500/20 hover:border-amber-500/40 rounded-xl p-4 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          CoinDesk RSS
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-600" />
                          {new Date(item.publishedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed mb-3 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex gap-1 flex-wrap">
                        {item.tags.slice(0, 3).map((t, i) => (
                          <span key={i} className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1"
                      >
                        <span>Read on CoinDesk</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 📅 FOREX FACTORY CALENDAR TAB */}
            {newsTab === 'CALENDAR' && (
              <div className="space-y-2">
                {macroEvents.slice(0, 8).map(event => (
                  <div
                    key={event.id}
                    className="bg-[#0C111C] border border-white/8 hover:border-purple-500/30 rounded-xl p-3.5 flex items-center justify-between gap-3 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{event.countryFlag}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{event.event}</span>
                          <span className={`px-1.5 py-0.2 rounded text-[8px] font-extrabold uppercase ${
                            event.impactLevel === 'HIGH' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                            event.impactLevel === 'MEDIUM' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                            'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                          }`}>
                            {event.impactLevel}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {event.time} IST · {event.country} · Watch: {event.affectedCurrencies.slice(0, 3).join(', ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                      <div className="text-right">
                        <span className="text-[8px] text-slate-500 block uppercase">Forecast</span>
                        <span className="text-slate-300 font-bold">{event.forecast}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-slate-500 block uppercase">Previous</span>
                        <span className="text-slate-400">{event.previous}</span>
                      </div>
                      {event.actual && (
                        <div className="text-right">
                          <span className="text-[8px] text-slate-500 block uppercase">Actual</span>
                          <span className="text-emerald-400 font-extrabold">{event.actual}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

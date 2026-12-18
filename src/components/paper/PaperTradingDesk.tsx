import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  DollarSign,
  Power,
  RotateCcw,
  PlusCircle,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Trash2,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Target,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { CustomStrategyModal } from './CustomStrategyModal';

export const PaperTradingDesk: React.FC = () => {
  const {
    activeAsset,
    positions,
    demoBalance,
    resetDemoBalance,
    topUpDemoBalance,
    closePosition,
    activeStrategy,
    strategies,
    setActiveStrategy,
    executePaperOrder,
    tradeJournal,
    t,
    theme
  } = useTrading();

  const isLight = theme === 'light';
  const bgPrimary = isLight ? '#F6F8FA' : '#070A10';
  const textPrimary = isLight ? '#0F172A' : '#FFFFFF';
  const textSecondary = isLight ? '#475569' : '#94A3B8';

  const [autoTraderActive, setAutoTraderActive] = useState<boolean>(true);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState<boolean>(false);

  const totalUnrealizedPnL = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);

  const handlePanicCloseAll = () => {
    positions.forEach(p => closePosition(p.id));
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 select-none" style={{ backgroundColor: bgPrimary, color: textPrimary }}>
      {/* Header & Balance Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-heading" style={{ color: textPrimary }}>{t.navPaperTrading || 'Live Paper Trading Desk'}</h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Live Paper Simulated Desk
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: textSecondary }}>
            Real-time trade simulation with live market prices, slippage emulation, and instant portfolio accounting.
          </p>
        </div>

        {/* Dynamic Balance & Quick Actions */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center justify-end gap-1.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">{t.virtualBalance}</span>
              {positions.length > 0 && (
                <span
                  style={{
                    color: totalUnrealizedPnL >= 0 ? '#00F29D' : '#FF3B69',
                    backgroundColor: totalUnrealizedPnL >= 0 ? 'rgba(0,242,157,0.2)' : 'rgba(255,59,105,0.2)'
                  }}
                  className="px-1.5 py-0.2 rounded text-[9px] font-mono font-extrabold flex items-center gap-0.5 animate-pulse"
                >
                  {totalUnrealizedPnL >= 0 ? '+' : ''}${totalUnrealizedPnL.toFixed(2)} Floating
                </span>
              )}
            </div>
            <span
              style={{
                color: positions.length > 0 ? (totalUnrealizedPnL >= 0 ? '#00F29D' : '#FF3B69') : '#00F29D'
              }}
              className="text-2xl font-extrabold font-mono"
            >
              ${(demoBalance + totalUnrealizedPnL).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => topUpDemoBalance(10000)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-emerald-400 hover:bg-white/10 transition-colors"
              title="Top up +$10,000 virtual balance"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
            <button
              onClick={resetDemoBalance}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Reset Virtual Balance to $100,000"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Strategy Engine Control Bar */}
      <div className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-emerald-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Auto Execution Neural Engine</span>
            <p className="text-xs text-slate-400">
              Executing active strategy: <strong className="text-emerald-300 font-mono">{activeStrategy.name}</strong> on {activeAsset.symbol}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* 🌟 Custom Strategy Deploy Button */}
          <button
            onClick={() => setIsCustomModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_20px_rgba(0,242,157,0.3)] active:scale-95 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>+ Create Custom Strategy</span>
          </button>

          {/* Strategy Picker */}
          <select
            value={activeStrategy.id}
            onChange={e => {
              const st = strategies.find(s => s.id === e.target.value);
              if (st) setActiveStrategy(st);
            }}
            className="glass-input text-xs font-semibold py-1.5 px-3 bg-[#0C111C]"
          >
            {strategies.map(s => (
              <option key={s.id} value={s.id}>
                {s.author === 'You (Custom Trader)' ? '⭐ ' : ''}{s.name} ({s.timeframe})
              </option>
            ))}
          </select>

          {/* Toggle Button */}
          <button
            onClick={() => setAutoTraderActive(!autoTraderActive)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              autoTraderActive
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(0,242,157,0.4)]'
                : 'bg-white/10 text-slate-300 hover:bg-white/15'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>{autoTraderActive ? 'AI Engine Active' : 'Start AI Engine'}</span>
          </button>
        </div>
      </div>

      {/* Custom Strategy Active Banner */}
      {activeStrategy.source === 'MANUAL' && (
        <div className="bg-gradient-to-r from-emerald-500/15 via-[#0C111C] to-emerald-500/5 border border-emerald-500/40 rounded-xl p-3 flex items-center justify-between shadow-[0_0_25px_rgba(0,242,157,0.15)]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-white">
                  🔥 User Custom Strategy Deployed: <span className="text-emerald-300 font-mono">{activeStrategy.name}</span>
                </span>
                <span className="px-1.5 py-0.2 rounded text-[9px] bg-emerald-500/20 text-emerald-300 font-mono font-bold border border-emerald-500/30">
                  R:R 1:{activeStrategy.riskRewardRatio}
                </span>
                <span className="px-1.5 py-0.2 rounded text-[9px] bg-cyan-500/20 text-cyan-300 font-mono font-bold border border-cyan-500/30">
                  {activeStrategy.timeframe}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {activeStrategy.description || 'Custom multi-rule algorithm executing live on simulated orderbook.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCustomModalOpen(true)}
            className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-xs font-bold transition-colors shrink-0"
          >
            Edit Strategy
          </button>
        </div>
      )}

      {/* Custom Strategy Modal */}
      <CustomStrategyModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
      />

      {/* Overview Metric Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
        <div className="glass-card p-4 space-y-1 border-emerald-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Total Unrealized PnL</span>
          <p
            className={`text-2xl font-extrabold flex items-center gap-1.5 ${
              totalUnrealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {totalUnrealizedPnL >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            <span>{totalUnrealizedPnL >= 0 ? '+' : ''}${totalUnrealizedPnL.toFixed(2)}</span>
          </p>
          <span className="text-[10px] text-slate-400 font-sans">Across {positions.length} active positions</span>
        </div>

        <div className="glass-card p-4 space-y-1 border-cyan-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Simulated Fill Latency</span>
          <p className="text-2xl font-bold text-cyan-300">12 ms</p>
          <span className="text-[10px] text-emerald-400 font-sans">Ultra-low simulated slippage</span>
        </div>

        <div className="glass-card p-4 space-y-1 border-purple-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">AI Risk Guardian</span>
          <p className="text-2xl font-bold text-purple-300">Active</p>
          <span className="text-[10px] text-slate-400 font-sans">Max 2% Risk Cap Enforced</span>
        </div>
      </div>

      {/* Active Positions Table with 100% Strict Green (Profit) and Red (Loss) Colors */}
      <div className="glass-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-extrabold text-white font-heading">{t.activePositions}</h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              {positions.length} Open
            </span>
          </div>

          {/* Quick 1-Click Order Buttons & Panic Close */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => executePaperOrder('BUY', 0.5, 'MARKET')}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 text-xs font-extrabold flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,242,157,0.2)]"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Instant Buy ({activeAsset.symbol})</span>
            </button>
            <button
              onClick={() => executePaperOrder('SELL', 0.5, 'MARKET')}
              className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-extrabold flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,59,105,0.2)]"
            >
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>Instant Sell ({activeAsset.symbol})</span>
            </button>
            {positions.length > 0 && (
              <button
                onClick={handlePanicCloseAll}
                className="px-3 py-1.5 rounded-xl bg-rose-500/30 border border-rose-500/60 text-rose-200 hover:bg-rose-500/40 text-xs font-extrabold flex items-center gap-1.5"
                title="Close all open paper trading positions immediately"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Panic Close All</span>
              </button>
            )}
          </div>
        </div>

        {positions.length === 0 ? (
          <div className="p-8 text-center space-y-3 bg-[#0C111C]/50 rounded-2xl border border-white/5">
            <CheckCircle2 className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm text-slate-400">No active positions open right now.</p>
            <button
              onClick={() => executePaperOrder('BUY', 0.5, 'MARKET')}
              className="btn-primary text-xs py-2 px-5 font-bold"
            >
              Open New Paper Trade
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[10px] uppercase">
                  <th className="py-2.5 px-3">Asset</th>
                  <th className="py-2.5 px-3">Side</th>
                  <th className="py-2.5 px-3">Entry Price</th>
                  <th className="py-2.5 px-3">Mark Price</th>
                  <th className="py-2.5 px-3">Size</th>
                  <th className="py-2.5 px-3">Stop Loss</th>
                  <th className="py-2.5 px-3">Take Profit</th>
                  <th className="py-2.5 px-3">Floating PnL (Green Profit / Red Loss)</th>
                  <th className="py-2.5 px-3">AI Confluence</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {positions.map(pos => {
                  const isProfit = pos.unrealizedPnL >= 0;
                  return (
                    <tr
                      key={pos.id}
                      className={`transition-colors ${
                        isProfit
                          ? 'hover:bg-emerald-500/5 border-l-2 border-l-emerald-500'
                          : 'hover:bg-rose-500/5 border-l-2 border-l-rose-500'
                      }`}
                    >
                      <td className="py-3.5 px-3 font-extrabold text-white font-heading">{pos.symbol}</td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold flex items-center gap-1 w-max border ${
                            pos.side === 'BUY'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          }`}
                        >
                          {pos.side === 'BUY' ? (
                            <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <ArrowDownRight className="w-3 h-3 text-rose-400" />
                          )}
                          <span>{pos.side}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-200 font-bold">${pos.entryPrice.toFixed(2)}</td>
                      <td className="py-3.5 px-3 text-cyan-300 font-extrabold">${pos.currentPrice.toFixed(2)}</td>
                      <td className="py-3.5 px-3 text-slate-300">{pos.quantity} Units</td>
                      <td className="py-3.5 px-3 text-rose-400 font-bold">
                        {pos.stopLoss ? `$${pos.stopLoss.toFixed(2)}` : 'None'}
                      </td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        {pos.takeProfit ? `$${pos.takeProfit.toFixed(2)}` : 'None'}
                      </td>

                      {/* 🌟 VIBRANT GREEN FOR PROFIT & RED FOR LOSS */}
                      <td className="py-3.5 px-3 font-extrabold">
                        {isProfit ? (
                          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 font-extrabold border border-emerald-500/50 shadow-[0_0_12px_rgba(0,242,157,0.3)] inline-block">
                            +${pos.unrealizedPnL.toFixed(2)} (+{pos.unrealizedPnLPercent.toFixed(2)}%)
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-xl bg-rose-500/20 text-rose-400 font-extrabold border border-rose-500/50 shadow-[0_0_12px_rgba(255,59,105,0.3)] inline-block">
                            -${Math.abs(pos.unrealizedPnL).toFixed(2)} (-{Math.abs(pos.unrealizedPnLPercent).toFixed(2)}%)
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 w-max">
                          <Zap className="w-3 h-3 text-cyan-400" />
                          <span>{pos.aiConfluenceScore}/100</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-right">
                        <button
                          onClick={() => closePosition(pos.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-bold transition-all shadow-[0_0_10px_rgba(255,59,105,0.2)]"
                        >
                          Close Position
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Closed Trade History Table */}
      {tradeJournal.length > 0 && (
        <div className="glass-card p-5 space-y-4">
          <h3 className="text-base font-extrabold text-white font-heading flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>Recent Closed Paper Trades History</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[10px] uppercase">
                  <th className="py-2.5 px-3">Asset</th>
                  <th className="py-2.5 px-3">Side</th>
                  <th className="py-2.5 px-3">Entry</th>
                  <th className="py-2.5 px-3">Exit</th>
                  <th className="py-2.5 px-3">Realized PnL (Green Profit / Red Loss)</th>
                  <th className="py-2.5 px-3">Outcome</th>
                  <th className="py-2.5 px-3">Execution Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {tradeJournal.map(j => {
                  const isWin = j.pnl >= 0;
                  return (
                    <tr
                      key={j.id}
                      className={`transition-colors ${
                        isWin ? 'hover:bg-emerald-500/5 border-l-2 border-l-emerald-500' : 'hover:bg-rose-500/5 border-l-2 border-l-rose-500'
                      }`}
                    >
                      <td className="py-3 px-3 font-extrabold text-white">{j.symbol}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          j.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                        }`}>
                          {j.side}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-300">${j.entryPrice.toFixed(2)}</td>
                      <td className="py-3 px-3 text-slate-300">${j.exitPrice.toFixed(2)}</td>

                      {/* 🌟 VIBRANT GREEN PROFIT / RED LOSS */}
                      <td className="py-3 px-3 font-extrabold">
                        {isWin ? (
                          <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                            +${j.pnl.toFixed(2)} (+{j.pnlPercent.toFixed(2)}%)
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/40">
                            -${Math.abs(j.pnl).toFixed(2)} (-{Math.abs(j.pnlPercent).toFixed(2)}%)
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-3">
                        {isWin ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 flex items-center gap-1 w-max">
                            <Target className="w-3 h-3 text-emerald-400" />
                            <span>Take Profit (TP)</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 flex items-center gap-1 w-max">
                            <ShieldAlert className="w-3 h-3 text-rose-400" />
                            <span>Stop Loss (SL)</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-3 text-slate-400 text-[11px]">
                        {new Date(j.exitTime).toLocaleTimeString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

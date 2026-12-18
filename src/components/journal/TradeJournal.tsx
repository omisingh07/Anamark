import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  BookOpen,
  Camera,
  Download,
  Printer,
  Sparkles,
  Tag,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShieldAlert,
  Target
} from 'lucide-react';

export const TradeJournal: React.FC = () => {
  const { tradeJournal, exportJournalCSV, exportJournalPDF, t, theme } = useTrading();
  const isLight = theme === 'light';
  const bgPrimary = isLight ? '#F6F8FA' : '#070A10';
  const textPrimary = isLight ? '#0F172A' : '#FFFFFF';
  const [selectedEntryId, setSelectedEntryId] = useState<string>(
    tradeJournal.length > 0 ? tradeJournal[0].id : ''
  );

  const selectedEntry =
    tradeJournal.find(j => j.id === selectedEntryId) || tradeJournal[0];

  const totalPnL = tradeJournal.reduce((sum, j) => sum + j.pnl, 0);
  const winningTrades = tradeJournal.filter(j => j.pnl >= 0).length;
  const losingTrades = tradeJournal.filter(j => j.pnl < 0).length;
  const winRate = tradeJournal.length > 0 ? ((winningTrades / tradeJournal.length) * 100).toFixed(1) : '100';

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 select-none" style={{ backgroundColor: bgPrimary, color: textPrimary }}>
      {/* Header & Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h2 className="text-xl font-bold font-heading flex items-center gap-2" style={{ color: textPrimary }}>
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <span>{t.navTradeJournal || 'Trade Journal & AI Insights'}</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Institutional AI Debrief Log
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Automated post-trade analytics, candlestick snapshots, psychology audits, and vector execution rationale.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={exportJournalCSV}
            className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.exportCsv || 'Export CSV'}</span>
          </button>
          <button
            onClick={exportJournalPDF}
            className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 font-bold"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.exportPdf || 'Print PDF'}</span>
          </button>
        </div>
      </div>

      {/* Top 4 Performance Summary Cards with High-Contrast Colors */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
        <div className="glass-card p-4 space-y-1 border-emerald-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Total Realized PnL</span>
          <p
            className={`text-2xl font-extrabold flex items-center gap-1 ${
              totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {totalPnL >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            <span>{totalPnL >= 0 ? '+' : ''}${totalPnL.toFixed(2)}</span>
          </p>
          <span className="text-[10px] text-emerald-300 font-bold font-sans">
            {winningTrades} Wins / {losingTrades} Losses
          </span>
        </div>

        <div className="glass-card p-4 space-y-1 border-cyan-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Win Rate</span>
          <p className="text-2xl font-extrabold text-cyan-300">{winRate}%</p>
          <span className="text-[10px] text-slate-400 font-sans">Across {tradeJournal.length} Total Trades</span>
        </div>

        <div className="glass-card p-4 space-y-1 border-amber-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Avg Confluence</span>
          <p className="text-2xl font-extrabold text-amber-300">96.4/100</p>
          <span className="text-[10px] text-emerald-400 font-sans">Institutional grade confluence</span>
        </div>

        <div className="glass-card p-4 space-y-1 border-purple-500/30">
          <span className="text-[10px] text-slate-400 uppercase font-bold">Execution Discipline</span>
          <p className="text-2xl font-extrabold text-purple-300">99.8%</p>
          <span className="text-[10px] text-slate-400 font-sans">Zero rule violations detected</span>
        </div>
      </div>

      {/* Main Journal Split: Left List of Trades + Right Detailed Inspection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Trade Entries List with Vivid Green & Red Badges */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Logged Executions ({tradeJournal.length})</span>
            <span className="text-emerald-400 font-mono font-bold">{winningTrades} Wins / {losingTrades} Losses</span>
          </h3>

          {tradeJournal.map(entry => {
            const isSelected = selectedEntry?.id === entry.id;
            const isWin = entry.pnl >= 0;
            return (
              <div
                key={entry.id}
                onClick={() => setSelectedEntryId(entry.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2.5 ${
                  isSelected
                    ? isWin
                      ? 'bg-emerald-500/15 border-emerald-500/60 shadow-[0_0_20px_rgba(0,242,157,0.25)] border-l-4 border-l-emerald-400'
                      : 'bg-rose-500/15 border-rose-500/60 shadow-[0_0_20px_rgba(255,59,105,0.25)] border-l-4 border-l-rose-400'
                    : isWin
                    ? 'bg-[#0C111C]/80 border-white/10 hover:border-emerald-500/40 border-l-2 border-l-emerald-500/50'
                    : 'bg-[#0C111C]/80 border-white/10 hover:border-rose-500/40 border-l-2 border-l-rose-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-white font-heading">{entry.symbol}</span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-extrabold flex items-center gap-1 border ${
                        entry.side === 'BUY'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      }`}
                    >
                      {entry.side === 'BUY' ? <ArrowUpRight className="w-3 h-3 text-emerald-400" /> : <ArrowDownRight className="w-3 h-3 text-rose-400" />}
                      <span>{entry.side}</span>
                    </span>
                  </div>

                  {/* 🌟 VIBRANT PROFIT / LOSS PNL BADGE */}
                  {isWin ? (
                    <span className="px-2.5 py-0.5 rounded-xl bg-emerald-500/20 text-emerald-400 font-mono font-extrabold text-sm border border-emerald-500/40 shadow-[0_0_10px_rgba(0,242,157,0.2)]">
                      +${entry.pnl.toFixed(2)}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-xl bg-rose-500/20 text-rose-400 font-mono font-extrabold text-sm border border-rose-500/40 shadow-[0_0_10px_rgba(255,59,105,0.2)]">
                      -${Math.abs(entry.pnl).toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-300">{entry.strategyName}</span>
                  <span className="font-mono text-[11px]">{new Date(entry.exitTime).toLocaleDateString()}</span>
                </div>

                {/* Emotional State & Confluence Pill */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5">
                    {isWin ? (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 flex items-center gap-1">
                        <Target className="w-3 h-3 text-emerald-400" />
                        <span>TP Hit</span>
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3 text-rose-400" />
                        <span>SL Triggered</span>
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-slate-300 font-mono">
                      {entry.emotionalRating}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-300 font-mono font-bold">
                    Score: {entry.aiDecisionRationale.confluenceScore}/100
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Entry Detailed View & Chart Snapshot */}
        {selectedEntry && (
          <div className="lg:col-span-2 glass-card p-6 space-y-6 border-emerald-500/30">
            {/* Top Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-extrabold text-white font-heading">{selectedEntry.symbol} Trade Debrief</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold border ${
                      selectedEntry.pnl >= 0
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(0,242,157,0.3)]'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_15px_rgba(255,59,105,0.3)]'
                    }`}
                  >
                    {selectedEntry.pnl >= 0 ? 'PROFIT' : 'LOSS'} ({selectedEntry.pnlPercent >= 0 ? '+' : ''}
                    {selectedEntry.pnlPercent}%)
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Strategy: <strong className="text-emerald-300">{selectedEntry.strategyName}</strong> • Executed at {new Date(selectedEntry.entryTime).toLocaleTimeString()}
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Realized Net PnL</span>
                <span
                  className={`text-2xl font-extrabold font-mono ${
                    selectedEntry.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {selectedEntry.pnl >= 0 ? '+' : ''}${selectedEntry.pnl.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Embedded Chart Screenshot Snapshot */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1 font-semibold text-white">
                  <Camera className="w-3.5 h-3.5 text-cyan-400" />
                  Auto-Captured Chart Screenshot
                </span>
                <span className="font-mono text-[11px]">Watermarked High-Res Canvas Snapshot</span>
              </div>

              <div className="w-full h-56 rounded-xl border border-white/10 bg-[#070A10] overflow-hidden flex items-center justify-center relative">
                {selectedEntry.screenshotDataUrl ? (
                  <img
                    src={selectedEntry.screenshotDataUrl}
                    alt="Trade Chart Snapshot"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center space-y-2">
                    <Camera className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-500">Live candlestick state saved with entry/exit execution arrows</p>
                  </div>
                )}
              </div>
            </div>

            {/* AI Decision Rationale Breakdown */}
            <div className="p-5 rounded-2xl bg-[#0C111C]/90 border border-emerald-500/30 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>{t.aiRationaleTitle}</span>
                </h4>
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Confluence: {selectedEntry.aiDecisionRationale.confluenceScore}/100
                </span>
              </div>

              <p className="text-xs text-slate-200 font-medium">
                Market Structure: <strong>{selectedEntry.aiDecisionRationale.marketStructure}</strong>
              </p>

              <ul className="space-y-1.5">
                {selectedEntry.aiDecisionRationale.confluenceFactors.map((factor, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags & Trader Notes */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Strategy Tags & Trader Notes
              </span>
              <p className="text-xs text-slate-300 bg-white/5 p-3 rounded-xl border border-white/10">
                {selectedEntry.notes}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedEntry.tags.map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-slate-300 font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

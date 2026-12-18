import React, { useState } from 'react';
import { MOCK_BROKER_TRADE_HISTORY, analyzeShadowAccount, type ShadowDiagnosticReport } from '../../engine/shadowAccount';
import { UploadCloud, AlertTriangle, CheckCircle, Brain } from 'lucide-react';

export const ShadowAccountView: React.FC = () => {
  const [report, setReport] = useState<ShadowDiagnosticReport>(analyzeShadowAccount(MOCK_BROKER_TRADE_HISTORY));
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setReport(analyzeShadowAccount(MOCK_BROKER_TRADE_HISTORY));
      setIsAnalyzing(false);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6 text-slate-100 bg-[var(--bg-primary,#0e131f)]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div className="flex items-center space-x-2 text-rose-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Brain className="w-4 h-4" />
            <span>HKUDS / Vibe-Trading Shadow Account</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Behavioral Diagnostics & Counterfactual Backtest
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Upload broker trade history CSVs to diagnose psychological biases (<span className="text-rose-300">Disposition Effect</span>, <span className="text-amber-300">Revenge Trading</span>) and run counterfactual strategy optimization.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-rose-600/30 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>{isAnalyzing ? 'Analyzing CSV...' : 'Analyze Trade Journal'}</span>
          </button>
        </div>
      </div>

      {/* Overview Metric Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Realized PnL */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Total Realized PnL</div>
          <div className={`text-2xl font-extrabold ${report.totalRealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {report.totalRealizedPnL >= 0 ? `+$${report.totalRealizedPnL}` : `-$${Math.abs(report.totalRealizedPnL)}`}
          </div>
          <div className="text-[11px] text-slate-500">{report.totalTrades} Evaluated Trades</div>
        </div>

        {/* Win Rate & Profit Factor */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Win Rate & Profit Factor</div>
          <div className="text-2xl font-extrabold text-white">
            {report.winRate}% <span className="text-xs font-normal text-slate-400">({report.profitFactor} PF)</span>
          </div>
          <div className="text-[11px] text-slate-500">Avg Win ${report.avgWinnerPnL} | Avg Loss ${report.avgLoserPnL}</div>
        </div>

        {/* Disposition Effect Bias Score */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1 border-l-4 border-l-amber-500">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Disposition Bias Score</span>
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">
            {report.dispositionEffectScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
          </div>
          <div className="text-[11px] text-amber-300/80">Holding losers {Math.round(report.avgLoserHoldHours / Math.max(1, report.avgWinnerHoldHours))}x longer than winners</div>
        </div>

        {/* Hold Time Comparison */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Avg Holding Hours</div>
          <div className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">{report.avgWinnerHoldHours}h (Wins)</span> vs <span className="text-rose-400">{report.avgLoserHoldHours}h (Loss)</span>
          </div>
          <div className="text-[11px] text-slate-500">Winner vs Loser Holding Pattern</div>
        </div>
      </div>

      {/* Counterfactual Optimization Section */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 rounded-2xl p-6 border border-indigo-500/30 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Counterfactual Backtest Engine</div>
            <h2 className="text-xl font-bold text-white mt-0.5">What If You Enforced Strict Risk Rules?</h2>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold shrink-0">
            +{report.counterfactual.pnlImprovementPct}% Projected PnL Gain
          </div>
        </div>

        {/* PnL Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Original Journal PnL</div>
            <div className="text-xl font-bold text-rose-400">${report.counterfactual.originalPnL}</div>
            <div className="text-[11px] text-slate-500">Unmanaged broker trades</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/40 space-y-1 relative overflow-hidden">
            <div className="text-xs text-indigo-300 font-medium">Counterfactual Optimized PnL</div>
            <div className="text-xl font-bold text-emerald-400">${report.counterfactual.optimizedPnL}</div>
            <div className="text-[11px] text-emerald-300/80">Rule: {report.counterfactual.ruleName}</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Capital Saved via Stop-Loss</div>
            <div className="text-xl font-bold text-cyan-400">+${report.counterfactual.savedCapitalFromStopLoss}</div>
            <div className="text-[11px] text-slate-500">Losses prevented before drawdown</div>
          </div>
        </div>

        {/* Recommended Rules Checklist */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            AI Recommended Behavioral Rules
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {report.counterfactual.recommendedRules.map((rule, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Broker Trade History Table */}
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
        <h3 className="text-base font-bold text-white">Evaluated Broker Trade Journal</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Symbol</th>
                <th className="p-3">Type</th>
                <th className="p-3">Entry Date</th>
                <th className="p-3">Exit Price</th>
                <th className="p-3">PnL ($)</th>
                <th className="p-3">Hold Time</th>
                <th className="p-3">Diagnostic Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {report.trades.map(trade => (
                <tr key={trade.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-white">{trade.symbol}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">{trade.type}</span></td>
                  <td className="p-3 text-slate-400">{trade.entryDate}</td>
                  <td className="p-3">${trade.exitPrice}</td>
                  <td className={`p-3 font-bold ${trade.pnl > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {trade.pnl > 0 ? `+$${trade.pnl}` : `-$${Math.abs(trade.pnl)}`}
                  </td>
                  <td className="p-3 text-slate-400">{trade.holdTimeHours} hours</td>
                  <td className="p-3">
                    {trade.pnl < 0 && trade.holdTimeHours > 100 ? (
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-semibold">
                        Held Loser Too Long
                      </span>
                    ) : trade.pnl > 0 && trade.holdTimeHours < 20 ? (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-semibold">
                        Cut Winner Early
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                        Optimal Execution
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

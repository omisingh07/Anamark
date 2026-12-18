import React from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  X,
  Sparkles,
  CheckCircle2,
  Shield,
  Target,
  TrendingUp,
  Activity
} from 'lucide-react';

export const AiDecisionModal: React.FC = () => {
  const { aiDecisionModal, setAiDecisionModal, t } = useTrading();

  if (!aiDecisionModal.isOpen || !aiDecisionModal.data) return null;

  const { data } = aiDecisionModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-[#0C111C] border border-emerald-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,242,157,0.2)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-gradient-to-r from-emerald-500/15 to-transparent">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">{t.aiRationaleTitle}</h3>
              <p className="text-xs text-slate-400 font-mono">
                {data.symbol} • Executed at ${data.price.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            onClick={() => setAiDecisionModal({ isOpen: false, data: null })}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Confluence Score Pill & Verdict */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 via-[#070A10] to-[#070A10] border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400">Algorithmic Confluence Rating</span>
              <span className="text-sm font-bold font-mono text-emerald-400">
                {data.confluenceScore} / 100
              </span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full transition-all duration-1000"
                style={{ width: `${data.confluenceScore}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-200 font-semibold">{data.verdict}</p>
          </div>

          {/* Market Structure */}
          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
              Market Structure Assessment
            </span>
            <p className="text-xs text-slate-200 font-mono bg-white/5 p-3 rounded-xl border border-white/10">
              {data.marketStructure}
            </p>
          </div>

          {/* Confluence Factors Checklist */}
          <div className="space-y-2">
            <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              Confluence Factor Verification
            </span>
            <div className="space-y-1.5">
              {data.confluenceFactors.map((factor, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk to Reward Card */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                <Target className="w-3 h-3 text-cyan-400" />
                Risk / Reward Ratio
              </span>
              <p className="text-slate-200 font-mono font-bold">{data.riskRewardAssessment}</p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                <Shield className="w-3 h-3 text-purple-400" />
                Volatility Status
              </span>
              <p className="text-purple-300 font-mono font-bold">{data.volatilityStatus}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#070A10]/50 flex justify-end">
          <button
            onClick={() => setAiDecisionModal({ isOpen: false, data: null })}
            className="btn-primary text-xs py-2 px-6"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};

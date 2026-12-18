import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import { parsePlainEnglishStrategy } from '../../engine/aiStrategyEngine';
import {
  Sparkles,
  Play,
  ArrowRight,
  Code2,
  CheckCircle2,
  TrendingUp,
  Clock,
  Layers,
  Wand2
} from 'lucide-react';

import { StrategyCodeExportModal } from './StrategyCodeExportModal';

const samplePrompts = [
  "Buy when 9 EMA crosses above 21 EMA on 15m Bitcoin chart during New York session, Stop Loss at 1.5 ATR, Take Profit at 2.5 RR",
  "Buy when price touches lower Bollinger Band with RSI below 30 on 1h timeframe, risk 1.5% capital",
  "ICT Silver Bullet: Buy inside 5m Fair Value Gap after Asian liquidity sweep, 1:3 Risk Reward",
  "Supertrend momentum breakout on Ethereum with 50 EMA baseline and 2.0 RR target"
];

export const PlainEnglishBuilder: React.FC = () => {
  const { addStrategy, runStrategyBacktest, setActiveTab, t, theme } = useTrading();
  const isLight = theme === 'light';
  const bgPrimary = isLight ? '#F6F8FA' : '#070A10';
  const bgCard = isLight ? '#FFFFFF' : '#11141A';
  const bgSubCard = isLight ? '#F8FAFC' : '#0C111C';
  const border = isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.12)';
  const textPrimary = isLight ? '#0F172A' : '#F8FAFC';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#64748B';

  const [prompt, setPrompt] = useState(samplePrompts[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStrategy, setGeneratedStrategy] = useState(() => parsePlainEnglishStrategy(samplePrompts[0]));
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const strat = parsePlainEnglishStrategy(prompt);
      setGeneratedStrategy(strat);
      addStrategy(strat);
      setIsGenerating(false);
    }, 600);
  };

  const handleRunBacktest = () => {
    runStrategyBacktest(generatedStrategy);
    setActiveTab('BACKTEST');
  };

  const handleDeployPaper = () => {
    setActiveTab('PAPER_TRADING');
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 select-none" style={{ backgroundColor: bgPrimary, color: textPrimary }}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5" style={{ borderBottom: `1px solid ${border}` }}>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading" style={{ color: textPrimary }}>{t.plainEnglishBuilder}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-500 border border-cyan-500/30">
              Natural Language NLP
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: textSecondary }}>
            Describe any trading idea in plain English — ANAMARK's AI compiler turns it into executable rules, parameters, and backtestable algorithms.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={handleRunBacktest} className="btn-primary text-xs py-2.5 px-5">
            <Play className="w-4 h-4 fill-black" />
            <span>{t.runBacktest}</span>
          </button>
        </div>
      </div>

      {/* Input Prompt Studio */}
      <div className="p-5 space-y-4 rounded-2xl border" style={{ backgroundColor: bgCard, borderColor: border, boxShadow: isLight ? '0 2px 8px rgba(15, 23, 42, 0.04)' : 'none' }}>
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-2">
            <Wand2 className="w-4 h-4" />
            <span>{t.createStrategyPrompt}</span>
          </label>
          <span className="text-[11px] font-mono" style={{ color: textMuted }}>Supports multi-timeframes &amp; indicators</span>
        </div>

        <div className="relative">
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={3}
            className="w-full rounded-xl p-4 text-sm outline-none transition-all font-sans resize-none"
            style={{
              backgroundColor: bgSubCard,
              border: `1px solid ${border}`,
              color: textPrimary
            }}
            placeholder="e.g., Buy when 9 EMA crosses above 21 EMA and RSI is below 45 on 15m timeframe during London session, Risk 1% per trade, Take Profit at 2.5 RR"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="absolute bottom-3 right-3 btn-primary text-xs py-1.5 px-4 shadow-lg"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Compiling Rules...' : t.generateStrategyBtn}</span>
          </button>
        </div>

        {/* Quick Sample Chips */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] font-medium" style={{ color: textSecondary }}>Try popular strategy templates:</span>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setPrompt(p)}
                className="text-[11px] px-3 py-1.5 rounded-lg border transition-colors text-left truncate max-w-md"
                style={{
                  backgroundColor: isLight ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)',
                  borderColor: border,
                  color: textSecondary
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Generated Strategy Logic Card */}
      {generatedStrategy && (
        <div className="p-6 space-y-6 rounded-2xl border" style={{ backgroundColor: bgCard, borderColor: isLight ? '#00C896' : 'rgba(0, 242, 157, 0.3)', boxShadow: isLight ? '0 4px 16px rgba(0, 200, 150, 0.08)' : '0 0 30px rgba(0,242,157,0.08)' }}>
          {/* Card Top Meta */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4" style={{ borderBottom: `1px solid ${border}` }}>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold font-heading" style={{ color: textPrimary }}>{generatedStrategy.name}</h3>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                  Win Rate Est: {generatedStrategy.winRateEstimate}%
                </span>
              </div>
              <p className="text-xs mt-1 font-mono" style={{ color: textSecondary }}>{generatedStrategy.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setExportModalOpen(true)}
                className="py-2 px-4 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                Export Code
              </button>
              <button onClick={handleDeployPaper} className="btn-secondary text-xs py-2 px-4">
                Deploy to Paper Desk
              </button>
              <button onClick={handleRunBacktest} className="btn-primary text-xs py-2 px-5">
                Run Backtest Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Key Parameters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
              <span className="text-[10px] uppercase font-bold flex items-center gap-1" style={{ color: textSecondary }}>
                <Clock className="w-3 h-3 text-cyan-500" />
                Timeframe
              </span>
              <p className="text-base font-bold font-mono text-cyan-500">{generatedStrategy.timeframe}</p>
            </div>

            <div className="p-3.5 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
              <span className="text-[10px] uppercase font-bold flex items-center gap-1" style={{ color: textSecondary }}>
                <Layers className="w-3 h-3 text-emerald-500" />
                Target Assets
              </span>
              <p className="text-sm font-bold font-mono text-emerald-500 truncate">
                {generatedStrategy.targetSymbols.join(', ')}
              </p>
            </div>

            <div className="p-3.5 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
              <span className="text-[10px] uppercase font-bold flex items-center gap-1" style={{ color: textSecondary }}>
                <TrendingUp className="w-3 h-3 text-amber-500" />
                Risk / Reward
              </span>
              <p className="text-base font-bold font-mono text-amber-500">1 : {generatedStrategy.riskRewardRatio}</p>
            </div>

            <div className="p-3.5 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
              <span className="text-[10px] uppercase font-bold flex items-center gap-1" style={{ color: textSecondary }}>
                <Code2 className="w-3 h-3 text-purple-500" />
                Session Filter
              </span>
              <p className="text-sm font-bold font-mono text-purple-500">{generatedStrategy.sessionFilter}</p>
            </div>
          </div>

          {/* Compiled AST Execution Rules */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: textSecondary }}>
              <Code2 className="w-4 h-4 text-cyan-500" />
              <span>Compiled Algorithmic Logic AST</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {generatedStrategy.rules.map((rule, idx) => (
                <div
                  key={rule.id || idx}
                  className="p-4 rounded-xl border flex items-start gap-3 transition-colors"
                  style={{ backgroundColor: bgSubCard, borderColor: border }}
                >
                  <div className="mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold font-mono" style={{ color: textPrimary }}>{rule.type}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-mono" style={{ backgroundColor: isLight ? '#EEF2F6' : 'rgba(255,255,255,0.1)', color: textSecondary }}>
                        {rule.indicatorA} {rule.operator} {rule.indicatorB}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: textSecondary }}>{rule.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Code Export Modal */}
      {generatedStrategy && (
        <StrategyCodeExportModal
          strategy={generatedStrategy}
          isOpen={exportModalOpen}
          onClose={() => setExportModalOpen(false)}
        />
      )}
    </div>
  );
};

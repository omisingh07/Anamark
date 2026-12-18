import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import { ASSET_LIST } from '../../data/mockMarketData';
import type { Strategy, StrategyRule, Timeframe, AssetClass } from '../../types';
import {
  X,
  Sparkles,
  Sliders,
  Zap,
  Target,
  Layers
} from 'lucide-react';

interface CustomStrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomStrategyModal: React.FC<CustomStrategyModalProps> = ({
  isOpen,
  onClose
}) => {
  const { addStrategy, setActiveStrategy, activeAsset, setActiveAsset } = useTrading();

  // Form State
  const [name, setName] = useState('My 1:5 Golden Cross Hunter');
  const [description, setDescription] = useState('Custom multi-indicator strategy with EMA cross, RSI confluence, and strict 1:5 Risk-to-Reward ratio.');
  const [selectedSymbol, setSelectedSymbol] = useState(activeAsset.symbol);
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [strategyType, setStrategyType] = useState<'TREND' | 'BREAKOUT' | 'ICT_SMC' | 'SCALP'>('TREND');
  const [riskReward, setRiskReward] = useState<number>(5.0);
  const [stopLossPercent, setStopLossPercent] = useState<number>(0.8);
  const [riskPerTrade, setRiskPerTrade] = useState<number>(1.5);
  const [sessionFilter, setSessionFilter] = useState<'ANY' | 'LONDON' | 'NEW_YORK' | 'INDIAN'>('ANY');

  // Indicators toggles
  const [useEmaCross, setUseEmaCross] = useState(true);
  const [useRsiFilter, setUseRsiFilter] = useState(true);
  const [useFvgOrderBlock, setUseFvgOrderBlock] = useState(true);
  const [useVolumeSpike, setUseVolumeSpike] = useState(true);
  const [useSupertrend, setUseSupertrend] = useState(false);

  if (!isOpen) return null;

  const handleSaveAndDeploy = (e: React.FormEvent) => {
    e.preventDefault();

    const target = ASSET_LIST.find(a => a.symbol === selectedSymbol) || activeAsset;
    let assetClass: AssetClass = 'CRYPTO';
    if (target.category === 'INDICES') assetClass = 'INDICES';
    else if (target.category === 'COMMODITIES') assetClass = 'COMMODITIES';
    else if (target.category === 'FOREX') assetClass = 'FOREX';
    else if (target.category === 'STOCKS') assetClass = 'STOCKS';

    const rules: StrategyRule[] = [];

    if (useEmaCross) {
      rules.push({
        id: `rule_ema_${Date.now()}`,
        type: 'ENTRY_LONG',
        indicatorA: 'EMA_9',
        operator: 'CROSSES_ABOVE',
        indicatorB: 'EMA_21',
        timeframe,
        description: '9 EMA crosses above 21 EMA (Golden Bullish Momentum)'
      });
    }

    if (useRsiFilter) {
      rules.push({
        id: `rule_rsi_${Date.now()}`,
        type: 'ENTRY_LONG',
        indicatorA: 'RSI_14',
        operator: '>',
        indicatorB: 'VALUE',
        value: 50,
        timeframe,
        description: 'RSI above 50 confirming strong upward momentum'
      });
    }

    if (useFvgOrderBlock) {
      rules.push({
        id: `rule_fvg_${Date.now()}`,
        type: 'ENTRY_LONG',
        indicatorA: 'FAIR_VALUE_GAP',
        operator: 'EQUALS',
        indicatorB: 'BULLISH_FVG_RETEST',
        timeframe,
        description: 'Price retesting institutional Fair Value Gap / Order Block'
      });
    }

    if (useVolumeSpike) {
      rules.push({
        id: `rule_vol_${Date.now()}`,
        type: 'ENTRY_LONG',
        indicatorA: 'VOLUME',
        operator: '>',
        indicatorB: 'VOL_MA_20',
        timeframe,
        description: 'Breakout volume exceeding 20-period moving average'
      });
    }

    if (useSupertrend) {
      rules.push({
        id: `rule_st_${Date.now()}`,
        type: 'ENTRY_LONG',
        indicatorA: 'SUPERTREND_10_3',
        operator: 'EQUALS',
        indicatorB: 'BULLISH_GREEN',
        timeframe,
        description: 'SuperTrend (10, 3) ATR confirms bullish trailing structure'
      });
    }

    const newStrategy: Strategy = {
      id: `custom_strat_${Date.now()}`,
      name: name.trim() || 'Custom User Strategy',
      description: description.trim(),
      timeframe,
      assetClass,
      targetSymbols: [target.symbol],
      rules,
      riskPerTradePercent: riskPerTrade,
      riskRewardRatio: riskReward,
      stopLossAtrMultiplier: 1.5,
      sessionFilter,
      source: 'MANUAL',
      createdAt: Date.now(),
      author: 'You (Custom Trader)',
      winRateEstimate: Math.min(88, Math.floor(62 + rules.length * 4.5))
    };

    addStrategy(newStrategy);
    setActiveStrategy(newStrategy);

    if (target.symbol !== activeAsset.symbol) {
      setActiveAsset(target);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-200">
      <div className="bg-[#0C111C] border border-emerald-500/40 w-full max-w-2xl rounded-2xl shadow-[0_0_50px_rgba(0,242,157,0.25)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-emerald-500/20 via-[#0C111C] to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(0,242,157,0.3)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white font-heading">
                  Custom Strategy Studio Builder
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  LIVE PAPER ENGINE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Apni custom strategy banayein aur Live Paper Desk par 1-Click me deploy karein.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/10 hover:border-rose-500/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSaveAndDeploy} className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          {/* Section 1: Strategy Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>1. Strategy Identity & Asset Target</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Strategy Name:
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. My 1:5 Golden Cross Hunter"
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-semibold"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Target Asset:
                </label>
                <select
                  value={selectedSymbol}
                  onChange={e => setSelectedSymbol(e.target.value)}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-mono font-bold"
                >
                  {ASSET_LIST.map(a => (
                    <option key={a.symbol} value={a.symbol}>
                      {a.symbol} ({a.name})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] text-slate-400 font-medium block mb-1">
                Strategy Description & Thesis:
              </label>
              <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="e.g. 1:5 RR momentum system with EMA cross..."
                className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-slate-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Execution Timeframe:
                </label>
                <select
                  value={timeframe}
                  onChange={e => setTimeframe(e.target.value as Timeframe)}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-mono"
                >
                  <option value="1m">1m (Scalping)</option>
                  <option value="5m">5m (High Frequency)</option>
                  <option value="15m">15m (Day Trading Recommended)</option>
                  <option value="1h">1h (Intraday Trend)</option>
                  <option value="4h">4h (Swing Trading)</option>
                  <option value="1D">1D (Daily Positional)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Strategy Architecture:
                </label>
                <select
                  value={strategyType}
                  onChange={e => setStrategyType(e.target.value as any)}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-mono"
                >
                  <option value="TREND">Trend Following (EMA Cross)</option>
                  <option value="BREAKOUT">Momentum Breakout</option>
                  <option value="ICT_SMC">ICT / Smart Money Concepts</option>
                  <option value="SCALP">Ultra-Fast 1m Scalp</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Trading Session Filter:
                </label>
                <select
                  value={sessionFilter}
                  onChange={e => setSessionFilter(e.target.value as any)}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-mono"
                >
                  <option value="ANY">24/7 Any Session</option>
                  <option value="LONDON">London Killzone (08:00 GMT)</option>
                  <option value="NEW_YORK">New York Open (13:30 GMT)</option>
                  <option value="INDIAN">NSE Indian Market (09:15 IST)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Indicator Confluence Rules */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>2. Indicator Confluence Triggers</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Select signals for auto-entry</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  useEmaCross
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm'
                    : 'bg-[#070A10] border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="checkbox"
                  checked={useEmaCross}
                  onChange={e => setUseEmaCross(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <div>
                  <span className="font-bold text-xs block text-emerald-300">9 & 21 EMA Golden Cross</span>
                  <span className="text-[10px] text-slate-300 block">
                    Fast 9 EMA crosses above 21 EMA to confirm bullish momentum.
                  </span>
                </div>
              </label>

              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  useRsiFilter
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm'
                    : 'bg-[#070A10] border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="checkbox"
                  checked={useRsiFilter}
                  onChange={e => setUseRsiFilter(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <div>
                  <span className="font-bold text-xs block text-cyan-300">RSI Momentum Threshold (&gt;50)</span>
                  <span className="text-[10px] text-slate-300 block">
                    Filters out weak consolidations when Relative Strength Index is above 50.
                  </span>
                </div>
              </label>

              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  useFvgOrderBlock
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm'
                    : 'bg-[#070A10] border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="checkbox"
                  checked={useFvgOrderBlock}
                  onChange={e => setUseFvgOrderBlock(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <div>
                  <span className="font-bold text-xs block text-purple-300">Fair Value Gap (FVG) / Order Block</span>
                  <span className="text-[10px] text-slate-300 block">
                    Institutional liquidity sweep and imbalance retest.
                  </span>
                </div>
              </label>

              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  useVolumeSpike
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm'
                    : 'bg-[#070A10] border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="checkbox"
                  checked={useVolumeSpike}
                  onChange={e => setUseVolumeSpike(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <div>
                  <span className="font-bold text-xs block text-amber-300">Volume Spike Breakout (&gt;1.5x)</span>
                  <span className="text-[10px] text-slate-300 block">
                    Ensures high institutional volume backing the entry candle.
                  </span>
                </div>
              </label>

              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all sm:col-span-2 ${
                  useSupertrend
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm'
                    : 'bg-[#070A10] border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="checkbox"
                  checked={useSupertrend}
                  onChange={e => setUseSupertrend(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <div>
                  <span className="font-bold text-xs block text-emerald-300">SuperTrend (10, 3) Trailing ATR Filter</span>
                  <span className="text-[10px] text-slate-300 block">
                    Locks in directional trend and prevents counter-trend false breakouts.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Section 3: Risk-to-Reward & Target Calibration */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Target className="w-4 h-4 text-purple-400" />
              <span>3. Risk-to-Reward & Mathematical Targets</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Target Risk/Reward (R:R):
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={riskReward}
                    onChange={e => setRiskReward(parseFloat(e.target.value))}
                    className="glass-input flex-1 py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-emerald-300 font-mono font-extrabold"
                  >
                    <option value="1.5">1 : 1.5 RR</option>
                    <option value="2.0">1 : 2.0 RR</option>
                    <option value="2.5">1 : 2.5 RR</option>
                    <option value="3.0">1 : 3.0 RR</option>
                    <option value="4.0">1 : 4.0 RR</option>
                    <option value="5.0">1 : 5.0 RR (High Target)</option>
                    <option value="10.0">1 : 10.0 RR (Runner)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Stop Loss Distance (%):
                </label>
                <select
                  value={stopLossPercent}
                  onChange={e => setStopLossPercent(parseFloat(e.target.value))}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-rose-300 font-mono font-extrabold"
                >
                  <option value="0.5">0.5% (Tight Scalp)</option>
                  <option value="0.8">0.8% (Recommended)</option>
                  <option value="1.0">1.0% (Standard)</option>
                  <option value="1.5">1.5% (Swing)</option>
                  <option value="2.0">2.0% (Wide Volatility)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-medium block mb-1">
                  Risk Per Trade (% Balance):
                </label>
                <select
                  value={riskPerTrade}
                  onChange={e => setRiskPerTrade(parseFloat(e.target.value))}
                  className="glass-input w-full py-2 px-3 bg-[#070A10] border-white/15 rounded-xl text-white font-mono font-bold"
                >
                  <option value="0.5">0.5% (Ultra Conservative)</option>
                  <option value="1.0">1.0% (Conservative)</option>
                  <option value="1.5">1.5% (Institutional Pro)</option>
                  <option value="2.0">2.0% (Aggressive Cap)</option>
                </select>
              </div>
            </div>

            {/* Target Gain Calculation Preview */}
            <div className="bg-[#070A10] border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between font-mono text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Calculated Target Gain (TP):</span>
                <span className="text-emerald-400 font-extrabold text-sm">
                  +{(stopLossPercent * riskReward).toFixed(1)}% Gain
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">Max Risk Per Trade (SL):</span>
                <span className="text-rose-400 font-extrabold text-sm">
                  -{stopLossPercent}% Loss
                </span>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-xs flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(0,242,157,0.4)] active:scale-95"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>🚀 Save & Deploy to Live Paper Desk</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

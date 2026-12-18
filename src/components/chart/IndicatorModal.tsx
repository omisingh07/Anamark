import React from 'react';
import { useTrading } from '../../context/TradingContext';
import { X, Check } from 'lucide-react';
import type { IndicatorConfig } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const IndicatorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { indicatorConfig, setIndicatorConfig, t } = useTrading();

  if (!isOpen) return null;

  const toggleIndicator = (key: keyof IndicatorConfig) => {
    setIndicatorConfig(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const indicatorList: { key: keyof IndicatorConfig; name: string; category: string; description: string; color: string }[] = [
    { key: 'ema9', name: 'Exponential Moving Average (9)', category: 'Trend', description: 'Ultra-fast momentum indicator for scalping entries', color: 'text-cyan-400' },
    { key: 'ema21', name: 'Exponential Moving Average (21)', category: 'Trend', description: 'Short-term baseline trend filter', color: 'text-emerald-400' },
    { key: 'ema50', name: 'Exponential Moving Average (50)', category: 'Trend', description: 'Medium-term institutional trend line', color: 'text-amber-400' },
    { key: 'ema200', name: 'Exponential Moving Average (200)', category: 'Trend', description: 'Macro bull/bear market dividing baseline', color: 'text-purple-400' },
    { key: 'rsi', name: 'Relative Strength Index (RSI 14)', category: 'Momentum', description: 'Momentum oscillator with 70/30 overbought and oversold thresholds', color: 'text-emerald-400' },
    { key: 'bollinger', name: 'Bollinger Bands (20, 2.0)', category: 'Volatility', description: 'Standard deviation volatility envelopes and mean-reversion zones', color: 'text-amber-400' },
    { key: 'orderBlocks', name: 'Smart Money Order Blocks (OB)', category: 'SMC / Liquidity', description: 'Institutional supply & demand zones before major market displacement', color: 'text-cyan-400' },
    { key: 'fairValueGaps', name: 'Fair Value Gaps (FVG)', category: 'SMC / Liquidity', description: '3-candle liquidity imbalances filled by algorithmic execution', color: 'text-rose-400' },
    { key: 'volumeProfile', name: 'Volume Profile (VPVR)', category: 'Volume', description: 'Horizontal volume distribution across key traded price levels', color: 'text-blue-400' },
    { key: 'supertrend', name: 'Supertrend Multiplier (10, 3)', category: 'Trend', description: 'ATR-based adaptive trailing stop and trend flip signals', color: 'text-emerald-400' },
    { key: 'vwap', name: 'Volume Weighted Average Price (VWAP)', category: 'Volume / Trend', description: 'Benchmark price level based on combined volume and price action', color: 'text-purple-400' },
    { key: 'stochRsi', name: 'Stochastic RSI Oscillator (14, 14, 3, 3)', category: 'Momentum', description: 'High-sensitivity momentum oscillator for precision timing', color: 'text-cyan-400' },
    { key: 'multiTimeframeEma', name: 'Multi-Timeframe EMA Overlay (1D 200 EMA)', category: 'Higher TF Trend', description: 'Project higher timeframe 200 EMA directly onto lower timeframe chart', color: 'text-amber-400' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-[#0C111C] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h3 className="text-lg font-bold text-white font-heading">{t.indicators} & Smart Overlays</h3>
            <p className="text-xs text-slate-400">Toggle institutional technical indicators & smart money concepts</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Indicator List */}
        <div className="p-6 space-y-3 overflow-y-auto flex-1">
          {indicatorList.map(item => {
            const active = indicatorConfig[item.key];
            return (
              <div
                key={item.key}
                onClick={() => toggleIndicator(item.key)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  active
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-[0_0_15px_rgba(0,242,157,0.1)]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${item.color}`}>{item.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-slate-300 font-mono">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>

                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                    active ? 'bg-emerald-400 border-emerald-400 text-black' : 'border-white/20 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#070A10]/50 flex justify-end">
          <button onClick={onClose} className="btn-primary text-xs py-2 px-6">
            Apply Indicators
          </button>
        </div>
      </div>
    </div>
  );
};

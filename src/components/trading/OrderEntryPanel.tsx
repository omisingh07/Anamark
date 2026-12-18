import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import { Sparkles, ArrowUpRight, ArrowDownRight, X, Target, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const OrderEntryPanel: React.FC = () => {
  const { activeAsset, livePrice, executePaperOrder, demoBalance, setOrderPanelOpen, t, theme } = useTrading();
  const isLight = theme === 'light';
  const panelBg = isLight ? '#FFFFFF' : 'rgba(12, 17, 28, 0.95)';
  const panelBorder = isLight ? '#E3E8EF' : 'rgba(255,255,255,0.10)';
  const textPrimary = isLight ? '#0F172A' : '#FFFFFF';

  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [quantity, setQuantity] = useState<number>(0.5);
  const [riskPercent, setRiskPercent] = useState<number>(1.5);
  const [takeProfit, setTakeProfit] = useState<number>(Number((livePrice * 1.025).toFixed(activeAsset.digits)));
  const [stopLoss, setStopLoss] = useState<number>(Number((livePrice * 0.988).toFixed(activeAsset.digits)));

  // Risk reward calculation
  const isBuy = orderSide === 'BUY';
  const rewardDist = isBuy ? takeProfit - livePrice : livePrice - takeProfit;
  const riskDist = isBuy ? livePrice - stopLoss : stopLoss - livePrice;
  const riskRewardRatio = riskDist > 0 ? (rewardDist / riskDist).toFixed(2) : '2.08';
  const estimatedRiskAmount = (demoBalance * (riskPercent / 100)).toFixed(2);
  const estimatedProfitAmount = (parseFloat(estimatedRiskAmount) * Math.max(1, parseFloat(riskRewardRatio))).toFixed(2);

  const handleExecute = () => {
    executePaperOrder(orderSide, quantity, orderType, livePrice, stopLoss, takeProfit);
  };

  return (
    <div className="w-84 h-full backdrop-blur-2xl border-l p-4 flex flex-col justify-between shrink-0 overflow-y-auto select-none shadow-2xl" style={{ backgroundColor: panelBg, borderColor: panelBorder, color: textPrimary }}>
      <div className="space-y-4">
        {/* Panel Header with Close / Collapse Button */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold font-heading" style={{ color: textPrimary }}>{t.orderType}</h2>
              {/* AI Confluence Badge */}
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-bold text-emerald-400 font-mono">
                <Sparkles className="w-2.5 h-2.5 animate-spin" style={{ animationDuration: '6s' }} />
                <span>94/100 BUY</span>
              </span>
            </div>
            <span className="text-[11px] text-slate-300 font-mono">
              Live: <strong className="text-emerald-400">${livePrice.toFixed(activeAsset.digits)}</strong>
            </span>
          </div>
          
          {/* Close / Slide Inside Button */}
          <button
            onClick={() => setOrderPanelOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Close / Hide Order Panel (Shift to 100% Full Chart)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Buy / Sell Action Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#070A10] rounded-xl border border-white/10">
          <button
            onClick={() => {
              setOrderSide('BUY');
              setTakeProfit(Number((livePrice * 1.025).toFixed(activeAsset.digits)));
              setStopLoss(Number((livePrice * 0.988).toFixed(activeAsset.digits)));
            }}
            className={`py-2.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all ${
              orderSide === 'BUY'
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 shadow-[0_0_20px_rgba(0,242,157,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            {t.buy} / Long
          </button>

          <button
            onClick={() => {
              setOrderSide('SELL');
              setTakeProfit(Number((livePrice * 0.975).toFixed(activeAsset.digits)));
              setStopLoss(Number((livePrice * 1.012).toFixed(activeAsset.digits)));
            }}
            className={`py-2.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all ${
              orderSide === 'SELL'
                ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-[0_0_20px_rgba(255,59,105,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ArrowDownRight className="w-4 h-4" />
            {t.sell} / Short
          </button>
        </div>

        {/* Order Execution Type */}
        <div className="flex rounded-xl bg-[#070A10] p-1 border border-white/10 text-xs">
          <button
            onClick={() => setOrderType('MARKET')}
            className={`flex-1 py-1.5 rounded-lg font-bold text-center transition-all ${
              orderType === 'MARKET' ? 'bg-white/15 text-white font-extrabold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.market} Execution
          </button>
          <button
            onClick={() => setOrderType('LIMIT')}
            className={`flex-1 py-1.5 rounded-lg font-bold text-center transition-all ${
              orderType === 'LIMIT' ? 'bg-white/15 text-white font-extrabold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.limit} Order
          </button>
        </div>

        {/* Quantity / Lot Size */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-bold">Position Size (Units):</span>
            <span className="font-mono text-emerald-400 font-bold">
              {(quantity * livePrice).toFixed(2)} USD
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="10"
              value={quantity}
              onChange={e => setQuantity(parseFloat(e.target.value) || 0.1)}
              style={{ backgroundColor: '#070A10', color: '#FFFFFF' }}
              className="w-full bg-[#070A10] border border-white/20 rounded-xl px-3 py-2 text-white font-mono font-bold text-sm focus:border-emerald-500 outline-none"
            />
            <div className="flex items-center gap-1 text-[11px] font-mono">
              {[0.1, 0.5, 1, 2.5].map(q => (
                <button
                  key={q}
                  onClick={() => setQuantity(q)}
                  className={`px-2 py-1.5 rounded-lg border transition-colors font-bold ${
                    quantity === q
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Account Risk Cap */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-bold">Account Risk Cap:</span>
            <span className="font-mono text-cyan-400 font-bold">{riskPercent}% of Balance</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
            {[0.5, 1, 1.5, 2].map(r => (
              <button
                key={r}
                onClick={() => setRiskPercent(r)}
                className={`py-1.5 rounded-lg border transition-colors font-bold ${
                  riskPercent === r
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {/* Stop Loss Input */}
        <div className="space-y-1.5 bg-[#1F0A10] p-3 rounded-2xl border border-rose-500/40 shadow-[0_0_15px_rgba(255,59,105,0.15)]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-rose-300 font-extrabold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>{t.stopLoss}</span>
            </span>
            <span className="font-mono text-rose-400 font-extrabold">-${estimatedRiskAmount} ({riskPercent}%)</span>
          </div>
          <input
            type="number"
            step={activeAsset.digits === 3 ? '0.1' : activeAsset.digits === 4 ? '0.0001' : '1'}
            value={stopLoss}
            onChange={e => setStopLoss(parseFloat(e.target.value) || 0)}
            style={{ backgroundColor: '#070A10', color: '#FF3B69' }}
            className="w-full bg-[#070A10] border border-rose-500/50 rounded-xl px-3 py-2 text-rose-400 font-mono font-extrabold text-sm focus:border-rose-400 outline-none"
          />
        </div>

        {/* Take Profit Input */}
        <div className="space-y-1.5 bg-[#051A14] p-3 rounded-2xl border border-emerald-500/40 shadow-[0_0_15px_rgba(0,242,157,0.15)]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-300 font-extrabold flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.takeProfit}</span>
            </span>
            <span className="font-mono text-emerald-400 font-extrabold">+${estimatedProfitAmount}</span>
          </div>
          <input
            type="number"
            step={activeAsset.digits === 3 ? '0.1' : activeAsset.digits === 4 ? '0.0001' : '1'}
            value={takeProfit}
            onChange={e => setTakeProfit(parseFloat(e.target.value) || 0)}
            style={{ backgroundColor: '#070A10', color: '#00F29D' }}
            className="w-full bg-[#070A10] border border-emerald-500/50 rounded-xl px-3 py-2 text-emerald-400 font-mono font-extrabold text-sm focus:border-emerald-400 outline-none"
          />
        </div>

        {/* Risk / Reward Metrics */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#070A10] border border-white/10 text-xs font-mono">
          <span className="text-slate-400 flex items-center gap-1.5">
            <span className="font-semibold">{t.riskReward}</span>
          </span>
          <span className="font-extrabold text-cyan-400">1 : {riskRewardRatio}</span>
        </div>
      </div>

      {/* Main Execute Button */}
      <button
        onClick={handleExecute}
        className={`w-full py-3.5 rounded-2xl font-extrabold text-sm transition-all shadow-2xl flex items-center justify-center gap-2 mt-4 ${
          orderSide === 'BUY'
            ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_25px_rgba(0,242,157,0.5)]'
            : 'bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_25px_rgba(255,59,105,0.5)]'
        }`}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Execute Virtual Order ({activeAsset.symbol})</span>
      </button>
    </div>
  );
};

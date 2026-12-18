import React, { useState } from 'react';
import { X, Webhook, Play, CheckCircle2, Copy, Check } from 'lucide-react';
import type { Strategy, Asset } from '../../types';

interface WebhookSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  strategy?: Strategy;
  asset: Asset;
  onTriggerExecution: (side: 'BUY' | 'SELL', qty: number) => void;
}

export const WebhookSimulatorModal: React.FC<WebhookSimulatorModalProps> = ({
  isOpen,
  onClose,
  strategy,
  asset,
  onTriggerExecution
}) => {
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [executedStatus, setExecutedStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const webhookUrl = 'https://api.anamark.io/v1/webhook/paper_execution_v1';
  const jsonPayload = JSON.stringify(
    {
      secret_key: 'sm_live_sec_9941a82',
      action: 'BUY',
      symbol: asset.symbol,
      quantity: 0.1,
      strategy_id: strategy?.id || 'strat_preset_rsi',
      trigger_price: asset.price,
      timestamp: Date.now()
    },
    null,
    2
  );

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(jsonPayload);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleSimulateWebhook = (side: 'BUY' | 'SELL') => {
    onTriggerExecution(side, 0.1);
    setExecutedStatus(`Successfully received ${side} signal for ${asset.symbol}! Paper order executed.`);
    setTimeout(() => setExecutedStatus(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-[var(--border)]"
        style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-black/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Webhook className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">TradingView Webhook Execution Simulator</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Connect external TradingView alerts directly to paper & live broker execution
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-[var(--text-secondary)]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Webhook Endpoint URL */}
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-1.5">
              Webhook Endpoint URL
            </label>
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={webhookUrl}
                className="flex-1 px-3 py-2 text-xs font-mono rounded-xl bg-black/30 border border-[var(--border)] text-purple-300"
              />
              <button
                onClick={handleCopyUrl}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[var(--bg-tertiary)] hover:bg-white/15 flex items-center gap-1.5 transition-colors"
              >
                {copiedUrl ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedUrl ? 'Copied' : 'Copy URL'}
              </button>
            </div>
          </div>

          {/* JSON Alert Payload */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                TradingView Alert Message Body (JSON)
              </label>
              <button
                onClick={handleCopyPayload}
                className="text-xs text-purple-400 hover:underline flex items-center gap-1 font-medium"
              >
                {copiedPayload ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPayload ? 'Copied!' : 'Copy Payload'}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#0d1117] border border-[var(--border)] font-mono text-xs text-purple-200 overflow-x-auto">
              {jsonPayload}
            </pre>
          </div>

          {/* Execution Simulator Trigger Buttons */}
          <div className="pt-2">
            <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
              Test Webhook Trigger In Real-Time
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSimulateWebhook('BUY')}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                Simulate Webhook BUY Signal
              </button>
              <button
                onClick={() => handleSimulateWebhook('SELL')}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-rose-500/20 transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                Simulate Webhook SELL Signal
              </button>
            </div>
          </div>

          {/* Feedback banner */}
          {executedStatus && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{executedStatus}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Download,
  Code2,
  Terminal,
  Cpu,
  Zap,
  Webhook,
  Activity,
  Sliders,
  FileCode
} from 'lucide-react';
import type { Strategy } from '../../types';
import {
  generatePineScript,
  generateMQL5,
  generatePythonCode,
  generatePythonCCXT,
  generateCTraderBot,
  generateWebhookPayload
} from '../../engine/codeGenerator';

interface StrategyCodeExportModalProps {
  strategy: Strategy;
  isOpen: boolean;
  onClose: () => void;
}

type SupportedExportLang = 'PINE' | 'PYTHON_CCXT' | 'PYTHON_BACKTEST' | 'CTRADER' | 'MQL5' | 'WEBHOOK_JSON';

export const StrategyCodeExportModal: React.FC<StrategyCodeExportModalProps> = ({
  strategy,
  isOpen,
  onClose
}) => {
  const [activeLang, setActiveLang] = useState<SupportedExportLang>('PINE');
  const [copied, setCopied] = useState(false);
  const [enableTrailingStop, setEnableTrailingStop] = useState(true);
  const [enableWebhookAlerts, setEnableWebhookAlerts] = useState(true);
  const [selectedExchange, setSelectedExchange] = useState<'binance' | 'bybit' | 'okx' | 'coinbase'>('binance');

  if (!isOpen) return null;

  let codeText = '';
  let filename = '';
  const cleanBaseName = strategy.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();

  switch (activeLang) {
    case 'PINE':
      codeText = generatePineScript(strategy, {
        enableTrailingStop,
        enableWebhookAlerts
      });
      filename = `${cleanBaseName}_pine_v5.ps5`;
      break;

    case 'PYTHON_CCXT':
      codeText = generatePythonCCXT(strategy, {
        exchange: selectedExchange
      });
      filename = `${cleanBaseName}_ccxt_bot.py`;
      break;

    case 'PYTHON_BACKTEST':
      codeText = generatePythonCode(strategy);
      filename = `${cleanBaseName}_backtrader.py`;
      break;

    case 'CTRADER':
      codeText = generateCTraderBot(strategy);
      filename = `${strategy.name.replace(/[^a-zA-Z0-9]/g, '') || 'SanamarkBot'}.cs`;
      break;

    case 'MQL5':
      codeText = generateMQL5(strategy);
      filename = `${cleanBaseName}_ea.mq5`;
      break;

    case 'WEBHOOK_JSON':
      codeText = generateWebhookPayload(strategy);
      filename = `${cleanBaseName}_webhook.json`;
      break;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([codeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs: { id: SupportedExportLang; label: string; icon: React.ReactNode; color: string; badge: string }[] = [
    { id: 'PINE', label: 'Pine Script v5', icon: <Code2 className="w-4 h-4" />, color: '#3B82F6', badge: 'TradingView' },
    { id: 'PYTHON_CCXT', label: 'Python Live Bot', icon: <Activity className="w-4 h-4" />, color: '#10B981', badge: 'CCXT Async' },
    { id: 'PYTHON_BACKTEST', label: 'Backtrader / vbt', icon: <Terminal className="w-4 h-4" />, color: '#8B5CF6', badge: 'Quant' },
    { id: 'CTRADER', label: 'cTrader Automate', icon: <FileCode className="w-4 h-4" />, color: '#EC4899', badge: 'C# .NET' },
    { id: 'MQL5', label: 'MetaTrader 5', icon: <Cpu className="w-4 h-4" />, color: '#06B6D4', badge: 'MQL5 EA' },
    { id: 'WEBHOOK_JSON', label: 'Webhook Alert', icon: <Webhook className="w-4 h-4" />, color: '#F59E0B', badge: 'JSON' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-5xl rounded-2xl flex flex-col max-h-[92vh] overflow-hidden shadow-2xl border border-[var(--border)]"
        style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-black/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">Strategy Code Exporter &amp; Bot Generator</h3>
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Production-Ready
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Compiled strategy <span className="font-semibold text-blue-400">{strategy.name}</span> into native language formats.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-[var(--text-secondary)] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-[var(--border)] bg-black/10 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeLang === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveLang(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-white'
                }`}
                style={{
                  backgroundColor: isActive ? tab.color : undefined,
                  boxShadow: isActive ? `0 4px 14px ${tab.color}40` : undefined
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/30 font-mono font-normal opacity-90">
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Options & Action Bar */}
        <div className="flex flex-wrap items-center justify-between px-6 py-2.5 border-b border-[var(--border)] bg-black/20 text-xs gap-3">
          {/* Contextual Options based on tab */}
          <div className="flex items-center gap-4">
            {activeLang === 'PINE' && (
              <>
                <label className="flex items-center gap-2 cursor-pointer select-none text-[var(--text-secondary)] hover:text-white">
                  <input
                    type="checkbox"
                    checked={enableTrailingStop}
                    onChange={(e) => setEnableTrailingStop(e.target.checked)}
                    className="rounded border-[var(--border)] text-blue-500 focus:ring-0"
                  />
                  <span>ATR Trailing Stop</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none text-[var(--text-secondary)] hover:text-white">
                  <input
                    type="checkbox"
                    checked={enableWebhookAlerts}
                    onChange={(e) => setEnableWebhookAlerts(e.target.checked)}
                    className="rounded border-[var(--border)] text-blue-500 focus:ring-0"
                  />
                  <span>Webhook Alert Triggers</span>
                </label>
              </>
            )}

            {activeLang === 'PYTHON_CCXT' && (
              <div className="flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[var(--text-secondary)]">Exchange:</span>
                <select
                  value={selectedExchange}
                  onChange={(e) => setSelectedExchange(e.target.value as any)}
                  className="bg-[var(--bg-tertiary)] border border-[var(--border)] rounded px-2 py-1 text-xs text-white outline-none cursor-pointer"
                >
                  <option value="binance">Binance Futures</option>
                  <option value="bybit">Bybit Derivatives</option>
                  <option value="okx">OKX</option>
                  <option value="coinbase">Coinbase Pro</option>
                </select>
              </div>
            )}

            {(activeLang === 'MQL5' || activeLang === 'CTRADER') && (
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Forex &amp; CFD Broker Ready (Auto Lot Sizing &amp; Pip Bracket Calculation)</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Code'}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all"
            >
              <Download className="w-4 h-4" />
              Download .{filename.split('.').pop()}
            </button>
          </div>
        </div>

        {/* Code Editor Container */}
        <div className="flex-1 overflow-auto p-4 bg-[#0a0d14] font-mono text-xs text-gray-200">
          <pre className="leading-relaxed">
            {codeText.split('\n').map((line, idx) => (
              <div key={idx} className="flex hover:bg-white/5 px-2 py-0.5 rounded">
                <span className="w-10 select-none text-gray-600 text-right pr-4 shrink-0 font-mono text-[11px]">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </pre>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 border-t border-[var(--border)] bg-black/20 flex flex-wrap items-center justify-between text-xs text-[var(--text-secondary)] gap-2">
          <div className="flex items-center gap-2">
            <span>Target Output File:</span>
            <code className="text-blue-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              {filename}
            </code>
          </div>
          <span>Fully compliant with TradingView v5 / CCXT Async / cTrader API / MetaTrader 5 Standards</span>
        </div>
      </div>
    </div>
  );
};

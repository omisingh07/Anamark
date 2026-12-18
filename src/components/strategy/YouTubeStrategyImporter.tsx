import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  POPULAR_YOUTUBE_STRATEGIES,
  extractStrategyFromYouTube
} from '../../engine/aiStrategyEngine';
import type { YouTubeStrategyAnalysis, Strategy } from '../../types';
import {
  Video,
  Sparkles,
  Play,
  CheckCircle,
  Shield,
  Clock,
  Layers,
  ArrowRight,
  Flame,
  CheckCircle2
} from 'lucide-react';

export const YouTubeStrategyImporter: React.FC = () => {
  const { addStrategy, runStrategyBacktest, setActiveTab, setActiveAsset, t, theme } = useTrading();
  const isLight = theme === 'light';
  const bgPrimary = isLight ? '#F6F8FA' : '#070A10';
  const bgCard = isLight ? '#FFFFFF' : '#11141A';
  const bgSubCard = isLight ? '#F8FAFC' : '#0C111C';
  const border = isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.12)';
  const textPrimary = isLight ? '#0F172A' : '#F8FAFC';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#64748B';

  const [urlInput, setUrlInput] = useState<string>('https://youtu.be/qXQbWGzKovQ?si=kC3Tgy44K_Ae0ldU');
  const [selectedAssetSymbol, setSelectedAssetSymbol] = useState<string>('BTC/USD');
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<YouTubeStrategyAnalysis>(() =>
    extractStrategyFromYouTube('https://youtu.be/qXQbWGzKovQ?si=kC3Tgy44K_Ae0ldU', 'BTC/USD')
  );
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleExtract = (urlToUse?: string, forcedAsset?: string) => {
    const targetUrl = urlToUse || urlInput;
    const targetAsset = forcedAsset || selectedAssetSymbol;
    setIsExtracting(true);
    setTimeout(() => {
      const result = extractStrategyFromYouTube(targetUrl, targetAsset);
      setAnalysis(result);
      setIsExtracting(false);
      setSuccessToast(`Extracted rules from "${result.videoTitle}"!`);
      setTimeout(() => setSuccessToast(null), 4000);
    }, 400);
  };

  const handleSelectPresetVideo = (preset: YouTubeStrategyAnalysis) => {
    setUrlInput(preset.url);
    setAnalysis(preset);
    if (preset.extractedStrategy.recommendedAssetClass === 'CRYPTO') {
      setSelectedAssetSymbol('BTC/USD');
    } else if (preset.extractedStrategy.recommendedAssetClass === 'COMMODITIES') {
      setSelectedAssetSymbol('XAU/USD');
    } else if (preset.extractedStrategy.recommendedAssetClass === 'FOREX') {
      setSelectedAssetSymbol('EUR/USD');
    } else {
      setSelectedAssetSymbol('NVDA');
    }
    setSuccessToast(`Selected "${preset.videoTitle}"! Click "1-Click Import & Backtest" to run.`);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const handleAssetSelect = (sym: string) => {
    setSelectedAssetSymbol(sym);
    handleExtract(urlInput, sym);
  };

  const handleImportAndBacktest = () => {
    const ext = analysis.extractedStrategy;
    const fullStrategy: Strategy = {
      id: `yt_${Date.now()}`,
      name: ext.name,
      description: ext.summary,
      timeframe: ext.recommendedTimeframe,
      assetClass: ext.recommendedAssetClass,
      targetSymbols: [selectedAssetSymbol],
      rules: ext.entryRulesLong.map((r, i) => ({
        id: `r_${i}`,
        type: 'ENTRY_LONG',
        indicatorA: 'PRICE',
        operator: 'CROSSES_ABOVE',
        indicatorB: 'MA',
        timeframe: ext.recommendedTimeframe,
        description: r
      })),
      riskPerTradePercent: 1.5,
      riskRewardRatio: 2.0,
      stopLossAtrMultiplier: 1.5,
      sessionFilter: 'ANY',
      source: 'YOUTUBE_IMPORT',
      createdAt: Date.now(),
      author: 'YouTube AI Extractor',
      winRateEstimate: parseInt(ext.claimedWinRate) || 72
    };

    addStrategy(fullStrategy);

    if (ext.recommendedAssetClass === 'CRYPTO') {
      setActiveAsset({
        symbol: 'BTC/USD',
        name: 'Bitcoin',
        category: 'CRYPTO',
        price: 65239.19,
        change24h: 2.45,
        high24h: 66100,
        low24h: 64100,
        volume24h: '$32.4B',
        digits: 2,
        sparkline: [64100, 64800, 65239],
        icon: '₿'
      });
    } else if (ext.recommendedAssetClass === 'COMMODITIES') {
      setActiveAsset({
        symbol: 'XAU/USD',
        name: 'Gold Spot',
        category: 'COMMODITIES',
        price: 2435.50,
        change24h: 0.85,
        high24h: 2442,
        low24h: 2420,
        volume24h: '$18.2B',
        digits: 2,
        sparkline: [2420, 2430, 2435],
        icon: '🥇'
      });
    }

    runStrategyBacktest(fullStrategy);
    setActiveTab('BACKTEST');
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-6 select-none" style={{ backgroundColor: bgPrimary, color: textPrimary }}>
      {/* Success Notification Banner */}
      {successToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-500 flex items-center justify-between shadow-lg animate-in fade-in duration-200">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>{successToast}</span>
          </div>
          <span className="text-xs font-mono font-bold">Opening Quantitative Backtest...</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5" style={{ borderBottom: `1px solid ${border}` }}>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading" style={{ color: textPrimary }}>{t.youtubeImporterTitle || 'YouTube Strategy AI Extractor'}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-500 border border-rose-500/40">
              AI Video-to-Code Pipeline
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: textSecondary }}>
            Convert any YouTube trading tutorial or backtesting video into executable, backtestable quant strategies for <strong className="text-emerald-500 font-mono">Bitcoin (BTC/USD)</strong>, Gold &amp; Forex.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleImportAndBacktest}
            className="btn-primary text-xs py-2.5 px-6 font-bold flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>1-Click Import &amp; Backtest</span>
          </button>
        </div>
      </div>

      {/* URL Input Bar & Asset Selector */}
      <div className="p-5 space-y-4 rounded-2xl border" style={{ backgroundColor: bgCard, borderColor: isLight ? 'rgba(239, 91, 103, 0.4)' : 'rgba(239, 91, 103, 0.3)', boxShadow: isLight ? '0 2px 8px rgba(15, 23, 42, 0.04)' : 'none' }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: textPrimary }}>
            <Video className="w-4 h-4 text-rose-500" />
            <span>Enter YouTube Video URL or Select a Strategy Below</span>
          </label>

          {/* Quick Target Asset Pill Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl border text-xs font-mono font-bold" style={{ backgroundColor: bgSubCard, borderColor: border }}>
            {[
              { sym: 'BTC/USD', label: '🪙 Bitcoin (BTC/USD)' },
              { sym: 'XAU/USD', label: '🥇 Gold (XAU/USD)' },
              { sym: 'ETH/USD', label: '💎 Ethereum' },
              { sym: 'EUR/USD', label: '💶 Forex' }
            ].map(a => (
              <button
                key={a.sym}
                onClick={() => handleAssetSelect(a.sym)}
                style={{
                  backgroundColor: selectedAssetSymbol === a.sym ? (isLight ? 'rgba(0, 200, 150, 0.15)' : '#052E16') : 'transparent',
                  color: selectedAssetSymbol === a.sym ? (isLight ? '#00A876' : '#00F29D') : textMuted,
                  borderColor: selectedAssetSymbol === a.sym ? '#00C896' : 'transparent'
                }}
                className="px-2.5 py-1 rounded-lg border transition-all"
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            placeholder="https://youtu.be/... or https://www.youtube.com/watch?v=..."
            className="flex-1 text-xs py-2.5 px-3 font-mono rounded-xl outline-none"
            style={{ backgroundColor: bgSubCard, border: `1px solid ${border}`, color: textPrimary }}
          />
          <button
            onClick={() => handleExtract()}
            disabled={isExtracting}
            className="btn-crimson text-xs py-2.5 px-6 font-semibold flex items-center justify-center gap-2"
          >
            <Sparkles className={`w-4 h-4 ${isExtracting ? 'animate-spin' : ''}`} />
            <span>{isExtracting ? 'Synthesizing Bitcoin Video...' : 'Extract Rules with AI'}</span>
          </button>
        </div>
      </div>

      {/* Featured Video Masterclasses */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: textSecondary }}>
            <Flame className="w-4 h-4 text-amber-500" />
            <span>Featured YouTube Trading Masterclasses (1-Click AI Extract)</span>
          </span>
          <span className="text-[11px] text-emerald-500 font-mono font-bold">Bitcoin (BTC/USD) &amp; Gold Ready</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_YOUTUBE_STRATEGIES.map((preset, idx) => {
            const isSelected = preset.url === urlInput || (analysis && analysis.url === preset.url);
            return (
              <div
                key={idx}
                onClick={() => handleSelectPresetVideo(preset)}
                className={`rounded-2xl border p-3.5 cursor-pointer transition-all space-y-2.5 ${
                  isSelected
                    ? 'border-l-4'
                    : ''
                }`}
                style={{
                  backgroundColor: isSelected
                    ? (isLight ? 'rgba(0, 200, 150, 0.08)' : 'rgba(0, 242, 157, 0.15)')
                    : bgCard,
                  borderColor: isSelected ? '#00C896' : border,
                  boxShadow: isLight ? '0 2px 8px rgba(15, 23, 42, 0.04)' : 'none'
                }}
              >
                <div className="relative rounded-xl overflow-hidden aspect-video" style={{ backgroundColor: bgSubCard }}>
                  <img
                    src={preset.thumbnailUrl}
                    alt={preset.videoTitle}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                    {preset.duration}
                  </span>
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-emerald-500 text-[9px] font-bold text-black uppercase">
                    {preset.extractedStrategy.recommendedAssetClass}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold line-clamp-2" style={{ color: textPrimary }}>{preset.videoTitle}</h4>
                  <p className="text-[10px] mt-1" style={{ color: textSecondary }}>{preset.channelName}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono pt-1" style={{ borderTop: `1px solid ${border}` }}>
                  <span className="text-emerald-500 font-bold">Win Rate: {preset.extractedStrategy.claimedWinRate}</span>
                  <span style={{ color: textMuted }}>{preset.extractedStrategy.recommendedTimeframe}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extracted Strategy Blueprint Card */}
      <div className="p-6 space-y-6 rounded-2xl border" style={{ backgroundColor: bgCard, borderColor: isLight ? '#00C896' : 'rgba(0, 242, 157, 0.4)', boxShadow: isLight ? '0 4px 16px rgba(0, 200, 150, 0.08)' : 'none' }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4" style={{ borderBottom: `1px solid ${border}` }}>
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-500 border border-emerald-500/40">
              AI Quantitative Strategy Extraction Blueprint
            </span>
            <h3 className="text-xl font-bold font-heading" style={{ color: textPrimary }}>{analysis.extractedStrategy.name}</h3>
            <p className="text-xs max-w-2xl" style={{ color: textSecondary }}>{analysis.extractedStrategy.summary}</p>
          </div>

          <button
            onClick={handleImportAndBacktest}
            className="btn-primary text-xs py-2.5 px-6 shrink-0 flex items-center gap-2 font-bold"
          >
            <span>Deploy to Backtester &amp; Run ({selectedAssetSymbol})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
            <span className="text-[10px] block uppercase font-sans font-semibold" style={{ color: textMuted }}>Target Asset</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" />
              {selectedAssetSymbol} ({analysis.extractedStrategy.recommendedAssetClass})
            </span>
          </div>

          <div className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
            <span className="text-[10px] block uppercase font-sans font-semibold" style={{ color: textMuted }}>Timeframe</span>
            <span className="text-cyan-500 font-bold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {analysis.extractedStrategy.recommendedTimeframe}
            </span>
          </div>

          <div className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
            <span className="text-[10px] block uppercase font-sans font-semibold" style={{ color: textMuted }}>Claimed Win Rate</span>
            <span className="text-emerald-500 font-bold">{analysis.extractedStrategy.claimedWinRate}</span>
          </div>

          <div className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: bgSubCard, borderColor: border }}>
            <span className="text-[10px] block uppercase font-sans font-semibold" style={{ color: textMuted }}>Difficulty Level</span>
            <span className="text-amber-500 font-bold">{analysis.extractedStrategy.difficulty}</span>
          </div>
        </div>

        {/* Quantitative Rules Extraction Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Long Entry Triggers */}
          <div className="p-5 rounded-xl border space-y-3" style={{ backgroundColor: bgSubCard, borderColor: isLight ? 'rgba(0,200,150,0.3)' : 'rgba(0, 242, 157, 0.4)' }}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Bullish Long Entry Conditions</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              {analysis.extractedStrategy.entryRulesLong.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5" style={{ color: textSecondary }}>
                  <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-[10px] font-bold font-mono mt-0.5 shrink-0 border border-emerald-500/30">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risk Management & TP/SL */}
          <div className="p-5 rounded-xl border space-y-3" style={{ backgroundColor: bgSubCard, borderColor: isLight ? 'rgba(6, 182, 212, 0.3)' : 'rgba(0, 229, 255, 0.4)' }}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-500 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Stop Loss &amp; Risk Discipline</span>
            </h4>
            <div className="space-y-2.5 text-xs" style={{ color: textSecondary }}>
              <p>
                <strong className="text-rose-500 font-mono">Stop Loss: </strong>
                {analysis.extractedStrategy.stopLossRule}
              </p>
              <p>
                <strong className="text-emerald-500 font-mono">Take Profit: </strong>
                {analysis.extractedStrategy.takeProfitRule}
              </p>
              <p>
                <strong className="text-cyan-500 font-mono">Risk Guidelines: </strong>
                {analysis.extractedStrategy.riskManagementNotes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useTrading } from '../../context/TradingContext';
import { generateAIDecisionExplanation } from '../../engine/aiStrategyEngine';
import type { Timeframe } from '../../types';
import {
  Zap,
  Target,
  ShieldAlert,
  Info,
  CheckCircle2,
  Maximize2,
  Minimize2,
  X,
  Eye
} from 'lucide-react';

// Verified 100% Active Freely Embeddable Tickers on TradingView Widgets
const tvSymbolMap: Record<string, string> = {
  'BTC/USD': 'BINANCE:BTCUSDT',
  'ETH/USD': 'BINANCE:ETHUSDT',
  'SOL/USD': 'BINANCE:SOLUSDT',
  'XRP/USD': 'BINANCE:XRPUSDT',
  'XRP': 'BINANCE:XRPUSDT',
  'ARC/USD': 'MEXC:ARCUSDT',
  'ARC': 'MEXC:ARCUSDT',
  'DOGE/USD': 'BINANCE:DOGEUSDT',
  'BNB/USD': 'BINANCE:BNBUSDT',
  'ADA/USD': 'BINANCE:ADAUSDT',
  'AVAX/USD': 'BINANCE:AVAXUSDT',
  'LINK/USD': 'BINANCE:LINKUSDT',
  'NEAR/USD': 'BINANCE:NEARUSDT',
  'SUI/USD': 'BINANCE:SUIUSDT',
  'PEPE/USD': 'BINANCE:PEPEUSDT',
  'SHIB/USD': 'BINANCE:SHIBUSDT',
  'XAU/USD': 'OANDA:XAUUSD',
  'XAG/USD': 'OANDA:XAGUSD',
  'USOIL': 'TVC:USOIL',
  'EUR/USD': 'FX:EURUSD',
  'GBP/USD': 'FX:GBPUSD',
  'USD/JPY': 'FX:USDJPY',
  'NVDA': 'NASDAQ:NVDA',
  'TSLA': 'NASDAQ:TSLA',
  'AAPL': 'NASDAQ:AAPL',
  'MSFT': 'NASDAQ:MSFT',
  'SPX': 'FOREXCOM:SPXUSD',
  'NIFTY 50': 'OANDA:IN50USD',
  'BANK NIFTY': 'PEPPERSTONE:IN50',
  'SENSEX': 'BSE:SENSEX',
  'RELIANCE': 'NSE:RELIANCE',
  'TCS': 'NSE:TCS',
  'HDFCBANK': 'NSE:HDFCBANK',
  'INFY': 'NSE:INFY',
  'TATAMOTORS': 'NSE:TATAMOTORS'
};

const resolveTradingViewSymbol = (symbol: string): string => {
  if (tvSymbolMap[symbol]) return tvSymbolMap[symbol];
  const clean = symbol.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (tvSymbolMap[clean]) return tvSymbolMap[clean];

  if (clean.includes('ARC')) return 'MEXC:ARCUSDT';
  if (clean.includes('XAU') || clean.includes('GOLD')) return 'OANDA:XAUUSD';
  if (clean.includes('XAG') || clean.includes('SILVER')) return 'OANDA:XAGUSD';
  if (clean.includes('IN50') || clean.includes('NIFTY')) return 'OANDA:IN50USD';
  if (clean.includes('BANK')) return 'PEPPERSTONE:IN50';

  if (clean.endsWith('USDT')) return `BINANCE:${clean}`;
  if (clean.endsWith('USD')) return `BINANCE:${clean}T`;
  return `BINANCE:${clean}USDT`;
};

const tfToIntervalMap: Record<Timeframe, string> = {
  '1m': '1',
  '5m': '5',
  '15m': '15',
  '1h': '60',
  '4h': '240',
  '1D': 'D'
};

export const TradingChart: React.FC = () => {
  const {
    activeAsset,
    timeframe,
    positions,
    closePosition,
    setAiDecisionModal,
    theme
  } = useTrading();

  const isLight = theme === 'light';
  const iframeRef = React.useRef<HTMLIFrameElement>(null);
  const [iframeLoaded, setIframeLoaded] = React.useState(false);
  const [iframeError, setIframeError] = React.useState(false);

  // Detect if asset dropdown is open (set by Navbar via data attribute on root)
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  React.useEffect(() => {
    const observer = new MutationObserver(() => {
      setDropdownOpen(document.documentElement.hasAttribute('data-asset-dropdown-open'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-asset-dropdown-open'] });
    return () => observer.disconnect();
  }, []);

  // Reset loaded state when symbol or theme changes
  React.useEffect(() => {
    setIframeLoaded(false);
    setIframeError(false);
  }, [activeAsset.symbol, theme]);

  // Exact Dynamic TradingView symbol mapping
  const currentTvSymbol = resolveTradingViewSymbol(activeAsset.symbol);
  const currentInterval = tfToIntervalMap[timeframe] || '15';

  // Active positions for the currently selected asset
  const activeAssetPositions = positions.filter(p => p.symbol === activeAsset.symbol);

  const currentPos = activeAssetPositions[0];
  const displayTP = currentPos?.takeProfit || (currentPos ? currentPos.entryPrice * 1.025 : 0);
  const displaySL = currentPos?.stopLoss || (currentPos ? currentPos.entryPrice * 0.99 : 0);

  // Pure Direct Embed URL with Dynamic Light/Dark Theme Styling
  const tvBgColor = isLight ? '%23FFFFFF' : '%2306090F';
  const tvGridColor = isLight ? 'rgba(0%2C+0%2C+0%2C+0.06)' : 'rgba(255%2C+255%2C+255%2C+0.04)';
  const tvTextColor = isLight ? '%23475569' : '%2394A3B8';
  const tvTheme = isLight ? 'light' : 'dark';
  const tvToolbarBg = isLight ? 'FFFFFF' : '0C111C';

  const tvEmbedUrl = `https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(
    currentTvSymbol
  )}&interval=${encodeURIComponent(
    currentInterval
  )}&symboledit=1&saveimage=1&toolbarbg=${tvToolbarBg}&theme=${tvTheme}&style=1&timezone=Asia%2FKolkata&overrides=%7B%22paneProperties.background%22%3A%22${tvBgColor}%22%2C%22paneProperties.backgroundType%22%3A%22solid%22%2C%22paneProperties.vertGridProperties.color%22%3A%22${tvGridColor}%22%2C%22paneProperties.horzGridProperties.color%22%3A%22${tvGridColor}%22%2C%22scalesProperties.textColor%22%3A%22${tvTextColor}%22%2C%22mainSeriesProperties.candleStyle.upColor%22%3A%22%2318B981%22%2C%22mainSeriesProperties.candleStyle.downColor%22%3A%22%23EF5B67%22%2C%22mainSeriesProperties.candleStyle.wickUpColor%22%3A%22%2318B981%22%2C%22mainSeriesProperties.candleStyle.wickDownColor%22%3A%22%23EF5B67%22%2C%22mainSeriesProperties.candleStyle.borderUpColor%22%3A%22%2318B981%22%2C%22mainSeriesProperties.candleStyle.borderDownColor%22%3A%22%23EF5B67%22%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=localhost&utm_medium=widget&utm_campaign=chart`;

  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(false);
  const [overlayDismissed, setOverlayDismissed] = React.useState<boolean>(false);

  React.useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleChartFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      setIsFullscreen(false);
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div
      className={isFullscreen ? 'fixed inset-0 z-[9999] w-screen h-screen m-0 p-0 overflow-hidden bg-black' : 'w-full h-full m-0 p-0 relative overflow-hidden flex flex-col'}
      style={{
        width: isFullscreen ? '100vw' : '100%',
        height: isFullscreen ? '100vh' : '100%',
        position: isFullscreen ? 'fixed' : 'relative',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: isFullscreen ? 9999 : undefined,
        overflow: 'hidden',
        userSelect: 'none',
        backgroundColor: 'var(--bg-primary)'
      }}
    >
      {/* Main Chart */}
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>

        {/* Loading Skeleton — shown while iframe loads */}
        {!iframeLoaded && !iframeError && (
          <div
            style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: isLight ? '#F1F5F9' : '#06090F',
              zIndex: 10, gap: 16
            }}
          >
            {/* Skeleton bars */}
            <div style={{ width: '80%', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[90, 60, 75, 50, 80, 55, 70].map((w, i) => (
                <div key={i} style={{
                  height: 18,
                  width: `${w}%`,
                  borderRadius: 6,
                  background: isLight
                    ? 'linear-gradient(90deg, #E2E8F0 25%, #CBD5E1 50%, #E2E8F0 75%)'
                    : 'linear-gradient(90deg, #0F172A 25%, #1E293B 50%, #0F172A 75%)',
                  backgroundSize: '200% 100%',
                  animation: `shimmer 1.5s infinite ${i * 0.1}s`
                }} />
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
              <div style={{
                width: 22, height: 22, border: '3px solid #10B981',
                borderTopColor: 'transparent', borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              <span style={{ color: isLight ? '#64748B' : '#94A3B8', fontSize: 13, fontWeight: 600 }}>
                Loading {activeAsset.symbol} Chart…
              </span>
            </div>
          </div>
        )}

        {/* Error state */}
        {iframeError && (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            background: isLight ? '#F1F5F9' : '#06090F', zIndex: 10, gap: 12
          }}>
            <span style={{ fontSize: 40 }}>📡</span>
            <span style={{ color: '#EF5B67', fontWeight: 700, fontSize: 15 }}>Chart failed to load</span>
            <span style={{ color: '#94A3B8', fontSize: 12 }}>Check internet connection & try refreshing</span>
            <button
              onClick={() => { setIframeError(false); setIframeLoaded(false); }}
              style={{ marginTop: 8, padding: '8px 20px', borderRadius: 10, background: '#10B981', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Shimmer + Spinner CSS */}
        <style>{`
          @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>

        <iframe
          ref={iframeRef}
          key={`${activeAsset.symbol}_${theme}_${isFullscreen ? 'fs' : 'normal'}`}
          src={tvEmbedUrl}
          title={`ANAMARK Pro Chart - ${activeAsset.symbol}`}
          onLoad={() => setIframeLoaded(true)}
          onError={() => setIframeError(true)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 0,
            margin: 0,
            padding: 0,
            display: 'block',
            backgroundColor: 'var(--bg-primary)',
            pointerEvents: dropdownOpen ? 'none' : 'auto',
            opacity: iframeLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease'
          }}
          allow="clipboard-write; fullscreen; unload *"
        />
      </div>

      {/* Floating Toolbar for Fullscreen Toggle */}
      <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 shadow-xl text-xs">
        <button
          onClick={toggleChartFullscreen}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
            isFullscreen ? 'bg-emerald-600 text-white shadow-md' : 'bg-white/10 text-slate-300 hover:text-white'
          }`}
          title={isFullscreen ? 'Exit Full Screen' : 'Expand Chart to Full Screen'}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit Full Screen</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full Screen</span>
            </>
          )}
        </button>
      </div>

      {/* 🌟 LIVE ACTIVE POSITIONS / TRADE EXECUTION OVERLAY BOX */}
      {currentPos && !overlayDismissed && (
        <div
          className="absolute top-4 right-4 z-30 max-w-sm w-full backdrop-blur-xl rounded-2xl p-4 space-y-3 shadow-2xl transition-all"
          style={{
            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(12, 17, 28, 0.95)',
            border: `1px solid ${isLight ? '#E3E8EF' : 'rgba(0, 200, 150, 0.4)'}`,
            boxShadow: isLight ? '0 10px 25px rgba(15, 23, 42, 0.12)' : '0 0 30px rgba(0, 242, 157, 0.25)'
          }}
        >
          <div className="flex items-center justify-between pb-2" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: 'var(--accent-green)' }}></span>
              <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                Active Live Trade Execution
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-green-dim)',
                  color: 'var(--accent-green)',
                  border: '1px solid var(--accent-green)'
                }}
              >
                {currentPos.side} {currentPos.quantity}x
              </span>

              {/* Dismiss / Minimize Box (Trade Keeps Running) */}
              <button
                onClick={() => setOverlayDismissed(true)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Minimize Box (Keep Trade Running)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Exact Entry, Target (TP), Stop Loss (SL) Breakdown */}
          <div className="space-y-2 font-mono text-xs">
            {/* 1. Exact Entry Price */}
            <div
              className="flex items-center justify-between px-3 py-2 rounded-xl"
              style={{ backgroundColor: isLight ? '#F8FAFC' : '#070A10', border: '1px solid var(--border)' }}
            >
              <span className="flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-secondary)' }}>
                <Zap className="w-3.5 h-3.5 text-cyan-500" />
                <span>Entry Executed:</span>
              </span>
              <span className="font-extrabold text-sm" style={{ color: 'var(--text-primary)' }}>
                ${currentPos.entryPrice.toLocaleString(undefined, { minimumFractionDigits: activeAsset.digits })}
              </span>
            </div>

            {/* 2. Target (Take Profit) */}
            <div className="flex items-center justify-between bg-[#051A14] px-3 py-2 rounded-xl border border-emerald-500/40 shadow-[0_0_15px_rgba(0,242,157,0.15)]">
              <span className="text-emerald-300 flex items-center gap-1.5 font-bold">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target (TP +2.5R):</span>
              </span>
              <span className="font-extrabold text-emerald-400 text-sm">
                ${displayTP.toLocaleString(undefined, { minimumFractionDigits: activeAsset.digits })}
              </span>
            </div>

            {/* 3. Stop Loss (Max Risk) */}
            <div className="flex items-center justify-between bg-[#1F0A10] px-3 py-2 rounded-xl border border-rose-500/40 shadow-[0_0_15px_rgba(255,59,105,0.15)]">
              <span className="text-rose-300 flex items-center gap-1.5 font-bold">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>Stop Loss (SL -1R):</span>
              </span>
              <span className="font-extrabold text-rose-400 text-sm">
                ${displaySL.toLocaleString(undefined, { minimumFractionDigits: activeAsset.digits })}
              </span>
            </div>

            {/* 4. Live Floating PnL */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-300 font-semibold">Unrealized PnL:</span>
              <span
                className={`text-sm font-extrabold flex items-center gap-1 ${
                  currentPos.unrealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {currentPos.unrealizedPnL >= 0 ? '+' : ''}${currentPos.unrealizedPnL.toFixed(2)}
                <span className="text-xs font-normal">
                  ({currentPos.unrealizedPnLPercent >= 0 ? '+' : ''}{currentPos.unrealizedPnLPercent}%)
                </span>
              </span>
            </div>
          </div>

          {/* Actions: AI Debrief & Close Position */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <button
              onClick={() => {
                const expl = generateAIDecisionExplanation(
                  currentPos.side === 'BUY' ? 'BUY_LONG' : 'SELL_SHORT',
                  currentPos.symbol,
                  currentPos.entryPrice,
                  52.4,
                  currentPos.unrealizedPnL
                );
                setAiDecisionModal({ isOpen: true, data: expl });
              }}
              className="py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>AI Debrief</span>
            </button>

            <button
              onClick={() => closePosition(currentPos.id)}
              className="py-2 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Close Position</span>
            </button>
          </div>
        </div>
      )}

      {/* 🌟 MINIMIZED FLOATING BADGE (WHEN USER MINIMIZES THE EXECUTION BOX) */}
      {currentPos && overlayDismissed && (
        <div className="absolute top-4 right-4 z-30 flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-emerald-500/40 text-xs font-mono shadow-2xl animate-fade-in">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-white font-extrabold">{currentPos.side} {currentPos.symbol} ({currentPos.quantity}x)</span>
          <span className={`font-extrabold ${currentPos.unrealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {currentPos.unrealizedPnL >= 0 ? '+' : ''}${currentPos.unrealizedPnL.toFixed(2)}
          </span>
          <button
            onClick={() => setOverlayDismissed(false)}
            className="ml-2 px-2.5 py-1 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-sans font-bold flex items-center gap-1 transition-all cursor-pointer"
            title="Expand Active Live Trade Execution Box"
          >
            <Eye className="w-3 h-3" />
            <span>Show Execution</span>
          </button>
        </div>
      )}
    </div>
  );
};

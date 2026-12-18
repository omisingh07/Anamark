import React, { useState, useEffect } from 'react';
import { useTrading } from '../context/TradingContext';
import { ASSET_LIST } from '../data/mockMarketData';
import type { SupportedLanguage, Timeframe } from '../types';
import {
  Globe,
  Sparkles,
  RefreshCw,
  PlusCircle,
  ChevronDown,
  Maximize2,
  Minimize2,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  SlidersHorizontal,
  X,
  Search,
  Sun,
  Moon,
  User,
  LogOut
} from 'lucide-react';

const languages: { code: SupportedLanguage; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ar', label: 'العربية', flag: '🇦🇪' }
];

const timeframeOptions: Timeframe[] = ['1m', '5m', '15m', '1h', '4h', '1D'];

export const Navbar: React.FC = () => {
  const {
    activeAsset,
    setActiveAsset,
    timeframe,
    setTimeframe,
    livePrice,
    priceChange,
    demoBalance,
    topUpDemoBalance,
    resetDemoBalance,
    positions,
    language,
    setLanguage,
    t,
    aiCopilotOpen,
    setAiCopilotOpen,
    sidebarOpen,
    setSidebarOpen,
    orderPanelOpen,
    setOrderPanelOpen,
    executePaperOrder,
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    currentUser,
    logoutUser
  } = useTrading();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [assetDropdownOpen, setAssetDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync dropdown open state to <html> data attribute so TradingChart iframe can disable pointer events
  useEffect(() => {
    if (assetDropdownOpen) {
      document.documentElement.setAttribute('data-asset-dropdown-open', 'true');
    } else {
      document.documentElement.removeAttribute('data-asset-dropdown-open');
    }
    return () => {
      document.documentElement.removeAttribute('data-asset-dropdown-open');
    };
  }, [assetDropdownOpen]);

  // Dynamic Floating Unrealized PnL from all active open trades
  const totalUnrealizedPnL = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);
  const effectiveLiveBalance = demoBalance + totalUnrealizedPnL;
  const hasActiveTrades = positions.length > 0;
  const isWinning = totalUnrealizedPnL >= 0;

  const cleanQuery = searchTerm.toLowerCase().replace(/[^a-z0-9]/g, '');
  const filteredAssets = ASSET_LIST.filter(ast => {
    if (!searchTerm.trim()) return true;
    const cleanSym = ast.symbol.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanName = ast.name.toLowerCase();
    return cleanSym.includes(cleanQuery) || cleanQuery.includes(cleanSym) || cleanName.includes(searchTerm.toLowerCase());
  });

  const handleOpenCustomSymbol = () => {
    const raw = searchTerm.trim().toUpperCase();
    if (!raw) return;
    const cleanSymbol = raw.includes('/') || raw.includes(' ') ? raw : `${raw}/USD`;
    const newAsset = {
      symbol: cleanSymbol,
      name: `${raw} (Real-Time Market Asset)`,
      category: (raw.includes('USD') || raw.includes('USDT') || raw.length <= 5 ? 'CRYPTO' : 'STOCKS') as any,
      price: livePrice > 0 ? livePrice : 1.00,
      change24h: 2.15,
      high24h: 1.05,
      low24h: 0.95,
      volume24h: '$25.4M',
      digits: raw.includes('BTC') || raw.includes('ETH') ? 2 : 4,
      sparkline: [0.95, 0.98, 1.02, 1.00],
      icon: '⚡'
    };
    setActiveAsset(newAsset);
    setAssetDropdownOpen(false);
    setSearchTerm('');
  };

  // Listen to fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.warn('Fullscreen error:', err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(err => {
          console.warn('Exit fullscreen error:', err);
        });
      }
    }
  };

  const handleQuickOrder = (side: 'BUY' | 'SELL') => {
    const multTP = side === 'BUY' ? 1.02 : 0.98;
    const multSL = side === 'BUY' ? 0.99 : 1.01;
    const tp = Number((livePrice * multTP).toFixed(activeAsset.digits));
    const sl = Number((livePrice * multSL).toFixed(activeAsset.digits));
    executePaperOrder(side, 0.5, 'MARKET', livePrice, sl, tp);
  };

  const isLight = theme === 'light';
  const bgNav = isLight ? '#FFFFFF' : '#0C111C';
  const border = isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.10)';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#8B95A5';
  const textMuted = isLight ? '#94A3B8' : '#64748B';

  const navBtnBase = isLight
    ? 'bg-white border-[#E3E8EF] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
    : 'bg-[#131B2E] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white';

  return (
    <header
      className="anamark-navbar w-full sticky top-0 select-none shadow-sm"
      style={{
        backgroundColor: bgNav,
        borderBottom: `1px solid ${border}`,
        color: textPrimary,
        zIndex: assetDropdownOpen ? 9999 : 40,
        position: 'sticky',
        top: 0
      }}
    >
      {/* 🌟 CLEAN, SINGLE-ROW UNIFIED TRADING BAR (RESPONSIVE & NO OVERFLOW) */}
      <div className="w-full px-2 sm:px-3.5 py-1.5 flex items-center justify-between gap-1 sm:gap-2">
        {/* Left Section: Modules Toggle, Logo, Contextual Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
          {/* ☰ Main Modules Toggle Button */}
          <button
            onClick={() => setSidebarOpen(prev => !prev)}
            className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 ${
              sidebarOpen
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : navBtnBase
            }`}
            title={sidebarOpen ? 'Collapse Main Modules' : 'Open Main Modules Menu'}
          >
            <Menu className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline">Modules</span>
          </button>

          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('HOME')}
            className="flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity shrink-0"
            title="Go to ANAMARK Home Page"
          >
            <div
              className="relative flex items-center justify-center w-7 h-7 rounded-lg border border-emerald-500/30 shrink-0"
              style={{ background: isLight ? 'rgba(0,200,150,0.12)' : 'linear-gradient(135deg,rgba(0,242,157,0.18),rgba(0,229,255,0.12))' }}
            >
              <svg className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M14 7h7v7" />
              </svg>
            </div>
            <span className="text-sm font-extrabold tracking-tight hidden sm:inline" style={{ color: textPrimary }}>
              ANAMARK
            </span>
          </div>

          <div className="h-5 w-px mx-0.5 hidden md:block shrink-0" style={{ background: border }}></div>

          {/* Quick Links on HOME view (only on 2xl to preserve space) */}
          {activeTab === 'HOME' && (
            <nav className="hidden 2xl:flex items-center gap-0.5 text-xs font-medium shrink-0">
              <button
                onClick={() => setActiveTab('CHART')}
                className="px-2 py-1 rounded-lg transition-colors hover:text-emerald-500"
                style={{ color: textSecondary }}
              >
                Terminal
              </button>
              <button
                onClick={() => setActiveTab('AI_STRATEGY')}
                className="px-2 py-1 rounded-lg transition-colors hover:text-emerald-500"
                style={{ color: textSecondary }}
              >
                AI Strategy
              </button>
              <button
                onClick={() => setActiveTab('BACKTEST')}
                className="px-2 py-1 rounded-lg transition-colors hover:text-emerald-500"
                style={{ color: textSecondary }}
              >
                Backtesting
              </button>
              <button
                onClick={() => setActiveTab('PAPER_TRADING')}
                className="px-2 py-1 rounded-lg transition-colors hover:text-emerald-500"
                style={{ color: textSecondary }}
              >
                Paper Desk
              </button>
              <button
                onClick={() => setActiveTab('MARKET_INTEL')}
                className="px-2 py-1 rounded-lg transition-colors hover:text-emerald-500"
                style={{ color: textSecondary }}
              >
                News
              </button>
            </nav>
          )}

          {/* 🪙 Asset Dropdown Selector with Real-time Search */}
          <div className="relative shrink-0">
            <button
              onClick={() => setAssetDropdownOpen(!assetDropdownOpen)}
              className={`flex items-center gap-1 sm:gap-1.5 px-2 py-1 rounded-xl border transition-all shadow-sm ${navBtnBase}`}
              title="Click to search and switch market asset (NIFTY 50, BANK NIFTY, BTC/USD, Gold...)"
            >
              <span className="text-sm">{activeAsset.icon}</span>
              <span className="font-extrabold text-xs" style={{ color: textPrimary }}>{activeAsset.symbol}</span>
              <span className="hidden sm:inline text-xs font-mono font-bold" style={{ color: '#00C896' }}>
                ${livePrice.toLocaleString(undefined, { minimumFractionDigits: activeAsset.digits })}
              </span>
              <span className={`hidden md:inline text-[10px] font-mono font-bold ${priceChange >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {priceChange >= 0 ? '+' : ''}{priceChange}%
              </span>
              <ChevronDown className="w-3 h-3 transition-transform" style={{ color: textMuted, transform: assetDropdownOpen ? 'rotate(180deg)' : '' }} />
            </button>

            {/* Dropdown Menu with Instant Search Box */}
            {assetDropdownOpen && (
              <>
                {/* Full-page overlay — also covers the TradingView iframe so clicks close the dropdown */}
                <div
                  className="fixed inset-0"
                  style={{ zIndex: 9998 }}
                  onClick={() => setAssetDropdownOpen(false)}
                />
                <div
                  className="absolute left-0 top-full mt-1.5 w-80 rounded-xl shadow-2xl p-2.5 backdrop-blur-2xl space-y-2"
                  style={{
                    zIndex: 9999,
                    backgroundColor: isLight ? '#FFFFFF' : '#11141A',
                    border: `1px solid ${border}`,
                    boxShadow: isLight ? '0 10px 30px rgba(15,23,42,0.12)' : '0 10px 30px rgba(0,0,0,0.6)'
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase font-extrabold tracking-wider" style={{ color: '#00C896' }}>
                    <span>Search Market Symbol</span>
                    <button onClick={() => setAssetDropdownOpen(false)} style={{ color: textMuted }} className="hover:opacity-80">
                      <X className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Search Input Bar */}
                  <div className="relative pt-1">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-3.5" style={{ color: textMuted }} />
                    <input
                      type="text"
                      autoFocus
                      placeholder="Search any coin, stock, forex (e.g. ARC, DOGE, NIFTY)..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' && searchTerm.trim()) {
                          if (filteredAssets.length > 0) {
                            setActiveAsset(filteredAssets[0]);
                            setAssetDropdownOpen(false);
                            setSearchTerm('');
                          } else {
                            handleOpenCustomSymbol();
                          }
                        }
                      }}
                      className="glass-input w-full pl-8 py-1.5 text-xs font-mono rounded-lg"
                    />
                  </div>

                  {/* Filtered Asset List */}
                  <div className="space-y-0.5 pt-1.5 max-h-72 overflow-y-auto">
                    {filteredAssets.length === 0 ? (
                      <div className="p-3 text-center space-y-2">
                        <p className="text-xs font-mono" style={{ color: textMuted }}>No preset found for "{searchTerm}"</p>
                        <button
                          onClick={handleOpenCustomSymbol}
                          className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Open Live Chart for "{searchTerm.toUpperCase()}"</span>
                        </button>
                      </div>
                    ) : (
                      filteredAssets.map(ast => {
                        const isSelected = ast.symbol === activeAsset.symbol;
                        const isCrypto = ast.category === 'CRYPTO';
                        const isIndex = ast.category === 'INDICES';
                        return (
                          <button
                            key={ast.symbol}
                            onClick={() => {
                              setActiveAsset(ast);
                              setAssetDropdownOpen(false);
                              setSearchTerm('');
                            }}
                            style={isSelected
                              ? { backgroundColor: isLight ? 'rgba(0,200,150,0.1)' : 'rgba(0,200,150,0.15)', border: '1px solid #00C896', color: '#00C896' }
                              : { color: textSecondary }
                            }
                            className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-all ${!isSelected ? (isLight ? 'hover:bg-slate-100' : 'hover:bg-white/5') : ''} font-${isSelected ? 'bold' : 'medium'}`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-base">{ast.icon}</span>
                              <div className="text-left">
                                <div className="flex items-center gap-1">
                                   <span className="font-bold text-[11px] block" style={{ color: textPrimary }}>{ast.symbol}</span>
                                  {isCrypto && (
                                    <span className="px-1 rounded text-[8px] font-mono font-bold" style={{ backgroundColor: 'rgba(0,200,150,0.12)', color: '#00C896' }}>
                                      24/7
                                    </span>
                                  )}
                                  {isIndex && (
                                    <span className="px-1 rounded text-[8px] font-mono font-bold" style={{ backgroundColor: 'rgba(59,130,246,0.12)', color: '#3B82F6' }}>
                                      INDEX
                                    </span>
                                  )}
                                </div>
                                <span className="text-[9px]" style={{ color: textMuted }}>{ast.name}</span>
                              </div>
                            </div>
                            <div className="text-right font-mono text-[11px]">
                              <span className="font-bold block" style={{ color: textPrimary }}>
                                {ast.category === 'INDICES' && ast.symbol.includes('NIFTY') ? '₹' : '$'}
                                {ast.price.toLocaleString(undefined, { minimumFractionDigits: ast.digits })}
                              </span>
                              <span className={`text-[9px] font-bold ${ast.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {ast.change24h >= 0 ? '+' : ''}{ast.change24h}%
                              </span>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Timeframe Switcher on Chart tab */}
          {activeTab === 'CHART' && (
            <div className="hidden xl:flex items-center rounded-xl p-0.5 shrink-0" style={{ backgroundColor: isLight ? '#FAFBFC' : '#11141A', border: `1px solid ${border}` }}>
              {timeframeOptions.map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  style={timeframe === tf
                    ? { backgroundColor: isLight ? '#FFFFFF' : 'rgba(0,200,150,0.15)', color: '#00C896', border: '1px solid #00C896', fontWeight: 700 }
                    : { color: textMuted }
                  }
                  className="px-2 py-0.5 text-[11px] font-mono rounded-lg transition-colors"
                >
                  {tf}
                </button>
              ))}
            </div>
          )}

          {/* ⚡ Trade Panel Toggle Button on Chart tab */}
          {activeTab === 'CHART' && (
            <button
              onClick={() => setOrderPanelOpen(prev => !prev)}
              className={`hidden md:flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all border shrink-0 ${
                orderPanelOpen ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : navBtnBase
              }`}
              title="Toggle Slide-out Trade Execution Panel"
            >
              <SlidersHorizontal className="w-3 h-3 text-amber-400" />
              <span>{orderPanelOpen ? 'Hide Panel' : '⚡ Trade Panel'}</span>
            </button>
          )}
        </div>

        {/* Right Section: Virtual Balance, Theme, Fullscreen, Language, AI Copilot */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Quick Buy & Sell Buttons on Chart tab */}
          {activeTab === 'CHART' && (
            <div className="hidden lg:flex items-center gap-1 shrink-0">
              <button
                onClick={() => handleQuickOrder('BUY')}
                className="flex items-center gap-0.5 px-2 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-400 text-xs font-bold transition-all shadow-sm"
                title="Execute Instant 0.5x Market Buy"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Buy</span>
              </button>
              <button
                onClick={() => handleQuickOrder('SELL')}
                className="flex items-center gap-0.5 px-2 py-1 rounded-xl bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 text-rose-400 text-xs font-bold transition-all shadow-sm"
                title="Execute Instant 0.5x Market Sell"
              >
                <ArrowDownRight className="w-3.5 h-3.5" />
                <span>Sell</span>
              </button>
            </div>
          )}

          {/* 🌟 SLEEK, COMPACT VIRTUAL BALANCE PILL */}
          <div
            className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-xl shrink-0"
            style={{
              backgroundColor: isLight ? '#FAFBFC' : '#11141A',
              border: `1px solid ${border}`,
              boxShadow: isLight ? '0 1px 3px rgba(15,23,42,0.04)' : 'none'
            }}
          >
            <div className="text-right">
              <div className="flex items-center justify-end gap-1">
                <span className="text-[9px] uppercase font-semibold tracking-wider leading-none hidden sm:inline" style={{ color: textMuted }}>
                  {t.virtualBalance}
                </span>
                {hasActiveTrades && (
                  <span
                    style={{
                      color: isWinning ? '#18B981' : '#EF5B67',
                      backgroundColor: isWinning ? 'rgba(24, 185, 129, 0.12)' : 'rgba(239, 91, 103, 0.12)'
                    }}
                    className="px-1 py-0.2 rounded text-[8px] font-mono font-bold flex items-center gap-0.5 leading-none"
                  >
                    {isWinning ? <ArrowUpRight className="w-2 h-2" /> : <ArrowDownRight className="w-2 h-2" />}
                    <span>{isWinning ? '+' : ''}${totalUnrealizedPnL.toFixed(2)}</span>
                  </span>
                )}
              </div>
              <span
                style={{
                  color: hasActiveTrades ? (isWinning ? '#18B981' : '#EF5B67') : textPrimary
                }}
                className="text-[11px] sm:text-xs font-bold font-mono block leading-tight mt-0.5"
              >
                ${effectiveLiveBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex items-center gap-0.5 pl-1 sm:pl-1.5" style={{ borderLeft: `1px solid ${border}` }}>
              <button
                onClick={() => topUpDemoBalance(10000)}
                title={t.topup}
                className="p-1 rounded transition-colors hover:text-emerald-500"
                style={{ color: textMuted }}
              >
                <PlusCircle className="w-3 h-3" />
              </button>
              <button
                onClick={resetDemoBalance}
                title={t.resetBalance}
                className="p-1 rounded transition-colors hover:text-rose-500"
                style={{ color: textMuted }}
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>


          {/* Theme Toggle (Square Icon Button) */}
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 flex items-center justify-center ${navBtnBase}`}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-500" />
            )}
          </button>

          {/* Full Screen Mode Toggle Button */}
          <button
            onClick={toggleFullscreen}
            className={`hidden xl:flex p-1.5 rounded-xl text-xs transition-all border shrink-0 items-center justify-center ${navBtnBase}`}
            title={isFullscreen ? 'Exit Full Screen Mode' : 'Enter Full Screen Trading Mode'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 text-cyan-500" />
            )}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className={`flex items-center gap-1 px-1.5 sm:px-2 py-1.5 rounded-xl text-xs transition-colors border ${navBtnBase}`}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-500" />
              <span className="uppercase font-mono font-semibold text-[11px] sm:text-xs">{language}</span>
              <ChevronDown className="w-3 h-3" style={{ color: textMuted }} />
            </button>
            {langMenuOpen && (
              <div
                className="absolute right-0 mt-1 w-36 rounded-xl shadow-2xl p-1 z-50 backdrop-blur-xl"
                style={{
                  backgroundColor: isLight ? '#FFFFFF' : '#11141A',
                  border: `1px solid ${border}`,
                  boxShadow: isLight ? '0 10px 30px rgba(15,23,42,0.12)' : '0 10px 30px rgba(0,0,0,0.6)'
                }}
              >
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangMenuOpen(false);
                    }}
                    style={language === lang.code
                      ? { backgroundColor: isLight ? 'rgba(0,200,150,0.1)' : 'rgba(0,200,150,0.15)', color: '#00C896' }
                      : { color: textSecondary }
                    }
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg transition-colors"
                  >
                    <span>{lang.flag} {lang.label}</span>
                    {language === lang.code && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#00C896' }}></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Auth Profile / Sign In */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-xl text-xs font-semibold border"
                style={{
                  backgroundColor: isLight ? '#FAFBFC' : '#11141A',
                  borderColor: border,
                  color: textPrimary
                }}
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-[10px] font-bold">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden xl:inline text-xs">{currentUser.name}</span>
                <button
                  onClick={logoutUser}
                  title="Sign Out"
                  className="p-0.5 rounded hover:text-rose-500 transition-colors ml-0.5"
                  style={{ color: textMuted }}
                >
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('LOGIN')}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 ${navBtnBase}`}
              title="Sign In to ANAMARK"
            >
              <User className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          )}

          {/* 🌟 Sanamark AI Agent Launcher (Always fully visible, shrink-0, perfectly positioned) */}
          <button
            onClick={() => setAiCopilotOpen(!aiCopilotOpen)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold font-mono border flex items-center gap-1.5 transition-all shadow-md shrink-0 cursor-pointer"
            title="Open Sanamark AI Agent"
            style={{
              backgroundColor: aiCopilotOpen ? '#00C896' : (isLight ? 'rgba(0, 200, 150, 0.1)' : 'rgba(0, 200, 150, 0.2)'),
              borderColor: aiCopilotOpen ? '#00C896' : 'rgba(0, 200, 150, 0.4)',
              color: aiCopilotOpen ? '#000000' : (isLight ? '#0F172A' : '#00E5A0')
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sanamark AI Agent</span>
          </button>
        </div>
      </div>
    </header>
  );
};

// ============================================================
// ANAMARK — News Provider Abstraction Layer
// Swap MockNewsProvider for real licensed API providers
// without changing any component code.
// 
// Real provider integrations (production):
//   - CryptoPanic API (crypto news)
//   - Finnhub API (financial news + macro)
//   - ForexFactory API (economic calendar)
//   - CoinGecko API (on-chain data)
//   - Glassnode API (on-chain metrics)
//   - CryptoQuant API (exchange flows)
//   - Farside Investors API (ETF flows)
//
// All API keys must be stored in environment variables.
// Never expose API keys in frontend code.
// ============================================================

import type {
  INewsProvider,
  NewsArticle,
  MacroEvent,
  InstitutionalFlow,
  CryptoIntelEvent,
  CentralBankProfile,
  WhyMovingAnalysis,
  NewsCategory
} from '../types/news';

import {
  MOCK_NEWS,
  MOCK_MACRO_EVENTS,
  MOCK_INSTITUTIONAL_FLOWS,
  MOCK_CRYPTO_INTEL,
  MOCK_CENTRAL_BANKS,
  MOCK_WHY_MOVING
} from '../data/mockNewsData';

// ---- MOCK PROVIDER (Development / Demo Mode) ----

export class MockNewsProvider implements INewsProvider {
  private readonly simulateDelay = (ms: number) =>
    new Promise<void>(resolve => setTimeout(resolve, ms));

  async getNews(category?: NewsCategory, limit = 20): Promise<NewsArticle[]> {
    await this.simulateDelay(150);
    let results = [...MOCK_NEWS];
    if (category && category !== 'MACRO') {
      results = results.filter(n => n.category === category);
    }
    return results.slice(0, limit);
  }

  async getMacroEvents(_daysAhead = 7): Promise<MacroEvent[]> {
    await this.simulateDelay(100);
    return [...MOCK_MACRO_EVENTS];
  }

  async getInstitutionalFlows(): Promise<InstitutionalFlow[]> {
    await this.simulateDelay(100);
    return [...MOCK_INSTITUTIONAL_FLOWS];
  }

  async getCryptoIntelEvents(): Promise<CryptoIntelEvent[]> {
    await this.simulateDelay(100);
    return [...MOCK_CRYPTO_INTEL];
  }

  async getCentralBanks(): Promise<CentralBankProfile[]> {
    await this.simulateDelay(100);
    return [...MOCK_CENTRAL_BANKS];
  }

  async getWhyMovingAnalysis(asset: string): Promise<WhyMovingAnalysis> {
    await this.simulateDelay(400);
    const normalized = asset.toUpperCase();
    return (
      MOCK_WHY_MOVING[normalized] ||
      MOCK_WHY_MOVING['BTC'] // fallback
    );
  }
}

// ---- PROVIDER STUBS (Production placeholders) ----

// export class CryptoPanicProvider implements INewsProvider { ... }
// export class FinnhubProvider implements INewsProvider { ... }
// export class ForexFactoryProvider implements INewsProvider { ... }
// export class GlassnodeProvider implements INewsProvider { ... }

// ---- ACTIVE PROVIDER SINGLETON ----

// To switch to a real provider, replace MockNewsProvider with your
// production class that implements INewsProvider.
// Example:
//   export const newsProvider = new FinnhubProvider(process.env.FINNHUB_KEY);

export const newsProvider: INewsProvider = new MockNewsProvider();

// ---- UTILITY: Format time ago ----

export function formatTimeAgo(isoString: string): string {
  const now = Date.now();
  const then = new Date(isoString).getTime();
  const diff = Math.max(0, now - then);
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

// ---- UTILITY: Impact level color ----

export function getImpactColor(level: string): string {
  switch (level) {
    case 'CRITICAL': return 'text-red-400 bg-red-500/15 border-red-500/40';
    case 'HIGH':     return 'text-orange-400 bg-orange-500/15 border-orange-500/40';
    case 'MEDIUM':   return 'text-amber-400 bg-amber-500/15 border-amber-500/40';
    case 'LOW':      return 'text-slate-400 bg-white/5 border-white/10';
    case 'MINIMAL':  return 'text-slate-500 bg-white/5 border-white/10';
    default:         return 'text-slate-400 bg-white/5 border-white/10';
  }
}

export function getImpactDot(level: string): string {
  switch (level) {
    case 'CRITICAL': return 'bg-red-400';
    case 'HIGH':     return 'bg-orange-400';
    case 'MEDIUM':   return 'bg-amber-400';
    case 'LOW':      return 'bg-slate-400';
    default:         return 'bg-slate-500';
  }
}

// ---- UTILITY: Sentiment color ----

export function getSentimentColor(sentiment: string): string {
  switch (sentiment) {
    case 'BULLISH': return 'text-emerald-400';
    case 'BEARISH': return 'text-rose-400';
    case 'NEUTRAL': return 'text-slate-400';
    case 'MIXED':   return 'text-amber-400';
    default:        return 'text-slate-400';
  }
}

export function getSentimentIcon(sentiment: string): string {
  switch (sentiment) {
    case 'BULLISH': return '🟢';
    case 'BEARISH': return '🔴';
    case 'NEUTRAL': return '⚪';
    case 'MIXED':   return '🟡';
    default:        return '⚪';
  }
}

// ---- UTILITY: Source quality stars ----

export function renderSourceStars(quality: number): string {
  return '★'.repeat(quality) + '☆'.repeat(5 - quality);
}

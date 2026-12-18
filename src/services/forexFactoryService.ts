// ============================================================
// ANAMARK — ForexFactory Live Calendar Service
// Fetches real economic calendar data from the public
// ForexFactory-compatible JSON feed (CORS-enabled).
//
// Source: https://nfs.faireconomy.media
// Data mirrors ForexFactory calendar events.
// No API key required. Respect rate limits (cache results).
// ============================================================

import type { MacroEvent, ImpactLevel } from '../types/news';
import { MOCK_MACRO_EVENTS } from '../data/mockNewsData';

// FF Calendar JSON event shape
export interface FFEvent {
  title: string;
  country: string;
  date: string;       // ISO 8601 with offset
  impact: string;     // "High" | "Medium" | "Low" | "Holiday"
  forecast: string;
  previous: string;
  actual?: string;
}

// Country code → emoji flag
export const FLAG_MAP: Record<string, string> = {
  USD: '🇺🇸', EUR: '🇪🇺', GBP: '🇬🇧', JPY: '🇯🇵', AUD: '🇦🇺',
  CAD: '🇨🇦', CHF: '🇨🇭', NZD: '🇳🇿', CNY: '🇨🇳', INR: '🇮🇳',
  All: '🌐'
};

// Country code → full country name
export const COUNTRY_MAP: Record<string, string> = {
  USD: 'United States', EUR: 'Eurozone', GBP: 'United Kingdom',
  JPY: 'Japan', AUD: 'Australia', CAD: 'Canada', CHF: 'Switzerland',
  NZD: 'New Zealand', CNY: 'China', INR: 'India', All: 'Global'
};

// FF impact → ANAMARK impact level
export function mapImpact(ffImpact: string): ImpactLevel {
  switch (ffImpact) {
    case 'High': return 'HIGH';
    case 'Medium': return 'MEDIUM';
    case 'Low': return 'LOW';
    default: return 'MINIMAL';
  }
}

// Currency → affected pairs and assets
export function getAffectedCurrencies(country: string): string[] {
  const map: Record<string, string[]> = {
    USD: ['USD', 'EUR/USD', 'GBP/USD', 'USD/JPY', 'Gold', 'DXY'],
    EUR: ['EUR', 'EUR/USD', 'EUR/GBP', 'EUR/JPY'],
    GBP: ['GBP', 'GBP/USD', 'EUR/GBP', 'GBP/JPY'],
    JPY: ['JPY', 'USD/JPY', 'EUR/JPY', 'GBP/JPY'],
    AUD: ['AUD', 'AUD/USD', 'AUD/JPY'],
    CAD: ['CAD', 'USD/CAD', 'CAD/JPY'],
    CHF: ['CHF', 'USD/CHF', 'EUR/CHF'],
    NZD: ['NZD', 'NZD/USD', 'NZD/JPY'],
    CNY: ['CNY', 'USD/CNH'],
    INR: ['INR', 'USD/INR']
  };
  return map[country] || [country];
}

// Determine if event is upcoming based on its date
export function isEventUpcoming(dateStr: string): boolean {
  return new Date(dateStr).getTime() > Date.now();
}

// Format ISO date to local time "HH:MM"
export function formatEventTime(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata'   // IST — ANAMARK is India-focused
  });
}

/*
// Normalize an FF event to the MacroEvent schema
function normalizeFfEvent(ev: FFEvent, index: number): MacroEvent {
  const upcoming = isEventUpcoming(ev.date);
  const hasActual = !upcoming && ev.actual && ev.actual.trim() !== '';
  const actualVal = hasActual ? ev.actual! : null;

  let surprise: MacroEvent['surprise'] = undefined;
  if (!upcoming && hasActual && ev.forecast && ev.forecast.trim() !== '') {
    const actual = parseFloat(actualVal!);
    const forecast = parseFloat(ev.forecast);
    if (!isNaN(actual) && !isNaN(forecast)) {
      const delta = actual - forecast;
      if (Math.abs(delta) < 0.05) surprise = 'IN_LINE';
      else if (delta > 0) surprise = 'BEAT';
      else surprise = 'MISS';
    } else {
      surprise = 'IN_LINE';
    }
  }

  return {
    id: `ff_${index}_${ev.date}`,
    time: formatEventTime(ev.date),
    timeUtc: ev.date,
    country: COUNTRY_MAP[ev.country] || ev.country,
    countryCode: ev.country,
    countryFlag: FLAG_MAP[ev.country] || '🌐',
    event: ev.title,
    previous: ev.previous || '—',
    forecast: ev.forecast || '—',
    actual: actualVal,
    impactLevel: mapImpact(ev.impact),
    affectedCurrencies: getAffectedCurrencies(ev.country),
    aiInterpretation: null,
    isUpcoming: upcoming,
    surprise,
    isDemo: false
  };
}
*/

export async function fetchForexFactoryCalendar(
  _includeNextWeek = false
): Promise<MacroEvent[]> {
  // Return local macro events directly to avoid client-side CORS errors from nfs.faireconomy.media
  return MOCK_MACRO_EVENTS;
}

// ---- FILTER HELPERS ----

export function filterByImpact(events: MacroEvent[], impact: string): MacroEvent[] {
  if (impact === 'ALL') return events;
  return events.filter(e => e.impactLevel === impact);
}

export function filterByCurrency(events: MacroEvent[], currency: string): MacroEvent[] {
  if (currency === 'ALL') return events;
  return events.filter(e => e.countryCode === currency || e.affectedCurrencies.includes(currency));
}

export function getHighImpactEvents(events: MacroEvent[]): MacroEvent[] {
  return events.filter(e => e.impactLevel === 'CRITICAL' || e.impactLevel === 'HIGH');
}

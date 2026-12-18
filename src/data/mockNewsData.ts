// ============================================================
// ANAMARK — Mock News & Market Intelligence Data
// All data is clearly labeled DEMO. Not real-time data.
// Replace MockNewsProvider with licensed API providers
// in src/services/newsProviders.ts for production use.
// ============================================================

import type {
  NewsArticle,
  MacroEvent,
  InstitutionalFlow,
  CryptoIntelEvent,
  CentralBankProfile,
  WhyMovingAnalysis
} from '../types/news';

// ---- MOCK NEWS ARTICLES ----

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: 'news_001',
    headline: 'Federal Reserve Signals Possible Rate Cut in Q4 2026',
    summary: 'Fed officials indicated openness to rate reductions later this year if inflation continues to moderate, citing improved CPI readings.',
    aiInterpretation: 'A dovish Fed signal typically reduces the opportunity cost of holding non-yielding assets. Historical data suggests this type of communication has been associated with USD weakness and gold strength. BTC has shown mixed reactions to Fed commentary — positive when broader risk sentiment improves. No trade action should be taken on this signal alone.',
    source: 'Federal Reserve',
    sourceUrl: 'https://federalreserve.gov',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    category: 'CENTRAL_BANK',
    sentiment: 'BULLISH',
    impactLevel: 'CRITICAL',
    impactScore: 94,
    impactScoreMethodology: 'Score reflects: primary official source (5/5), event importance (FOMC signal), high market surprise factor, broad asset class relevance, and elevated recent volatility regime.',
    affectedAssets: [
      { asset: 'USD', sentiment: 'BEARISH', note: 'Historically associated with dollar weakness when rate cut expectations rise.' },
      { asset: 'Gold', sentiment: 'BULLISH', note: 'Potentially supportive — lower real rates reduce gold\'s opportunity cost.' },
      { asset: 'BTC', sentiment: 'BULLISH', note: 'Risk-on sentiment may support crypto, though correlation is not guaranteed.' },
      { asset: 'EUR/USD', sentiment: 'BULLISH', note: 'USD weakness historically lifts EUR/USD. Confirmation needed.' },
      { asset: 'S&P 500', sentiment: 'BULLISH', note: 'Lower rates environment has historically supported equities.' }
    ],
    marketReaction: {
      priceChange: 2.1,
      volumeChange: 38,
      timeWindowMinutes: 30,
      priceBefore: 64800,
      priceAfter: 66160,
      note: 'Price and volume both increased following the announcement. This is consistent with positive market reaction, though attribution to this event alone cannot be established.'
    },
    tags: ['Fed', 'Rate Cut', 'USD', 'Monetary Policy'],
    isDemo: true
  },
  {
    id: 'news_002',
    headline: 'BTC Spot ETF Records $524M Net Inflow — Largest in 3 Months',
    summary: 'U.S.-listed Bitcoin spot ETFs recorded a combined net inflow of $524M, led by BlackRock\'s IBIT fund, marking the strongest daily flow since April.',
    aiInterpretation: 'Sustained ETF inflows indicate institutional demand for spot BTC exposure. Exchange outflows alongside ETF inflows suggest supply pressure may be building on the ask side. Historically, large inflow days have preceded short-term price strength, though past correlation does not predict future outcomes.',
    source: 'Bloomberg ETF Research',
    sourceUrl: 'https://bloomberg.com',
    sourceQuality: 4,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    category: 'ETF',
    sentiment: 'BULLISH',
    impactLevel: 'HIGH',
    impactScore: 88,
    impactScoreMethodology: 'Score reflects: major financial media source (4/5), high event importance for crypto market structure, moderate market surprise vs. recent trend, direct BTC relevance.',
    affectedAssets: [
      { asset: 'BTC', sentiment: 'BULLISH', note: 'Direct demand signal. Inflows reduce available spot supply.' },
      { asset: 'ETH', sentiment: 'BULLISH', note: 'ETH often follows BTC institutional demand — correlation not guaranteed.' },
      { asset: 'Crypto', sentiment: 'BULLISH', note: 'Broad crypto positive sentiment typically follows BTC ETF inflow days.' }
    ],
    marketReaction: {
      priceChange: 1.4,
      volumeChange: 22,
      timeWindowMinutes: 60,
      priceBefore: 65100,
      priceAfter: 66011,
      note: 'Moderate price appreciation with elevated volume observed. Consistent with demand-side pressure.'
    },
    tags: ['ETF', 'BlackRock', 'Institutional', 'Inflows', 'IBIT'],
    isDemo: true
  },
  {
    id: 'news_003',
    headline: 'U.S. CPI Drops to 2.7% — Below Forecast of 3.0%',
    summary: 'The Bureau of Labor Statistics reported June CPI at 2.7%, below the 3.0% consensus forecast and prior reading of 3.1%, raising rate cut expectations.',
    aiInterpretation: 'Inflation below expectations reduces pressure for tighter monetary policy. This type of outcome has historically been associated with USD weakness, gold strength, and positive risk asset sentiment. However, a single data point does not confirm a disinflation trend. Market participants should await confirmation from PCE and additional CPI readings.',
    source: 'Bureau of Labor Statistics',
    sourceUrl: 'https://bls.gov',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    category: 'MACRO',
    sentiment: 'MIXED',
    impactLevel: 'HIGH',
    impactScore: 91,
    impactScoreMethodology: 'Score reflects: official government source (5/5), high event significance (monthly CPI), strong market surprise factor (beat by 30bps), broad currency/commodity relevance.',
    affectedAssets: [
      { asset: 'USD', sentiment: 'BEARISH', note: 'Soft inflation historically reduces Fed tightening expectations, weighing on USD.' },
      { asset: 'Gold', sentiment: 'BULLISH', note: 'Potentially supportive — lower real yields have historically lifted gold.' },
      { asset: 'BTC', sentiment: 'BULLISH', note: 'Risk-on and weaker dollar environment potentially supportive for BTC.' },
      { asset: 'EUR/USD', sentiment: 'BULLISH', note: 'USD weakness typically lifts EUR/USD. ECB stance is the key opposing factor.' },
      { asset: 'US10Y', sentiment: 'BEARISH', note: 'Treasury yields may fall as rate cut expectations increase.' }
    ],
    tags: ['CPI', 'Inflation', 'Fed', 'USD', 'Macro'],
    isDemo: true
  },
  {
    id: 'news_004',
    headline: 'SEC Approves New Crypto Custody Framework for Banks',
    summary: 'The SEC issued guidance permitting federally chartered banks to offer cryptocurrency custody services to institutional clients under specific conditions.',
    aiInterpretation: 'Regulatory clarity from the SEC for bank-level custody represents a significant institutional adoption catalyst. This type of event has historically been associated with increased institutional participation in digital asset markets. The long-term implications for market structure are potentially positive, but near-term price reaction depends on broader market context.',
    source: 'SEC',
    sourceUrl: 'https://sec.gov',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    category: 'REGULATION',
    sentiment: 'BULLISH',
    impactLevel: 'HIGH',
    impactScore: 85,
    impactScoreMethodology: 'Score reflects: primary regulatory source (5/5), structural long-term significance for institutional crypto adoption, moderate immediate price surprise.',
    affectedAssets: [
      { asset: 'BTC', sentiment: 'BULLISH', note: 'Directly relevant — bank custody increases accessibility for institutional BTC holdings.' },
      { asset: 'ETH', sentiment: 'BULLISH', note: 'Broader institutional on-ramp potentially supportive for ETH.' },
      { asset: 'Crypto', sentiment: 'BULLISH', note: 'Regulatory clarity is historically associated with increased institutional allocation.' }
    ],
    tags: ['SEC', 'Regulation', 'Custody', 'Banks', 'Institutional'],
    isDemo: true
  },
  {
    id: 'news_005',
    headline: 'ECB Holds Rates at 3.75% — Lagarde Signals Data Dependency',
    summary: 'The European Central Bank kept its main refinancing rate unchanged at 3.75% while President Lagarde emphasized future decisions will depend on incoming economic data.',
    aiInterpretation: 'A hold with a neutral forward guidance statement is broadly in line with market expectations. The "data dependent" language reduces near-term ECB rate cut probability. EUR may see limited reaction unless subsequent data surprises significantly. EUR/USD direction is likely to be dominated by USD dynamics in the near term.',
    source: 'European Central Bank',
    sourceUrl: 'https://ecb.europa.eu',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    category: 'CENTRAL_BANK',
    sentiment: 'NEUTRAL',
    impactLevel: 'HIGH',
    impactScore: 82,
    impactScoreMethodology: 'Score reflects: primary official central bank source (5/5), high event significance (rate decision), low surprise factor (in-line with expectations).',
    affectedAssets: [
      { asset: 'EUR', sentiment: 'NEUTRAL', note: 'In-line decision limits EUR directional catalyst. Lagarde tone is key.' },
      { asset: 'EUR/USD', sentiment: 'NEUTRAL', note: 'Short-term direction depends more on USD dynamics than ECB outcome.' },
      { asset: 'EU Bonds', sentiment: 'NEUTRAL', note: 'Unchanged rates — limited bond market movement expected.' }
    ],
    tags: ['ECB', 'Interest Rates', 'EUR', 'Lagarde'],
    isDemo: true
  },
  {
    id: 'news_006',
    headline: 'Whale Alert: 2,850 BTC Moved to Binance — Exchange Inflow Spike',
    summary: 'On-chain data shows a large wallet transferred 2,850 BTC (~$185M) to Binance, one of the largest single exchange inflows recorded in the past 30 days.',
    aiInterpretation: 'Large exchange inflows from historically dormant wallets have been associated with increased short-term sell pressure as whales may be positioning to sell. This is not confirmed as a sell order. Exchange inflow context matters — if accompanied by rising bids, impact may be absorbed. Monitor order book depth and open interest for confirmation.',
    source: 'Whale Alert',
    sourceUrl: 'https://whale-alert.io',
    sourceQuality: 3,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    category: 'ON_CHAIN',
    sentiment: 'BEARISH',
    impactLevel: 'MEDIUM',
    impactScore: 61,
    impactScoreMethodology: 'Score reflects: established data aggregator source (3/5), on-chain transparency confirms transaction, moderate market impact based on size relative to daily volume.',
    affectedAssets: [
      { asset: 'BTC', sentiment: 'BEARISH', note: 'Exchange inflows historically associated with short-term selling pressure. Confirmation needed.' }
    ],
    tags: ['Whale', 'On-chain', 'Exchange Inflow', 'BTC', 'Binance'],
    isDemo: true
  },
  {
    id: 'news_007',
    headline: 'NFP Beats Expectations: 256K Jobs Added vs. 185K Forecast',
    summary: 'U.S. nonfarm payrolls for June showed 256,000 jobs added, significantly exceeding the 185,000 consensus forecast, pointing to a still-resilient labor market.',
    aiInterpretation: 'A strong NFP print typically signals labor market resilience, which may reduce the urgency for Fed rate cuts. Historically, this type of beat has been associated with USD strength and gold weakness in the immediate aftermath. Risk assets, including crypto, may face headwinds if the market reprices fewer rate cuts. A single strong NFP does not necessarily change the rate trajectory.',
    source: 'Bureau of Labor Statistics',
    sourceUrl: 'https://bls.gov',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    category: 'MACRO',
    sentiment: 'MIXED',
    impactLevel: 'CRITICAL',
    impactScore: 93,
    impactScoreMethodology: 'Score reflects: official government source (5/5), major monthly labor market event, high surprise factor (+38% beat), immediate and broad cross-asset impact.',
    affectedAssets: [
      { asset: 'USD', sentiment: 'BULLISH', note: 'Strong labor market historically reduces Fed cut urgency, supporting USD.' },
      { asset: 'Gold', sentiment: 'BEARISH', note: 'Rate cut delay expectations typically weigh on non-yielding gold.' },
      { asset: 'BTC', sentiment: 'BEARISH', note: 'Risk-off positioning and stronger USD may create short-term headwind for BTC.' },
      { asset: 'EUR/USD', sentiment: 'BEARISH', note: 'USD strength historically pressures EUR/USD lower.' }
    ],
    tags: ['NFP', 'Jobs', 'Labor Market', 'USD', 'Fed'],
    isDemo: true
  },
  {
    id: 'news_008',
    headline: 'MiCA Regulation Fully Effective — EU Crypto Market Enters New Era',
    summary: 'The EU\'s Markets in Crypto-Assets (MiCA) regulation is now fully in force, requiring all crypto asset service providers operating in the EU to comply with licensing and disclosure requirements.',
    aiInterpretation: 'MiCA implementation represents a significant structural shift for the European crypto market. Short-term compliance costs may pressure smaller exchanges. Long-term, regulatory clarity in one of the world\'s largest economic blocs has historically been associated with increased institutional participation. This is a process-level event, not a single price catalyst.',
    source: 'European Securities and Markets Authority',
    sourceUrl: 'https://esma.europa.eu',
    sourceQuality: 5,
    verification: 'VERIFIED',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    category: 'REGULATION',
    sentiment: 'NEUTRAL',
    impactLevel: 'MEDIUM',
    impactScore: 73,
    impactScoreMethodology: 'Score reflects: primary EU regulatory source (5/5), well-telegraphed event (low surprise), structural significance for EU crypto markets, medium-term impact horizon.',
    affectedAssets: [
      { asset: 'BTC', sentiment: 'NEUTRAL', note: 'Long-term clarity potentially positive; short-term compliance friction may cause minor selling.' },
      { asset: 'ETH', sentiment: 'NEUTRAL', note: 'Same structural dynamic as BTC for EU-based exchanges.' },
      { asset: 'EUR', sentiment: 'NEUTRAL', note: 'Crypto regulation has limited direct impact on EUR fundamentals.' }
    ],
    tags: ['MiCA', 'EU', 'Regulation', 'ESMA', 'Compliance'],
    isDemo: true
  }
];

// ---- MOCK MACRO CALENDAR ----

export const MOCK_MACRO_EVENTS: MacroEvent[] = [
  {
    id: 'macro_001',
    time: '09:30',
    timeUtc: new Date().toISOString(),
    country: 'United States',
    countryCode: 'US',
    countryFlag: '🇺🇸',
    event: 'Core CPI (MoM)',
    previous: '0.3%',
    forecast: '0.2%',
    actual: '0.2%',
    impactLevel: 'HIGH',
    affectedCurrencies: ['USD', 'EUR/USD', 'GBP/USD', 'Gold', 'BTC'],
    aiInterpretation: 'In-line with forecast. Limited directional surprise. Market reaction may be contained unless revised expectations shift rate cut timing.',
    isUpcoming: false,
    surprise: 'IN_LINE',
    isDemo: true
  },
  {
    id: 'macro_002',
    time: '14:00',
    timeUtc: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    country: 'United States',
    countryCode: 'US',
    countryFlag: '🇺🇸',
    event: 'FOMC Meeting Minutes',
    previous: '-',
    forecast: '-',
    actual: null,
    impactLevel: 'CRITICAL',
    affectedCurrencies: ['USD', 'Gold', 'BTC', 'S&P 500', 'Bonds'],
    aiInterpretation: null,
    isUpcoming: true,
    isDemo: true
  },
  {
    id: 'macro_003',
    time: '07:00',
    timeUtc: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    country: 'United Kingdom',
    countryCode: 'GB',
    countryFlag: '🇬🇧',
    event: 'GDP (QoQ)',
    previous: '0.2%',
    forecast: '0.3%',
    actual: '0.4%',
    impactLevel: 'HIGH',
    affectedCurrencies: ['GBP', 'GBP/USD', 'EUR/GBP'],
    aiInterpretation: 'GDP beat suggests stronger-than-expected UK economic momentum. Historically associated with GBP strength as it reduces BOE rate cut urgency.',
    isUpcoming: false,
    surprise: 'BEAT',
    isDemo: true
  },
  {
    id: 'macro_004',
    time: '08:30',
    timeUtc: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    country: 'Eurozone',
    countryCode: 'EU',
    countryFlag: '🇪🇺',
    event: 'Core CPI Flash (YoY)',
    previous: '2.7%',
    forecast: '2.5%',
    actual: '2.8%',
    impactLevel: 'HIGH',
    affectedCurrencies: ['EUR', 'EUR/USD', 'EUR/GBP'],
    aiInterpretation: 'Core CPI beat — inflation running hotter than expected in the eurozone. This reduces ECB rate cut urgency, historically associated with EUR strength and narrowing rate differentials.',
    isUpcoming: false,
    surprise: 'MISS',
    isDemo: true
  },
  {
    id: 'macro_005',
    time: '21:30',
    timeUtc: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(),
    country: 'United States',
    countryCode: 'US',
    countryFlag: '🇺🇸',
    event: 'Nonfarm Payrolls (NFP)',
    previous: '272K',
    forecast: '185K',
    actual: null,
    impactLevel: 'CRITICAL',
    affectedCurrencies: ['USD', 'Gold', 'BTC', 'EUR/USD', 'GBP/USD'],
    aiInterpretation: null,
    isUpcoming: true,
    isDemo: true
  },
  {
    id: 'macro_006',
    time: '10:00',
    timeUtc: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
    country: 'India',
    countryCode: 'IN',
    countryFlag: '🇮🇳',
    event: 'RBI Policy Rate Decision',
    previous: '6.50%',
    forecast: '6.50%',
    actual: null,
    impactLevel: 'HIGH',
    affectedCurrencies: ['INR', 'USD/INR'],
    aiInterpretation: null,
    isUpcoming: true,
    isDemo: true
  },
  {
    id: 'macro_007',
    time: '04:00',
    timeUtc: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    country: 'Japan',
    countryCode: 'JP',
    countryFlag: '🇯🇵',
    event: 'BOJ Interest Rate Decision',
    previous: '0.10%',
    forecast: '0.25%',
    actual: '0.25%',
    impactLevel: 'CRITICAL',
    affectedCurrencies: ['JPY', 'USD/JPY', 'EUR/JPY'],
    aiInterpretation: 'BOJ hiked rates in line with expectations. The yen has historically strengthened on BOJ rate increases. Carry trade unwind risk for JPY pairs carrying significant open interest.',
    isUpcoming: false,
    surprise: 'IN_LINE',
    isDemo: true
  }
];

// ---- INSTITUTIONAL FLOWS ----

export const MOCK_INSTITUTIONAL_FLOWS: InstitutionalFlow[] = [
  {
    id: 'flow_001',
    metric: 'BTC ETF Net Flow',
    value: '+$524M',
    change: '+$124M vs yesterday',
    trend: 'UP',
    sentiment: 'BULLISH',
    period: '24h',
    interpretation: 'Strongest daily ETF inflow in 3 months. Demand continues to outpace new supply.',
    isDemo: true
  },
  {
    id: 'flow_002',
    metric: 'Exchange Netflow',
    value: '-4,820 BTC',
    change: 'Outflow accelerating',
    trend: 'UP',
    sentiment: 'BULLISH',
    period: '24h',
    interpretation: 'Net outflow from exchanges reduces available sell-side supply. Historically associated with accumulation.',
    isDemo: true
  },
  {
    id: 'flow_003',
    metric: 'Open Interest',
    value: '$38.4B',
    change: '+6.2% from yesterday',
    trend: 'UP',
    sentiment: 'NEUTRAL',
    period: '24h',
    interpretation: 'Rising OI with rising price suggests new longs entering. Rising OI with falling price is typically bearish.',
    isDemo: true
  },
  {
    id: 'flow_004',
    metric: 'Funding Rate (BTC Perp)',
    value: '+0.012%',
    change: 'Slightly elevated',
    trend: 'UP',
    sentiment: 'NEUTRAL',
    period: '8h',
    interpretation: 'Positive funding means longs pay shorts. Moderately elevated — watch for spikes above 0.05% as potential overheating signal.',
    isDemo: true
  },
  {
    id: 'flow_005',
    metric: 'Liquidations (24h)',
    value: '$184M',
    change: '$142M shorts / $42M longs',
    trend: 'DOWN',
    sentiment: 'BULLISH',
    period: '24h',
    interpretation: 'Short-dominated liquidations. Short squeeze dynamics may have contributed to recent upward price movement.',
    isDemo: true
  },
  {
    id: 'flow_006',
    metric: 'Whale Activity',
    value: 'Elevated',
    change: '3 transactions >$50M in 24h',
    trend: 'NEUTRAL',
    sentiment: 'MIXED',
    period: '24h',
    interpretation: 'Significant on-chain activity from large wallets. Net direction (accumulation vs. distribution) requires further on-chain context.',
    isDemo: true
  }
];

// ---- CRYPTO INTEL EVENTS ----

export const MOCK_CRYPTO_INTEL: CryptoIntelEvent[] = [
  {
    id: 'intel_001',
    type: 'ETF',
    headline: 'Fidelity FBTC sees record $182M single-day inflow',
    details: 'Fidelity\'s Bitcoin ETF (FBTC) recorded $182M in daily inflows, its highest since listing. Total AUM now exceeds $12.4B.',
    impactLevel: 'HIGH',
    affectedAssets: ['BTC'],
    sentiment: 'BULLISH',
    source: 'Farside Investors',
    publishedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    isDemo: true
  },
  {
    id: 'intel_002',
    type: 'ON_CHAIN',
    headline: 'MVRV Z-Score at 2.4 — Approaching "Elevated" Threshold',
    details: 'The Market Value to Realized Value Z-Score has reached 2.4, approaching the zone historically associated with overvaluation concerns. Below the 7.0 "extreme" threshold.',
    impactLevel: 'MEDIUM',
    affectedAssets: ['BTC'],
    sentiment: 'NEUTRAL',
    source: 'Glassnode',
    publishedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    isDemo: true
  },
  {
    id: 'intel_003',
    type: 'REGULATION',
    headline: 'CFTC Expands Crypto Derivatives Oversight Under New Framework',
    details: 'The CFTC published a new regulatory framework expanding oversight of crypto derivatives platforms, requiring additional reporting requirements effective Q1 2027.',
    impactLevel: 'MEDIUM',
    affectedAssets: ['BTC', 'ETH', 'Crypto Derivatives'],
    sentiment: 'NEUTRAL',
    source: 'CFTC',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isDemo: true
  },
  {
    id: 'intel_004',
    type: 'EXCHANGE',
    headline: 'Binance BTC Reserves Drop to 12-Month Low',
    details: 'Binance exchange BTC reserves have declined to a 12-month low of 580,000 BTC, continuing a multi-month outflow trend.',
    impactLevel: 'MEDIUM',
    affectedAssets: ['BTC'],
    sentiment: 'BULLISH',
    source: 'CryptoQuant',
    publishedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    isDemo: true
  },
  {
    id: 'intel_005',
    type: 'INSTITUTIONAL',
    headline: 'MicroStrategy Adds 11,931 BTC at Average $65,883',
    details: 'MicroStrategy disclosed the purchase of 11,931 BTC for approximately $786M at an average price of $65,883 per coin. Total holdings now at 226,331 BTC.',
    impactLevel: 'HIGH',
    affectedAssets: ['BTC', 'MSTR'],
    sentiment: 'BULLISH',
    source: 'SEC Filing',
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    isDemo: true
  }
];

// ---- CENTRAL BANK PROFILES ----

export const MOCK_CENTRAL_BANKS: CentralBankProfile[] = [
  {
    id: 'cb_fed',
    name: 'Federal Reserve',
    shortName: 'Fed',
    country: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    currentRate: '5.25–5.50%',
    previousRate: '5.50%',
    nextMeeting: 'Sep 17–18, 2026',
    lastDecision: 'Hold — 25bps cut expected Q4',
    stance: 'NEUTRAL',
    stanceLabel: 'Data Dependent',
    isDemo: true
  },
  {
    id: 'cb_ecb',
    name: 'European Central Bank',
    shortName: 'ECB',
    country: 'Eurozone',
    flag: '🇪🇺',
    currency: 'EUR',
    currentRate: '3.75%',
    previousRate: '4.00%',
    nextMeeting: 'Oct 17, 2026',
    lastDecision: 'Hold — Lagarde: Data Dependent',
    stance: 'NEUTRAL',
    stanceLabel: 'Cautiously Neutral',
    isDemo: true
  },
  {
    id: 'cb_boe',
    name: 'Bank of England',
    shortName: 'BOE',
    country: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    currentRate: '5.00%',
    previousRate: '5.25%',
    nextMeeting: 'Aug 1, 2026',
    lastDecision: 'Cut 25bps — Divided MPC vote',
    stance: 'BULLISH',
    stanceLabel: 'Gradually Dovish',
    isDemo: true
  },
  {
    id: 'cb_boj',
    name: 'Bank of Japan',
    shortName: 'BOJ',
    country: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currentRate: '0.25%',
    previousRate: '0.10%',
    nextMeeting: 'Oct 31, 2026',
    lastDecision: 'Hiked 15bps — End of Yield Curve Control',
    stance: 'BEARISH',
    stanceLabel: 'Increasingly Hawkish',
    isDemo: true
  },
  {
    id: 'cb_rbi',
    name: 'Reserve Bank of India',
    shortName: 'RBI',
    country: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currentRate: '6.50%',
    previousRate: '6.50%',
    nextMeeting: 'Aug 7, 2026',
    lastDecision: 'Hold — Watching CPI and rupee stability',
    stance: 'NEUTRAL',
    stanceLabel: 'Neutral',
    isDemo: true
  },
  {
    id: 'cb_rba',
    name: 'Reserve Bank of Australia',
    shortName: 'RBA',
    country: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currentRate: '4.35%',
    previousRate: '4.35%',
    nextMeeting: 'Sep 24, 2026',
    lastDecision: 'Hold — Inflation still above target',
    stance: 'BEARISH',
    stanceLabel: 'Higher for Longer',
    isDemo: true
  }
];

// ---- WHY IS MARKET MOVING — DEMO RESPONSES ----

export const MOCK_WHY_MOVING: Record<string, WhyMovingAnalysis> = {
  'BTC': {
    asset: 'BTC/USD',
    price: 66240,
    priceChange: 3.2,
    direction: 'UP',
    factors: [
      {
        rank: 1,
        title: 'BTC ETF Net Inflows',
        description: 'U.S. spot BTC ETFs recorded $524M net inflow today, the largest in 3 months. Exchange outflows suggest supply reduction alongside strong institutional demand.',
        impact: 'HIGH',
        category: 'Institutional Flow'
      },
      {
        rank: 2,
        title: 'USD Weakness Post-CPI',
        description: 'U.S. CPI came in at 2.7% vs. 3.0% forecast. Dollar weakness historically supports risk assets and non-yielding commodities.',
        impact: 'HIGH',
        category: 'Macro'
      },
      {
        rank: 3,
        title: 'Short Liquidations Cascade',
        description: '$142M in short positions liquidated in 24 hours, consistent with a short-squeeze dynamic adding upward price velocity.',
        impact: 'HIGH',
        category: 'Derivatives'
      },
      {
        rank: 4,
        title: 'Positive Risk Sentiment',
        description: 'Global equities and risk assets are broadly up. BTC has shown positive correlation with risk-on environments in recent market regimes.',
        impact: 'MEDIUM',
        category: 'Macro'
      }
    ],
    marketConfirmation: [
      { metric: 'Volume', value: '+34%', trend: 'UP', sentiment: 'BULLISH' },
      { metric: 'Open Interest', value: '+6.2%', trend: 'UP', sentiment: 'NEUTRAL' },
      { metric: 'Funding Rate', value: '+0.012%', trend: 'UP', sentiment: 'NEUTRAL' },
      { metric: 'Momentum (RSI)', value: '61.4', trend: 'UP', sentiment: 'BULLISH' }
    ],
    anamarkView: 'The current move appears supported by spot demand from ETF flows and short-covering. Technical momentum is bullish on the 15m and 1h timeframes. Elevated derivatives activity increases short-term volatility risk. Sustained price above $65,800 would strengthen the bullish bias. This is not a trade recommendation.',
    confidence: 'HIGH',
    generatedAt: new Date().toISOString(),
    disclaimer: 'This analysis is generated using available demo data and should not be treated as financial advice. Market conditions change rapidly. Always apply your own risk management.',
    isDemo: true
  },
  'EUR/USD': {
    asset: 'EUR/USD',
    price: 1.0892,
    priceChange: -0.42,
    direction: 'DOWN',
    factors: [
      {
        rank: 1,
        title: 'Strong U.S. NFP Beat',
        description: 'Nonfarm Payrolls came in at 256K vs. 185K forecast. Strong labor data reduces Fed rate cut urgency, historically supporting USD and pressuring EUR/USD.',
        impact: 'CRITICAL',
        category: 'Macro'
      },
      {
        rank: 2,
        title: 'ECB Hold — Neutral Tone',
        description: 'ECB kept rates at 3.75% with a "data dependent" stance, offering limited EUR support against a strengthening dollar.',
        impact: 'HIGH',
        category: 'Central Bank'
      },
      {
        rank: 3,
        title: 'Eurozone CPI Beat — Mixed Signal',
        description: 'Eurozone core CPI at 2.8% vs. 2.5% forecast limits ECB cut expectations, providing limited EUR support. Net effect dominated by USD strength.',
        impact: 'MEDIUM',
        category: 'Macro'
      }
    ],
    marketConfirmation: [
      { metric: 'DXY (Dollar Index)', value: '+0.62%', trend: 'UP', sentiment: 'BEARISH' },
      { metric: 'EUR/USD Momentum', value: 'Bearish', trend: 'DOWN', sentiment: 'BEARISH' },
      { metric: 'COT Positioning', value: 'Net Short EUR', trend: 'DOWN', sentiment: 'BEARISH' },
      { metric: 'Rate Differential', value: 'USD Advantage', trend: 'UP', sentiment: 'BEARISH' }
    ],
    anamarkView: 'EUR/USD weakness is predominantly driven by USD strength following the NFP beat. The ECB\'s neutral stance provides limited EUR support. Near-term bias is bearish for EUR/USD unless USD data disappoints or ECB signals hawkish surprise. This is not a trade recommendation.',
    confidence: 'MEDIUM',
    generatedAt: new Date().toISOString(),
    disclaimer: 'This analysis is generated using available demo data and should not be treated as financial advice.',
    isDemo: true
  },
  'Gold': {
    asset: 'XAU/USD',
    price: 2341.5,
    priceChange: 1.8,
    direction: 'UP',
    factors: [
      {
        rank: 1,
        title: 'USD Weakness After CPI Miss',
        description: 'U.S. CPI at 2.7% below 3.0% forecast. Dollar weakness supports gold as a non-yielding USD-denominated asset.',
        impact: 'HIGH',
        category: 'Macro'
      },
      {
        rank: 2,
        title: 'Central Bank Gold Demand',
        description: 'Global central bank gold purchases remain elevated. This structural demand provides a price floor in the medium term.',
        impact: 'MEDIUM',
        category: 'Institutional Flow'
      },
      {
        rank: 3,
        title: 'Geopolitical Risk Premium',
        description: 'Ongoing geopolitical tensions maintain safe-haven demand. Gold has historically acted as a hedge in elevated uncertainty environments.',
        impact: 'MEDIUM',
        category: 'Geopolitical'
      }
    ],
    marketConfirmation: [
      { metric: 'Volume', value: '+18%', trend: 'UP', sentiment: 'BULLISH' },
      { metric: 'Real Yields (10Y TIPS)', value: '-0.08%', trend: 'DOWN', sentiment: 'BULLISH' },
      { metric: 'DXY', value: '-0.28%', trend: 'DOWN', sentiment: 'BULLISH' },
      { metric: 'Momentum', value: 'Bullish', trend: 'UP', sentiment: 'BULLISH' }
    ],
    anamarkView: 'Gold\'s upward move is supported by multiple converging factors: USD weakness, soft inflation data, and structural central bank demand. Risk: a stronger-than-expected NFP tonight could reverse USD weakness and pressure gold. This is not a trade recommendation.',
    confidence: 'MEDIUM',
    generatedAt: new Date().toISOString(),
    disclaimer: 'This analysis is generated using available demo data and should not be treated as financial advice.',
    isDemo: true
  }
};

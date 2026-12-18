import type { Candle } from '../types';

export function calculateSMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null);
      continue;
    }
    const slice = data.slice(i - period + 1, i + 1);
    const sum = slice.reduce((a, b) => a + b, 0);
    result.push(sum / period);
  }
  return result;
}

export function calculateEMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = [];
  const multiplier = 2 / (period + 1);
  let prevEma: number | null = null;

  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null);
      continue;
    }
    if (prevEma === null) {
      const initialSlice = data.slice(0, period);
      prevEma = initialSlice.reduce((a, b) => a + b, 0) / period;
      result.push(prevEma);
      continue;
    }

    const currentEma: number = (data[i] - prevEma) * multiplier + prevEma;
    result.push(currentEma);
    prevEma = currentEma;
  }
  return result;
}

export function calculateRSI(candles: Candle[], period: number = 14): (number | null)[] {
  const result: (number | null)[] = [];
  if (candles.length < period + 1) {
    return candles.map(() => null);
  }

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  // First RSI value
  result.push(...Array(period).fill(null));
  let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let firstRsi = 100 - (100 / (1 + rs));
  result.push(firstRsi);

  for (let i = period + 1; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    const currentGain = diff >= 0 ? diff : 0;
    const currentLoss = diff < 0 ? Math.abs(diff) : 0;

    avgGain = (avgGain * (period - 1) + currentGain) / period;
    avgLoss = (avgLoss * (period - 1) + currentLoss) / period;

    if (avgLoss === 0) {
      result.push(100);
    } else {
      rs = avgGain / avgLoss;
      result.push(100 - (100 / (1 + rs)));
    }
  }

  return result;
}

export function calculateBollingerBands(candles: Candle[], period: number = 20, stdDevMultiplier: number = 2) {
  const closes = candles.map(c => c.close);
  const sma = calculateSMA(closes, period);
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (sma[i] === null) {
      upper.push(null);
      lower.push(null);
      continue;
    }

    const slice = closes.slice(i - period + 1, i + 1);
    const mean = sma[i]!;
    const variance = slice.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / period;
    const stdDev = Math.sqrt(variance);

    upper.push(mean + stdDevMultiplier * stdDev);
    lower.push(mean - stdDevMultiplier * stdDev);
  }

  return { middle: sma, upper, lower };
}

export function calculateMACD(candles: Candle[], fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const closes = candles.map(c => c.close);
  const fastEMA = calculateEMA(closes, fastPeriod);
  const slowEMA = calculateEMA(closes, slowPeriod);

  const macdLine: (number | null)[] = [];
  const validMacdValues: number[] = [];

  for (let i = 0; i < closes.length; i++) {
    if (fastEMA[i] === null || slowEMA[i] === null) {
      macdLine.push(null);
    } else {
      const val = fastEMA[i]! - slowEMA[i]!;
      macdLine.push(val);
      validMacdValues.push(val);
    }
  }

  const signalEMA = calculateEMA(validMacdValues, signalPeriod);
  const signalLine: (number | null)[] = [];
  const histogram: (number | null)[] = [];

  let signalIdx = 0;
  for (let i = 0; i < macdLine.length; i++) {
    if (macdLine[i] === null) {
      signalLine.push(null);
      histogram.push(null);
    } else {
      const sigVal = signalEMA[signalIdx];
      signalLine.push(sigVal);
      if (sigVal !== null) {
        histogram.push(macdLine[i]! - sigVal);
      } else {
        histogram.push(null);
      }
      signalIdx++;
    }
  }

  return { macdLine, signalLine, histogram };
}

export function calculateATR(candles: Candle[], period: number = 14): (number | null)[] {
  const trs: number[] = [];
  for (let i = 0; i < candles.length; i++) {
    if (i === 0) {
      trs.push(candles[i].high - candles[i].low);
      continue;
    }
    const current = candles[i];
    const prev = candles[i - 1];
    const tr = Math.max(
      current.high - current.low,
      Math.abs(current.high - prev.close),
      Math.abs(current.low - prev.close)
    );
    trs.push(tr);
  }

  return calculateEMA(trs, period);
}

export interface SmartMoneyZone {
  type: 'BULLISH_OB' | 'BEARISH_OB' | 'BULLISH_FVG' | 'BEARISH_FVG';
  startIndex: number;
  endIndex: number;
  topPrice: number;
  bottomPrice: number;
  label: string;
}

export function detectSmartMoneyConcepts(candles: Candle[]): SmartMoneyZone[] {
  const zones: SmartMoneyZone[] = [];
  if (candles.length < 5) return zones;

  // Detect Fair Value Gaps (3-candle pattern)
  for (let i = 2; i < candles.length - 2; i += 2) {
    const c1 = candles[i - 2];
    const c2 = candles[i - 1];
    const c3 = candles[i];

    // Bullish FVG: Low of candle 3 is higher than High of candle 1
    if (c3.low > c1.high && c2.close > c2.open) {
      zones.push({
        type: 'BULLISH_FVG',
        startIndex: i - 2,
        endIndex: Math.min(candles.length - 1, i + 12),
        topPrice: c3.low,
        bottomPrice: c1.high,
        label: 'Bullish FVG'
      });
    }

    // Bearish FVG: High of candle 3 is lower than Low of candle 1
    if (c3.high < c1.low && c2.close < c2.open) {
      zones.push({
        type: 'BEARISH_FVG',
        startIndex: i - 2,
        endIndex: Math.min(candles.length - 1, i + 12),
        topPrice: c1.low,
        bottomPrice: c3.high,
        label: 'Bearish FVG'
      });
    }
  }

  // Detect Order Blocks
  for (let i = 3; i < candles.length - 1; i += 5) {
    const prev = candles[i - 1];
    const curr = candles[i];
    const next = candles[i + 1];

    if (prev.close < prev.open && curr.close > curr.open && next.close > next.open && (curr.close - curr.open) > (prev.open - prev.close) * 1.5) {
      zones.push({
        type: 'BULLISH_OB',
        startIndex: i - 1,
        endIndex: Math.min(candles.length - 1, i + 18),
        topPrice: prev.high,
        bottomPrice: prev.low,
        label: 'Bullish Order Block'
      });
    }
  }

  return zones.slice(-8);
}

export interface VolumeProfileBin {
  price: number;
  volume: number;
  buyVolume: number;
  sellVolume: number;
}

export function calculateVolumeProfile(candles: Candle[], binCount: number = 24): VolumeProfileBin[] {
  if (candles.length === 0) return [];
  const prices = candles.flatMap(c => [c.high, c.low]);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;
  const binStep = priceRange / binCount;

  const bins: VolumeProfileBin[] = Array.from({ length: binCount }, (_, i) => ({
    price: minPrice + (i + 0.5) * binStep,
    volume: 0,
    buyVolume: 0,
    sellVolume: 0
  }));

  for (const c of candles) {
    const avg = (c.open + c.close + c.high + c.low) / 4;
    const binIdx = Math.min(binCount - 1, Math.max(0, Math.floor((avg - minPrice) / binStep)));
    bins[binIdx].volume += c.volume;
    if (c.close >= c.open) {
      bins[binIdx].buyVolume += c.volume * 0.6;
      bins[binIdx].sellVolume += c.volume * 0.4;
    } else {
      bins[binIdx].buyVolume += c.volume * 0.4;
      bins[binIdx].sellVolume += c.volume * 0.6;
    }
  }

  return bins;
}

export function calculateVWAP(candles: Candle[]): (number | null)[] {
  let cumulativeTPV = 0;
  let cumulativeVol = 0;
  return candles.map((c) => {
    const tp = (c.high + c.low + c.close) / 3;
    cumulativeTPV += tp * c.volume;
    cumulativeVol += c.volume;
    return cumulativeVol === 0 ? null : cumulativeTPV / cumulativeVol;
  });
}

export function calculateStochRSI(
  candles: Candle[],
  rsiPeriod = 14,
  stochPeriod = 14,
  kPeriod = 3,
  dPeriod = 3
) {
  const rsi = calculateRSI(candles, rsiPeriod);
  const stochRsiK: (number | null)[] = [];
  const rawStoch: (number | null)[] = [];

  for (let i = 0; i < rsi.length; i++) {
    if (i < rsiPeriod + stochPeriod - 1 || rsi[i] === null) {
      rawStoch.push(null);
      continue;
    }
    const rsiSlice = rsi.slice(i - stochPeriod + 1, i + 1).filter((v): v is number => v !== null);
    if (rsiSlice.length < stochPeriod) {
      rawStoch.push(null);
      continue;
    }
    const minRsi = Math.min(...rsiSlice);
    const maxRsi = Math.max(...rsiSlice);
    const denom = maxRsi - minRsi;
    const val = denom === 0 ? 0 : ((rsi[i]! - minRsi) / denom) * 100;
    rawStoch.push(val);
  }

  // Smooth K
  for (let i = 0; i < rawStoch.length; i++) {
    if (rawStoch[i] === null || i < kPeriod - 1) {
      stochRsiK.push(null);
      continue;
    }
    const slice = rawStoch.slice(i - kPeriod + 1, i + 1).filter((v): v is number => v !== null);
    const avg = slice.reduce((a, b) => a + b, 0) / slice.length;
    stochRsiK.push(avg);
  }

  // Smooth D
  const validK = stochRsiK.filter((v): v is number => v !== null);
  const smoothedD = calculateSMA(validK, dPeriod);
  const stochRsiD: (number | null)[] = [];
  let kIdx = 0;

  for (let i = 0; i < stochRsiK.length; i++) {
    if (stochRsiK[i] === null) {
      stochRsiD.push(null);
    } else {
      stochRsiD.push(smoothedD[kIdx] ?? null);
      kIdx++;
    }
  }

  return { k: stochRsiK, d: stochRsiD };
}

export function calculateSupertrend(candles: Candle[], atrPeriod = 10, multiplier = 3.0) {
  const atr = calculateATR(candles, atrPeriod);
  const supertrend: (number | null)[] = [];
  const direction: ('BUY' | 'SELL')[] = [];

  let prevUpperBand = 0;
  let prevLowerBand = 0;
  let prevSupertrend = 0;
  let prevDir: 'BUY' | 'SELL' = 'BUY';

  for (let i = 0; i < candles.length; i++) {
    if (atr[i] === null || i < atrPeriod) {
      supertrend.push(null);
      direction.push('BUY');
      continue;
    }

    const hl2 = (candles[i].high + candles[i].low) / 2;
    let basicUpper = hl2 + multiplier * atr[i]!;
    let basicLower = hl2 - multiplier * atr[i]!;

    let finalUpper = basicUpper < prevUpperBand || (candles[i - 1]?.close ?? 0) > prevUpperBand ? basicUpper : prevUpperBand;
    let finalLower = basicLower > prevLowerBand || (candles[i - 1]?.close ?? 0) < prevLowerBand ? basicLower : prevLowerBand;

    let currentDir: 'BUY' | 'SELL' = prevDir;

    if (prevSupertrend === prevUpperBand) {
      currentDir = candles[i].close > finalUpper ? 'BUY' : 'SELL';
    } else {
      currentDir = candles[i].close < finalLower ? 'SELL' : 'BUY';
    }

    const currentSupertrend = currentDir === 'BUY' ? finalLower : finalUpper;

    supertrend.push(currentSupertrend);
    direction.push(currentDir);

    prevUpperBand = finalUpper;
    prevLowerBand = finalLower;
    prevSupertrend = currentSupertrend;
    prevDir = currentDir;
  }

  return { supertrend, direction };
}


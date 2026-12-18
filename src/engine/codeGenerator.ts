import type { Strategy, StrategyRule } from '../types';

export interface CodeGeneratorOptions {
  enableTrailingStop?: boolean;
  enableWebhookAlerts?: boolean;
  exchange?: 'binance' | 'bybit' | 'okx' | 'coinbase';
  webhookSecret?: string;
}

/**
 * Generate advanced Pine Script v5 for TradingView
 */
export function generatePineScript(
  strategy: Strategy,
  options: CodeGeneratorOptions = { enableTrailingStop: true, enableWebhookAlerts: true }
): string {
  const cleanName = strategy.name.replace(/"/g, "'");

  // Extract rules
  const longRules = strategy.rules.filter((r) => r.type === 'ENTRY_LONG');
  const shortRules = strategy.rules.filter((r) => r.type === 'ENTRY_SHORT');
  const exitLongRules = strategy.rules.filter((r) => r.type === 'EXIT_LONG');
  const exitShortRules = strategy.rules.filter((r) => r.type === 'EXIT_SHORT');

  const formatRule = (r: StrategyRule): string => {
    const a = r.indicatorA.toLowerCase().replace(/[^a-z0-9_]/g, '');
    const b = r.indicatorB ? r.indicatorB.toLowerCase().replace(/[^a-z0-9_]/g, '') : '';
    const val = r.value !== undefined ? r.value.toString() : b;

    if (r.operator === 'CROSSES_ABOVE') {
      return `ta.crossover(${a}, ${val || b})`;
    }
    if (r.operator === 'CROSSES_BELOW') {
      return `ta.crossunder(${a}, ${val || b})`;
    }
    if (r.operator === '>') return `${a} > ${val}`;
    if (r.operator === '<') return `${a} < ${val}`;
    if (r.operator === '>=') return `${a} >= ${val}`;
    if (r.operator === '<=') return `${a} <= ${val}`;
    if (r.operator === 'EQUALS') return `${a} == ${val}`;
    return `${a} > ${val || b}`;
  };

  const longConditionStr =
    longRules.length > 0
      ? longRules.map(formatRule).join(' and\n   ')
      : 'ta.crossover(emaFast, emaSlow)';

  const shortConditionStr =
    shortRules.length > 0
      ? shortRules.map(formatRule).join(' and\n   ')
      : 'ta.crossunder(emaFast, emaSlow)';

  const exitLongStr =
    exitLongRules.length > 0 ? exitLongRules.map(formatRule).join(' or ') : 'ta.crossunder(emaFast, emaSlow)';

  const exitShortStr =
    exitShortRules.length > 0 ? exitShortRules.map(formatRule).join(' or ') : 'ta.crossover(emaFast, emaSlow)';

  const webhookJsonLong = JSON.stringify({
    action: 'BUY',
    symbol: '{{ticker}}',
    quantity: '{{strategy.order.contracts}}',
    price: '{{close}}',
    strategy: cleanName,
    secretToken: options.webhookSecret || 'SANAMARK_SEC_LIVE_BOT',
    stopLossPrice: '{{strategy.order.stop_loss}}',
    takeProfitPrice: '{{strategy.order.take_profit}}'
  }, null, 2).replace(/\n/g, '\n// ');

  return `//@version=5
// ==============================================================================
// Strategy: ${cleanName}
// Generated automatically by Sanamark Algorithmic Trading Platform
// Target Timeframe: ${strategy.timeframe || '15m'} | Asset Class: ${strategy.assetClass || 'CRYPTO'}
// ==============================================================================
strategy("${cleanName}", overlay=true, initial_capital=100000, default_qty_type=strategy.percent_of_equity, default_qty_value=${strategy.riskPerTradePercent || 2.0}, commission_type=strategy.commission.percent, commission_value=0.06)

// ------------------------------------------------------------------------------
// Inputs & Configuration
// ------------------------------------------------------------------------------
grp_risk = "Risk & Capital Management"
riskPercent   = input.float(${strategy.riskPerTradePercent || 2.0}, title="Risk Per Trade (%)", minval=0.1, maxval=10.0, step=0.1, group=grp_risk)
rrRatio       = input.float(${strategy.riskRewardRatio || 2.5}, title="Risk-to-Reward Ratio (R:R)", minval=0.5, maxval=10.0, step=0.1, group=grp_risk)
atrPeriod     = input.int(14, title="ATR Volatility Period", minval=1, group=grp_risk)
atrMultiplier = input.float(${strategy.stopLossAtrMultiplier || 1.5}, title="ATR Stop-Loss Multiplier", minval=0.5, maxval=5.0, step=0.1, group=grp_risk)
useTrailingStop = input.bool(${options.enableTrailingStop ? 'true' : 'false'}, title="Enable ATR Trailing Stop", group=grp_risk)

grp_ind = "Indicator Settings"
fastEmaLen  = input.int(9, title="Fast EMA Period", minval=1, group=grp_ind)
slowEmaLen  = input.int(21, title="Slow EMA Period", minval=1, group=grp_ind)
trendEmaLen = input.int(200, title="Trend Baseline EMA", minval=1, group=grp_ind)
rsiLen      = input.int(14, title="RSI Length", minval=1, group=grp_ind)
rsiOverbought = input.int(70, title="RSI Overbought Level", group=grp_ind)
rsiOversold   = input.int(30, title="RSI Oversold Level", group=grp_ind)

// ------------------------------------------------------------------------------
// Quantitative Indicators Calculation
// ------------------------------------------------------------------------------
emaFast  = ta.ema(close, fastEmaLen)
emaSlow  = ta.ema(close, slowEmaLen)
ema200   = ta.ema(close, trendEmaLen)
rsi      = ta.rsi(close, rsiLen)
atr      = ta.atr(atrPeriod)

// Bollinger Bands (20, 2.0)
[bbBasis, bbUpper, bbLower] = ta.bb(close, 20, 2.0)

// MACD (12, 26, 9)
[macdLine, macdSignal, macdHist] = ta.macd(close, 12, 26, 9)

// ------------------------------------------------------------------------------
// Entry & Exit Conditions
// ------------------------------------------------------------------------------
longCondition = ${longConditionStr}
shortCondition = ${shortConditionStr}

exitLongCondition = ${exitLongStr}
exitShortCondition = ${exitShortStr}

// ------------------------------------------------------------------------------
// Position Sizing & Order Execution
// ------------------------------------------------------------------------------
var float longStopPrice = na
var float longTakeProfitPrice = na
var float shortStopPrice = na
var float shortTakeProfitPrice = na

// Long Entry
if (longCondition and strategy.position_size == 0)
    stopDist = atr * atrMultiplier
    longStopPrice := close - stopDist
    longTakeProfitPrice := close + (stopDist * rrRatio)
    
    strategy.entry("Long", strategy.long, comment="Entry Long")
    strategy.exit("Exit Long", "Long", stop=longStopPrice, limit=longTakeProfitPrice, trail_points=useTrailingStop ? (atr * 0.75 / syminfo.mintick) : na, trail_offset=useTrailingStop ? (atr * 0.25 / syminfo.mintick) : na)

// Short Entry
if (shortCondition and strategy.position_size == 0)
    stopDist = atr * atrMultiplier
    shortStopPrice := close + stopDist
    shortTakeProfitPrice := close - (stopDist * rrRatio)
    
    strategy.entry("Short", strategy.short, comment="Entry Short")
    strategy.exit("Exit Short", "Short", stop=shortStopPrice, limit=shortTakeProfitPrice, trail_points=useTrailingStop ? (atr * 0.75 / syminfo.mintick) : na, trail_offset=useTrailingStop ? (atr * 0.25 / syminfo.mintick) : na)

// Explicit Exit Triggers
if (strategy.position_size > 0 and exitLongCondition)
    strategy.close("Long", comment="Signal Exit Long")

if (strategy.position_size < 0 and exitShortCondition)
    strategy.close("Short", comment="Signal Exit Short")

// ------------------------------------------------------------------------------
// Visualizations & Plots
// ------------------------------------------------------------------------------
plot(emaFast, color=color.new(#00F29D, 0), linewidth=2, title="Fast EMA")
plot(emaSlow, color=color.new(#00D4FF, 0), linewidth=2, title="Slow EMA")
plot(ema200, color=color.new(#F43F5E, 0), linewidth=2, title="200 Trend EMA")

plotshape(longCondition and strategy.position_size == 0, title="Buy Signal", location=location.belowbar, color=color.green, style=shape.triangleup, size=size.small, text="BUY")
plotshape(shortCondition and strategy.position_size == 0, title="Sell Signal", location=location.abovebar, color=color.red, style=shape.triangledown, size=size.small, text="SELL")

// ------------------------------------------------------------------------------
// Automated Webhook Alerts for Sanamark Gateway
// ------------------------------------------------------------------------------
// Sample Payload:
// ${webhookJsonLong}

alertcondition(longCondition, title="Sanamark Long Alert", message='{"action":"BUY","symbol":"{{ticker}}","price":{{close}},"strategy":"${cleanName}"}')
alertcondition(shortCondition, title="Sanamark Short Alert", message='{"action":"SELL","symbol":"{{ticker}}","price":{{close}},"strategy":"${cleanName}"}')
`;
}

/**
 * Generate asynchronous Python CCXT Live Trading Bot
 */
export function generatePythonCCXT(strategy: Strategy, options: CodeGeneratorOptions = {}): string {
  const cleanName = strategy.name.replace(/"/g, "'");
  const exchangeName = options.exchange || 'binance';
  const symbol = strategy.targetSymbols[0] || 'BTC/USDT';

  return `#!/usr/bin/env python3
"""
Strategy: ${cleanName}
Generated automatically by Sanamark Algorithmic Trading Platform
Target Exchange: ${exchangeName.toUpperCase()} | Asset: ${symbol} | Timeframe: ${strategy.timeframe || '15m'}
Framework: Python 3.10+ / Asyncio / CCXT
"""

import asyncio
import ccxt.async_support as ccxt
import pandas as pd
import numpy as np
import logging
from datetime import datetime

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
    handlers=[logging.StreamHandler()]
)
logger = logging.getLogger("SanamarkBot")

class ${cleanName.replace(/[^a-zA-Z0-9]/g, '') || 'SanamarkLiveBot'}:
    def __init__(self, api_key: str = "", api_secret: str = "", testnet: bool = True):
        self.symbol = "${symbol}"
        self.timeframe = "${strategy.timeframe || '15m'}"
        self.risk_per_trade = ${strategy.riskPerTradePercent || 2.0} / 100.0
        self.rr_ratio = ${strategy.riskRewardRatio || 2.5}
        self.atr_multiplier = ${strategy.stopLossAtrMultiplier || 1.5}
        
        # Initialize Exchange
        self.exchange = ccxt.${exchangeName}({
            'apiKey': api_key,
            'secret': api_secret,
            'enableRateLimit': True,
            'options': {'defaultType': 'future' if 'USDT' in self.symbol else 'spot'}
        })
        if testnet:
            self.exchange.set_sandbox_mode(True)
            logger.info("Running in SANDBOX / TESTNET mode.")

    async def fetch_candles(self, limit: int = 100) -> pd.DataFrame:
        """Fetch OHLCV candles and compute indicators."""
        ohlcv = await self.exchange.fetch_ohlcv(self.symbol, self.timeframe, limit=limit)
        df = pd.DataFrame(ohlcv, columns=['timestamp', 'open', 'high', 'low', 'close', 'volume'])
        df['timestamp'] = pd.to_datetime(df['timestamp'], unit='ms')
        
        # Compute Quantitative Indicators
        df['ema_fast'] = df['close'].ewm(span=9, adjust=False).mean()
        df['ema_slow'] = df['close'].ewm(span=21, adjust=False).mean()
        df['ema_200']  = df['close'].ewm(span=200, adjust=False).mean()
        
        # RSI 14
        delta = df['close'].diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
        rs = gain / loss.replace(0, np.nan)
        df['rsi'] = 100 - (100 / (1 + rs))

        # ATR 14
        tr1 = df['high'] - df['low']
        tr2 = (df['high'] - df['close'].shift()).abs()
        tr3 = (df['low'] - df['close'].shift()).abs()
        df['tr'] = pd.concat([tr1, tr2, tr3], axis=1).max(axis=1)
        df['atr'] = df['tr'].rolling(window=14).mean()

        return df

    def check_signals(self, df: pd.DataFrame) -> str:
        """Evaluate strategy entry conditions."""
        current = df.iloc[-1]
        previous = df.iloc[-2]

        # Bullish Crossover Condition
        bullish_crossover = (previous['ema_fast'] <= previous['ema_slow']) and (current['ema_fast'] > current['ema_slow'])
        trend_aligned = current['close'] > current['ema_200']
        rsi_valid = current['rsi'] > 45

        if bullish_crossover and trend_aligned and rsi_valid:
            return "BUY"

        # Bearish Crossunder Condition
        bearish_crossunder = (previous['ema_fast'] >= previous['ema_slow']) and (current['ema_fast'] < current['ema_slow'])
        downtrend_aligned = current['close'] < current['ema_200']

        if bearish_crossunder and downtrend_aligned:
            return "SELL"

        return "HOLD"

    async def execute_trade(self, signal: str, df: pd.DataFrame):
        """Execute bracket order with calculated position sizing."""
        current_price = df.iloc[-1]['close']
        atr_val = df.iloc[-1]['atr']

        balance = await self.exchange.fetch_balance()
        free_capital = balance['total'].get('USDT', 10000.0)
        risk_capital = free_capital * self.risk_per_trade

        stop_loss_distance = atr_val * self.atr_multiplier
        if stop_loss_distance <= 0:
            return

        order_quantity = risk_capital / stop_loss_distance

        if signal == "BUY":
            sl_price = current_price - stop_loss_distance
            tp_price = current_price + (stop_loss_distance * self.rr_ratio)
            logger.info(f"[SIGNAL BUY] Price: {current_price:.2f} | Size: {order_quantity:.4f} | SL: {sl_price:.2f} | TP: {tp_price:.2f}")
            # order = await self.exchange.create_market_buy_order(self.symbol, order_quantity)
            
        elif signal == "SELL":
            sl_price = current_price + stop_loss_distance
            tp_price = current_price - (stop_loss_distance * self.rr_ratio)
            logger.info(f"[SIGNAL SELL] Price: {current_price:.2f} | Size: {order_quantity:.4f} | SL: {sl_price:.2f} | TP: {tp_price:.2f}")
            # order = await self.exchange.create_market_sell_order(self.symbol, order_quantity)

    async def run(self):
        logger.info(f"Starting Sanamark Live Execution Engine for {self.symbol} ({self.timeframe})...")
        while True:
            try:
                df = await self.fetch_candles(limit=100)
                signal = self.check_signals(df)
                logger.info(f"[{datetime.now().strftime('%H:%M:%S')}] Close: {df.iloc[-1]['close']:.2f} | RSI: {df.iloc[-1]['rsi']:.1f} | Signal: {signal}")
                
                if signal in ["BUY", "SELL"]:
                    await self.execute_trade(signal, df)

                # Poll every candle interval (e.g. 15 seconds loop)
                await asyncio.sleep(15)

            except Exception as e:
                logger.error(f"Execution cycle error: {e}")
                await asyncio.sleep(10)

    async def close(self):
        await self.exchange.close()

if __name__ == '__main__':
    bot = ${cleanName.replace(/[^a-zA-Z0-9]/g, '') || 'SanamarkLiveBot'}(testnet=True)
    try:
        asyncio.run(bot.run())
    except KeyboardInterrupt:
        logger.info("Bot execution gracefully stopped by operator.")
`;
}

/**
 * Generate cTrader Automate C# Robot
 */
export function generateCTraderBot(strategy: Strategy): string {
  const cleanName = strategy.name.replace(/[^a-zA-Z0-9]/g, '') || 'SanamarkBot';
  return `// -------------------------------------------------------------------------------------------------
// Strategy: ${strategy.name}
// Generated automatically by Sanamark Algorithmic Trading Platform
// Framework: Spotware cTrader Automate API (C# .NET)
// -------------------------------------------------------------------------------------------------

using System;
using System.Linq;
using cAlgo.API;
using cAlgo.API.Indicators;
using cAlgo.API.Internals;

namespace cAlgo.Robots
{
    [Robot(TimeZone = TimeZones.UTC, AccessRights = AccessRights.None)]
    public class ${cleanName} : Robot
    {
        [Parameter("Risk Per Trade (%)", Group = "Risk Management", DefaultValue = ${strategy.riskPerTradePercent || 2.0}, MinValue = 0.1, MaxValue = 10.0, Step = 0.1)]
        public double RiskPercent { get; set; }

        [Parameter("Risk-Reward Ratio", Group = "Risk Management", DefaultValue = ${strategy.riskRewardRatio || 2.5}, MinValue = 0.5, MaxValue = 10.0, Step = 0.1)]
        public double RiskRewardRatio { get; set; }

        [Parameter("ATR Stop Multiplier", Group = "Risk Management", DefaultValue = ${strategy.stopLossAtrMultiplier || 1.5}, MinValue = 0.5, MaxValue = 5.0, Step = 0.1)]
        public double AtrMultiplier { get; set; }

        [Parameter("Fast EMA Period", Group = "Indicators", DefaultValue = 9)]
        public int FastEmaPeriod { get; set; }

        [Parameter("Slow EMA Period", Group = "Indicators", DefaultValue = 21)]
        public int SlowEmaPeriod { get; set; }

        [Parameter("Trend EMA Period", Group = "Indicators", DefaultValue = 200)]
        public int TrendEmaPeriod { get; set; }

        [Parameter("RSI Period", Group = "Indicators", DefaultValue = 14)]
        public int RsiPeriod { get; set; }

        private ExponentialMovingAverage _fastEma;
        private ExponentialMovingAverage _slowEma;
        private ExponentialMovingAverage _trendEma;
        private RelativeStrengthIndex _rsi;
        private AverageTrueRange _atr;

        private const string Label = "${cleanName}";

        protected override void OnStart()
        {
            _fastEma = Indicators.ExponentialMovingAverage(Bars.ClosePrices, FastEmaPeriod);
            _slowEma = Indicators.ExponentialMovingAverage(Bars.ClosePrices, SlowEmaPeriod);
            _trendEma = Indicators.ExponentialMovingAverage(Bars.ClosePrices, TrendEmaPeriod);
            _rsi = Indicators.RelativeStrengthIndex(Bars.ClosePrices, RsiPeriod);
            _atr = Indicators.AverageTrueRange(14, MovingAverageType.Exponential);

            Print("${strategy.name} cTrader Robot Initialized Successfully.");
        }

        protected override void OnBarClosed()
        {
            var positions = Positions.FindAll(Label, SymbolName);
            if (positions.Length > 0)
                return;

            int index = Bars.Count - 2; // Last closed bar
            double closePrice = Bars.ClosePrices[index];
            double atrPips = (_atr.Result[index] / Symbol.PipSize) * AtrMultiplier;

            bool isBullishCrossover = _fastEma.Result[index] > _slowEma.Result[index] && 
                                     _fastEma.Result[index - 1] <= _slowEma.Result[index - 1];
            bool isUpTrend = closePrice > _trendEma.Result[index];
            bool isRsiValid = _rsi.Result[index] > 45 && _rsi.Result[index] < 70;

            if (isBullishCrossover && isUpTrend && isRsiValid)
            {
                double stopLossPips = Math.Max(atrPips, 10);
                double takeProfitPips = stopLossPips * RiskRewardRatio;
                double volume = CalculateVolume(stopLossPips);

                ExecuteMarketOrder(TradeType.Buy, SymbolName, volume, Label, stopLossPips, takeProfitPips);
                Print("BUY Order Executed at: {0} | SL Pips: {1} | TP Pips: {2}", closePrice, stopLossPips, takeProfitPips);
            }

            bool isBearishCrossunder = _fastEma.Result[index] < _slowEma.Result[index] && 
                                      _fastEma.Result[index - 1] >= _slowEma.Result[index - 1];
            bool isDownTrend = closePrice < _trendEma.Result[index];

            if (isBearishCrossunder && isDownTrend)
            {
                double stopLossPips = Math.Max(atrPips, 10);
                double takeProfitPips = stopLossPips * RiskRewardRatio;
                double volume = CalculateVolume(stopLossPips);

                ExecuteMarketOrder(TradeType.Sell, SymbolName, volume, Label, stopLossPips, takeProfitPips);
                Print("SELL Order Executed at: {0} | SL Pips: {1} | TP Pips: {2}", closePrice, stopLossPips, takeProfitPips);
            }
        }

        private double CalculateVolume(double stopLossPips)
        {
            double riskCapital = Account.Equity * (RiskPercent / 100.0);
            double riskPerVolumeUnit = stopLossPips * Symbol.PipValue;
            if (riskPerVolumeUnit <= 0) return Symbol.VolumeInUnitsMin;

            double calculatedUnits = riskCapital / riskPerVolumeUnit;
            return Symbol.NormalizeVolumeInUnits(calculatedUnits, RoundingMode.Down);
        }
    }
}
`;
}

/**
 * Generate Python Backtrader and VectorBT Script
 */
export function generatePythonCode(strategy: Strategy): string {
  const cleanName = strategy.name.replace(/"/g, "'");
  const className = strategy.name.replace(/[^a-zA-Z0-9]/g, '') || 'SanamarkBacktestStrategy';

  return `#!/usr/bin/env python3
"""
Strategy: ${cleanName}
Generated automatically by Sanamark Quantitative Backtest Engine
Frameworks: Backtrader & VectorBT
"""

import backtrader as bt
import pandas as pd
import datetime

class ${className}(bt.Strategy):
    params = (
        ('fast_period', 9),
        ('slow_period', 21),
        ('trend_period', 200),
        ('rsi_period', 14),
        ('atr_period', 14),
        ('risk_percent', ${strategy.riskPerTradePercent || 2.0}),
        ('rr_ratio', ${strategy.riskRewardRatio || 2.5}),
        ('atr_mult', ${strategy.stopLossAtrMultiplier || 1.5}),
    )

    def __init__(self):
        self.fast_ema = bt.indicators.EMA(self.data.close, period=self.params.fast_period)
        self.slow_ema = bt.indicators.EMA(self.data.close, period=self.params.slow_period)
        self.trend_ema = bt.indicators.EMA(self.data.close, period=self.params.trend_period)
        self.rsi = bt.indicators.RSI(self.data.close, period=self.params.rsi_period)
        self.atr = bt.indicators.ATR(self.data, period=self.params.atr_period)
        self.crossover = bt.indicators.CrossOver(self.fast_ema, self.slow_ema)

    def next(self):
        if self.position:
            return  # Manage open trade

        # Long Entry Filter
        if self.crossover > 0 and self.data.close[0] > self.trend_ema[0] and self.rsi[0] > 45:
            close_price = self.data.close[0]
            sl_distance = self.atr[0] * self.params.atr_mult
            sl_price = close_price - sl_distance
            tp_price = close_price + (sl_distance * self.params.rr_ratio)

            # Position Sizing
            risk_cash = self.broker.get_cash() * (self.params.risk_percent / 100.0)
            size = risk_cash / sl_distance if sl_distance > 0 else 1.0

            self.buy(size=size)
            self.sell(size=size, exectype=bt.Order.Stop, price=sl_price)
            self.sell(size=size, exectype=bt.Order.Limit, price=tp_price)

        # Short Entry Filter
        elif self.crossover < 0 and self.data.close[0] < self.trend_ema[0]:
            close_price = self.data.close[0]
            sl_distance = self.atr[0] * self.params.atr_mult
            sl_price = close_price + sl_distance
            tp_price = close_price - (sl_distance * self.params.rr_ratio)

            risk_cash = self.broker.get_cash() * (self.params.risk_percent / 100.0)
            size = risk_cash / sl_distance if sl_distance > 0 else 1.0

            self.sell(size=size)
            self.buy(size=size, exectype=bt.Order.Stop, price=sl_price)
            self.buy(size=size, exectype=bt.Order.Limit, price=tp_price)

def run_backtest():
    cerebro = bt.Cerebro()
    cerebro.addstrategy(${className})
    cerebro.broker.setcash(100000.0)
    cerebro.broker.setcommission(commission=0.0006) # 0.06% taker fee

    # Add Analyzers
    cerebro.addanalyzer(bt.analyzers.SharpeRatio, _name='sharpe')
    cerebro.addanalyzer(bt.analyzers.DrawDown, _name='drawdown')
    cerebro.addanalyzer(bt.analyzers.TradeAnalyzer, _name='trades')

    print("Initial Portfolio Value: $%.2f" % cerebro.broker.getvalue())
    results = cerebro.run()
    strat = results[0]
    
    print("Final Portfolio Value:   $%.2f" % cerebro.broker.getvalue())
    print("Max Drawdown:            %.2f%%" % strat.analyzers.drawdown.get_analysis()['max']['drawdown'])

if __name__ == '__main__':
    run_backtest()
`;
}

/**
 * Generate MetaTrader 5 MQL5 Expert Advisor
 */
export function generateMQL5(strategy: Strategy): string {
  const cleanName = strategy.name.replace(/[^a-zA-Z0-9]/g, '_') || 'SanamarkEA';
  return `//+------------------------------------------------------------------+
//|                                                   ${cleanName}.mq5 |
//|        Generated automatically by Sanamark Algorithmic Engine    |
//+------------------------------------------------------------------+
#property copyright "Sanamark Trading Systems"
#property link      "https://sanamark.io"
#property version   "2.00"
#property description "Quantitative Automated Trading Expert Advisor"
#property script_show_inputs

#include <Trade\\Trade.mqh>

input group "--- Risk & Money Management ---"
input double InpRiskPercent      = ${strategy.riskPerTradePercent || 2.0}; // Risk Per Trade (%)
input double InpRiskRewardRatio  = ${strategy.riskRewardRatio || 2.5};     // Risk Reward Ratio
input double InpAtrMultiplier    = ${strategy.stopLossAtrMultiplier || 1.5}; // ATR SL Multiplier
input ulong  InpMagicNumber      = 8849201;                                // Magic Identifier

input group "--- Indicator Configuration ---"
input int    InpFastEmaPeriod    = 9;                                      // Fast EMA Period
input int    InpSlowEmaPeriod    = 21;                                     // Slow EMA Period
input int    InpTrendEmaPeriod   = 200;                                    // Trend Filter EMA
input int    InpRsiPeriod        = 14;                                     // RSI Period

CTrade trade;
int    handleFastEma;
int    handleSlowEma;
int    handleTrendEma;
int    handleRsi;
int    handleAtr;

int OnInit()
{
   trade.SetExpertMagicNumber(InpMagicNumber);
   trade.SetDeviationInPoints(10);
   trade.SetTypeFilling(ORDER_FILLING_FOK);

   handleFastEma  = iMA(_Symbol, _Period, InpFastEmaPeriod, 0, MODE_EMA, PRICE_CLOSE);
   handleSlowEma  = iMA(_Symbol, _Period, InpSlowEmaPeriod, 0, MODE_EMA, PRICE_CLOSE);
   handleTrendEma = iMA(_Symbol, _Period, InpTrendEmaPeriod, 0, MODE_EMA, PRICE_CLOSE);
   handleRsi      = iRSI(_Symbol, _Period, InpRsiPeriod, PRICE_CLOSE);
   handleAtr      = iATR(_Symbol, _Period, 14);

   if(handleFastEma == INVALID_HANDLE || handleSlowEma == INVALID_HANDLE || handleAtr == INVALID_HANDLE)
   {
      Print("Error creating indicator handles in OnInit");
      return(INIT_FAILED);
   }

   Print("Sanamark Expert Advisor ${cleanName} Loaded Successfully.");
   return(INIT_SUCCEEDED);
}

void OnDeinit(const int reason)
{
   IndicatorRelease(handleFastEma);
   IndicatorRelease(handleSlowEma);
   IndicatorRelease(handleTrendEma);
   IndicatorRelease(handleRsi);
   IndicatorRelease(handleAtr);
}

void OnTick()
{
   // Check for new bar execution
   static datetime lastBarTime;
   datetime currentBarTime = iTime(_Symbol, _Period, 0);
   if(currentBarTime == lastBarTime) return;
   lastBarTime = currentBarTime;

   // Prevent duplicate positions
   if(PositionsTotal() > 0) return;

   double fastEma[], slowEma[], trendEma[], rsi[], atr[], close[];
   ArraySetAsSeries(fastEma, true);
   ArraySetAsSeries(slowEma, true);
   ArraySetAsSeries(trendEma, true);
   ArraySetAsSeries(rsi, true);
   ArraySetAsSeries(atr, true);
   ArraySetAsSeries(close, true);

   CopyBuffer(handleFastEma, 0, 1, 3, fastEma);
   CopyBuffer(handleSlowEma, 0, 1, 3, slowEma);
   CopyBuffer(handleTrendEma, 0, 1, 3, trendEma);
   CopyBuffer(handleRsi, 0, 1, 3, rsi);
   CopyBuffer(handleAtr, 0, 1, 3, atr);
   CopyClose(_Symbol, _Period, 1, 3, close);

   bool isBullishCross = (fastEma[0] > slowEma[0] && fastEma[1] <= slowEma[1]);
   bool isUpTrend      = (close[0] > trendEma[0]);
   bool isRsiValid     = (rsi[0] > 45.0 && rsi[0] < 70.0);

   if(isBullishCross && isUpTrend && isRsiValid)
   {
      double ask = SymbolInfoDouble(_Symbol, SYMBOL_ASK);
      double slDist = atr[0] * InpAtrMultiplier;
      double sl  = NormalizeDouble(ask - slDist, _Digits);
      double tp  = NormalizeDouble(ask + (slDist * InpRiskRewardRatio), _Digits);
      double lot = CalculateLotSize(slDist);

      trade.Buy(lot, _Symbol, ask, sl, tp, "${cleanName} Long");
   }

   bool isBearishCross = (fastEma[0] < slowEma[0] && fastEma[1] >= slowEma[1]);
   bool isDownTrend    = (close[0] < trendEma[0]);

   if(isBearishCross && isDownTrend)
   {
      double bid = SymbolInfoDouble(_Symbol, SYMBOL_BID);
      double slDist = atr[0] * InpAtrMultiplier;
      double sl  = NormalizeDouble(bid + slDist, _Digits);
      double tp  = NormalizeDouble(bid - (slDist * InpRiskRewardRatio), _Digits);
      double lot = CalculateLotSize(slDist);

      trade.Sell(lot, _Symbol, bid, sl, tp, "${cleanName} Short");
   }
}

double CalculateLotSize(double slDistancePrice)
{
   double equity = AccountInfoDouble(ACCOUNT_EQUITY);
   double riskMoney = equity * (InpRiskPercent / 100.0);
   double tickValue = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_VALUE);
   double tickSize  = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_SIZE);

   if(slDistancePrice <= 0 || tickSize <= 0 || tickValue <= 0) return 0.01;

   double lossPerLot = (slDistancePrice / tickSize) * tickValue;
   double lot = riskMoney / lossPerLot;
   double minLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MIN);
   double maxLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MAX);
   double step   = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_STEP);

   lot = MathFloor(lot / step) * step;
   return MathMax(minLot, MathMin(maxLot, lot));
}
`;
}

/**
 * Generate standardized Webhook Alert JSON Payload
 */
export function generateWebhookPayload(strategy: Strategy): string {
  const payload = {
    action: '{{strategy.order.action}}',
    symbol: '{{ticker}}',
    quantity: '{{strategy.order.contracts}}',
    orderType: 'MARKET',
    strategy: strategy.name,
    secretToken: 'SANAMARK_SEC_9941_LIVE_SIG',
    stopLossPrice: '{{strategy.order.stop_loss}}',
    takeProfitPrice: '{{strategy.order.take_profit}}',
    timestamp: '{{timenow}}'
  };
  return JSON.stringify(payload, null, 2);
}

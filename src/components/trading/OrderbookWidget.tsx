import React, { useState, useEffect } from 'react';
import { Layers } from 'lucide-react';
import type { Asset } from '../../types';

interface OrderbookWidgetProps {
  asset: Asset;
}

interface OrderBookLevel {
  price: number;
  size: number;
  total: number;
}

interface RecentTrade {
  id: string;
  price: number;
  size: number;
  side: 'BUY' | 'SELL';
  time: string;
}

export const OrderbookWidget: React.FC<OrderbookWidgetProps> = ({ asset }) => {
  const [bids, setBids] = useState<OrderBookLevel[]>([]);
  const [asks, setAsks] = useState<OrderBookLevel[]>([]);
  const [trades, setTrades] = useState<RecentTrade[]>([]);
  const [activeTab, setActiveTab] = useState<'ORDERBOOK' | 'TRADES'>('ORDERBOOK');

  useEffect(() => {
    const basePrice = asset.price || 95000;
    const step = basePrice * 0.0003;

    // Generate initial orderbook snapshot around current price
    const generateSnapshot = () => {
      let cumBid = 0;
      const newBids: OrderBookLevel[] = Array.from({ length: 8 }, (_, i) => {
        const price = basePrice - (i + 1) * step;
        const size = parseFloat((Math.random() * 2.5 + 0.1).toFixed(3));
        cumBid += size;
        return { price, size, total: cumBid };
      });

      let cumAsk = 0;
      const newAsks: OrderBookLevel[] = Array.from({ length: 8 }, (_, i) => {
        const price = basePrice + (i + 1) * step;
        const size = parseFloat((Math.random() * 2.5 + 0.1).toFixed(3));
        cumAsk += size;
        return { price, size, total: cumAsk };
      }).reverse();

      setBids(newBids);
      setAsks(newAsks);
    };

    generateSnapshot();

    // Stream live simulated trade tape updates
    const interval = setInterval(() => {
      const side: 'BUY' | 'SELL' = Math.random() > 0.48 ? 'BUY' : 'SELL';
      const pDiff = (Math.random() - 0.5) * step * 0.5;
      const tradePrice = basePrice + pDiff;
      const tradeSize = parseFloat((Math.random() * 1.8 + 0.05).toFixed(3));
      const nowStr = new Date().toLocaleTimeString();

      setTrades((prev) => [
        { id: Math.random().toString(), price: tradePrice, size: tradeSize, side, time: nowStr },
        ...prev.slice(0, 15)
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, [asset]);

  const maxTotalBid = bids[bids.length - 1]?.total || 1;
  const maxTotalAsk = asks[0]?.total || 1;
  const spread = asks.length > 0 && bids.length > 0 ? asks[asks.length - 1].price - bids[0].price : 0;
  const spreadPercent = asset.price ? (spread / asset.price) * 100 : 0;

  return (
    <div
      className="w-full h-full flex flex-col rounded-xl overflow-hidden border border-[var(--border)]"
      style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
    >
      {/* Widget Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-black/10">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-bold uppercase tracking-wider">L2 Liquidity & Depth</span>
        </div>
        <div className="flex gap-1 p-1 bg-[var(--bg-tertiary)] rounded-lg">
          <button
            onClick={() => setActiveTab('ORDERBOOK')}
            className={`px-2.5 py-1 text-[10px] font-semibold rounded ${
              activeTab === 'ORDERBOOK' ? 'bg-blue-600 text-white' : 'text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            Orderbook
          </button>
          <button
            onClick={() => setActiveTab('TRADES')}
            className={`px-2.5 py-1 text-[10px] font-semibold rounded ${
              activeTab === 'TRADES' ? 'bg-blue-600 text-white' : 'text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            Live Tape
          </button>
        </div>
      </div>

      {activeTab === 'ORDERBOOK' ? (
        <div className="flex-1 flex flex-col p-3 overflow-hidden text-[11px] font-mono">
          {/* Header Row */}
          <div className="grid grid-cols-3 text-[var(--text-secondary)] pb-2 font-sans font-semibold border-b border-[var(--border)]">
            <span>Price ({asset.symbol.split('/')[1] || 'USD'})</span>
            <span className="text-right">Size</span>
            <span className="text-right">Total</span>
          </div>

          {/* Asks (Sells) */}
          <div className="flex-1 flex flex-col justify-end space-y-1 py-1 overflow-hidden">
            {asks.map((ask) => {
              const depthPct = (ask.total / maxTotalAsk) * 100;
              return (
                <div key={ask.price} className="relative grid grid-cols-3 py-0.5 px-1 rounded hover:bg-rose-500/10 transition-colors">
                  <div
                    className="absolute right-0 top-0 bottom-0 bg-rose-500/15 pointer-events-none rounded-r"
                    style={{ width: `${depthPct}%` }}
                  />
                  <span className="text-rose-400 font-semibold">{ask.price.toFixed(asset.digits || 2)}</span>
                  <span className="text-right font-medium">{ask.size}</span>
                  <span className="text-right text-[var(--text-secondary)]">{ask.total.toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          {/* Spread Indicator */}
          <div className="my-2 py-2 px-3 rounded-lg bg-black/20 border border-[var(--border)] flex items-center justify-between font-sans">
            <span className="text-xs font-bold text-emerald-400">
              {asset.price.toFixed(asset.digits || 2)}
            </span>
            <span className="text-[10px] text-[var(--text-secondary)]">
              Spread: {spread.toFixed(2)} ({spreadPercent.toFixed(3)}%)
            </span>
          </div>

          {/* Bids (Buys) */}
          <div className="flex-1 flex flex-col space-y-1 py-1 overflow-hidden">
            {bids.map((bid) => {
              const depthPct = (bid.total / maxTotalBid) * 100;
              return (
                <div key={bid.price} className="relative grid grid-cols-3 py-0.5 px-1 rounded hover:bg-emerald-500/10 transition-colors">
                  <div
                    className="absolute right-0 top-0 bottom-0 bg-emerald-500/15 pointer-events-none rounded-r"
                    style={{ width: `${depthPct}%` }}
                  />
                  <span className="text-emerald-400 font-semibold">{bid.price.toFixed(asset.digits || 2)}</span>
                  <span className="text-right font-medium">{bid.size}</span>
                  <span className="text-right text-[var(--text-secondary)]">{bid.total.toFixed(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Live Trades Tape View */
        <div className="flex-1 flex flex-col p-3 overflow-hidden text-[11px] font-mono">
          <div className="grid grid-cols-3 text-[var(--text-secondary)] pb-2 font-sans font-semibold border-b border-[var(--border)]">
            <span>Time</span>
            <span className="text-right">Price</span>
            <span className="text-right">Amount</span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 py-1">
            {trades.map((t) => (
              <div key={t.id} className="grid grid-cols-3 py-1 px-1 rounded hover:bg-white/5 transition-colors">
                <span className="text-[var(--text-secondary)]">{t.time}</span>
                <span className={`text-right font-semibold ${t.side === 'BUY' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {t.price.toFixed(asset.digits || 2)}
                </span>
                <span className="text-right font-medium">{t.size}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { ALPHA_FACTOR_ZOO, screenAssetsWithFactors } from '../../engine/alphaFactors';
import { Search, Cpu, BarChart2 } from 'lucide-react';

const MOCK_ASSETS_DATA = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', prices: [110, 112, 115, 114, 118, 122, 125], volumes: [4500, 5200, 6100, 4900, 7200, 8100, 9500] },
  { symbol: 'TSLA', name: 'Tesla Inc.', prices: [220, 215, 210, 205, 198, 192, 195], volumes: [6000, 5800, 6200, 7100, 8000, 7500, 6900] },
  { symbol: 'AAPL', name: 'Apple Inc.', prices: [222, 223, 224, 225, 226, 227, 228], volumes: [3100, 3200, 3150, 3300, 3400, 3350, 3500] },
  { symbol: 'BTC/USD', name: 'Bitcoin', prices: [58000, 59500, 61000, 60200, 62400, 63800, 64500], volumes: [12000, 14500, 16000, 13800, 18200, 19500, 21000] },
  { symbol: 'ETH/USD', name: 'Ethereum', prices: [2500, 2550, 2620, 2590, 2680, 2740, 2810], volumes: [8500, 9200, 9800, 8900, 10500, 11200, 12500] },
  { symbol: 'RELIANCE', name: 'Reliance Industries', prices: [2950, 2980, 3010, 2990, 3040, 3080, 3120], volumes: [2100, 2300, 2500, 2200, 2700, 2900, 3100] }
];

export const AlphaFactorZoo: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedFamily, setSelectedFamily] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFactorIds, setActiveFactorIds] = useState<string[]>(['alpha_001', 'alpha_012', 'gtja_005', 'vibe_swarm_flow']);

  const filteredFactors = ALPHA_FACTOR_ZOO.filter(factor => {
    const matchesCategory = selectedCategory === 'ALL' || factor.category === selectedCategory;
    const matchesFamily = selectedFamily === 'ALL' || factor.sourceFamily === selectedFamily;
    const matchesSearch = factor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          factor.formula.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesFamily && matchesSearch;
  });

  const toggleFactorSelection = (id: string) => {
    if (activeFactorIds.includes(id)) {
      if (activeFactorIds.length > 1) {
        setActiveFactorIds(activeFactorIds.filter(fId => fId !== id));
      }
    } else {
      setActiveFactorIds([...activeFactorIds, id]);
    }
  };

  const screenerResults = screenAssetsWithFactors(MOCK_ASSETS_DATA, activeFactorIds);

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6 text-slate-100 bg-[var(--bg-primary,#0e131f)]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div className="flex items-center space-x-2 text-indigo-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Cpu className="w-4 h-4" />
            <span>HKUDS / Vibe-Trading Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Quantitative Alpha Factor Zoo
            <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              450+ Factors
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Explore and screen institutional-grade alpha signals from <span className="text-indigo-300 font-medium">WorldQuant Alpha101</span>, <span className="text-emerald-300 font-medium">GTJA191</span>, and <span className="text-cyan-300 font-medium">Qlib158</span> factor families.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <div className="text-right">
            <div className="text-xs text-slate-400">Selected Screener Factors</div>
            <div className="text-lg font-bold text-indigo-400">{activeFactorIds.length} Active Signals</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Factor Explorer & Live Screener */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Factor Zoo Library (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4">
            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search factor name, formula, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Family Dropdown */}
              <select
                value={selectedFamily}
                onChange={(e) => setSelectedFamily(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">All Families</option>
                <option value="Alpha101">Alpha101</option>
                <option value="GTJA191">GTJA191</option>
                <option value="Qlib158">Qlib158</option>
                <option value="VibeCustom">Vibe Custom</option>
              </select>
            </div>

            {/* Category Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
              {['ALL', 'Momentum', 'Reversal', 'Volatility', 'Volume-Price', 'Liquidity'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-medium ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Factor Cards List */}
          <div className="space-y-3">
            {filteredFactors.map(factor => {
              const isSelected = activeFactorIds.includes(factor.id);
              return (
                <div
                  key={factor.id}
                  onClick={() => toggleFactorSelection(factor.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-950/30 border-indigo-500/50 shadow-md shadow-indigo-500/5'
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                          {factor.sourceFamily}
                        </span>
                        <span className="text-xs text-slate-400 font-medium px-2 py-0.5 rounded bg-slate-800">
                          {factor.category}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white mt-1.5">{factor.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">{factor.description}</p>
                    </div>

                    <button
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? 'Active' : '+ Add to Screen'}
                    </button>
                  </div>

                  {/* Formula Box */}
                  <div className="mt-3 p-2 bg-slate-950 rounded-lg border border-slate-800/80 font-mono text-xs text-emerald-400 overflow-x-auto">
                    <code>{factor.formula}</code>
                  </div>

                  {/* Metrics Bar */}
                  <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-800/60 text-slate-400">
                    <div>
                      IC Mean: <span className="text-indigo-300 font-semibold">{factor.icMean.toFixed(3)}</span>
                    </div>
                    <div>
                      IR Ratio: <span className="text-cyan-300 font-semibold">{factor.icIr.toFixed(2)}</span>
                    </div>
                    <div>
                      Win Rate: <span className="text-emerald-400 font-semibold">{factor.winRate}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Multi-Asset Factor Screener (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 shadow-xl space-y-4 sticky top-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-indigo-400" />
                Live Screener Leaderboard
              </h2>
              <span className="text-xs text-slate-400">6 Assets Evaluated</span>
            </div>

            <p className="text-xs text-slate-400">
              Composite factor ranks generated by aggregating active quantitative signals.
            </p>

            {/* Results Table */}
            <div className="overflow-x-auto space-y-3">
              {screenerResults.map((result, idx) => {
                const isTop = idx === 0;
                return (
                  <div
                    key={result.assetSymbol}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isTop
                        ? 'bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 border-indigo-500/40 shadow-lg'
                        : 'bg-slate-950/80 border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                          isTop ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-300'
                        }`}>
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm flex items-center gap-1.5">
                            {result.assetSymbol}
                            <span className="text-xs font-normal text-slate-400">({result.assetName})</span>
                          </div>
                          <div className="text-xs text-slate-400">
                            Percentile: <span className="text-indigo-400 font-semibold">{result.percentileRank}th</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-base font-extrabold text-white">
                          {result.compositeScore}<span className="text-xs font-normal text-slate-400">/100</span>
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          result.recommendation === 'STRONG_BUY'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : result.recommendation === 'BUY'
                            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                            : result.recommendation === 'SELL'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : 'bg-slate-800 text-slate-300'
                        }`}>
                          {result.recommendation.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          result.compositeScore >= 70
                            ? 'bg-emerald-500'
                            : result.compositeScore >= 50
                            ? 'bg-indigo-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${result.compositeScore}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

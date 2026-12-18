import React, { useState, useEffect } from 'react';
import { SWARM_AGENTS, runAgentSwarmDebate, type SwarmConsensus } from '../../engine/agentSwarm';
import { Users, MessageSquare, CheckCircle, RefreshCw } from 'lucide-react';

const SYMBOL_OPTIONS = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 125.40, change: 3.42, volume: 8500000 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 195.20, change: -2.15, volume: 6900000 },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 228.10, change: 0.85, volume: 3500000 },
  { symbol: 'BTC/USD', name: 'Bitcoin', price: 64500.00, change: 4.80, volume: 21000000 },
  { symbol: 'ETH/USD', name: 'Ethereum', price: 2810.50, change: 2.90, volume: 12500000 }
];

export const AgentSwarmView: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState(SYMBOL_OPTIONS[0]);
  const [consensus, setConsensus] = useState<SwarmConsensus | null>(null);
  const [isDebating, setIsDebating] = useState<boolean>(false);

  const executeDebate = (asset = selectedAsset) => {
    setIsDebating(true);
    setTimeout(() => {
      const result = runAgentSwarmDebate(asset.symbol, asset.price, asset.change, asset.volume);
      setConsensus(result);
      setIsDebating(false);
    }, 600);
  };

  useEffect(() => {
    executeDebate(selectedAsset);
  }, [selectedAsset]);

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6 text-slate-100 bg-[var(--bg-primary,#0e131f)]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Users className="w-4 h-4" />
            <span>HKUDS / Vibe-Trading Swarm</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Multi-Agent Swarm Debate Arena
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Tree-of-Thoughts Engine
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Watch specialized AI Agents (<span className="text-blue-400">Macro</span>, <span className="text-purple-400">Quant</span>, <span className="text-amber-400">Catalyst</span>, and <span className="text-rose-400">Risk Manager</span>) debate market signals in real time to reach consensus.
          </p>
        </div>

        {/* Asset Selector */}
        <div className="flex items-center space-x-3 shrink-0">
          <select
            value={selectedAsset.symbol}
            onChange={(e) => {
              const target = SYMBOL_OPTIONS.find(s => s.symbol === e.target.value);
              if (target) setSelectedAsset(target);
            }}
            className="px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-blue-500 cursor-pointer shadow-md"
          >
            {SYMBOL_OPTIONS.map(s => (
              <option key={s.symbol} value={s.symbol}>
                {s.symbol} - ${s.price.toLocaleString()} ({s.change > 0 ? `+${s.change}%` : `${s.change}%`})
              </option>
            ))}
          </select>

          <button
            onClick={() => executeDebate()}
            disabled={isDebating}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-blue-600/30"
          >
            <RefreshCw className={`w-4 h-4 ${isDebating ? 'animate-spin' : ''}`} />
            <span>Re-Debate</span>
          </button>
        </div>
      </div>

      {/* Agents Grid (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SWARM_AGENTS.map(agent => {
          const vote = consensus?.agentVotes.find(v => v.agentId === agent.id);
          return (
            <div
              key={agent.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all shadow-lg"
              style={{ borderTop: `3px solid ${agent.color}` }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{agent.avatar}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    Weight: {Math.round(agent.weight * 100)}%
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">{agent.name}</h3>
                <p className="text-xs text-slate-400">{agent.role}</p>
                <div className="text-[11px] text-slate-500 mt-2 line-clamp-2">{agent.specialty}</div>
              </div>

              {/* Agent Vote Stance */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400">Current Vote:</span>
                {vote ? (
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      vote.stance === 'BULLISH'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : vote.stance === 'BEARISH'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {vote.stance} ({vote.confidence}%)
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">Deliberating...</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content: Debate Transcript (7 Cols) & Consensus Dial (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column: Live Agent Debate Transcript (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              Live Tree-of-Thoughts Debate Transcript
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              {consensus?.debateTranscript.length || 0} Deliberation Rounds
            </span>
          </div>

          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {consensus?.debateTranscript.map((msg, idx) => {
              const agent = SWARM_AGENTS.find(a => a.id === msg.agentId);
              return (
                <div key={msg.id || idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span>{agent?.avatar}</span>
                      <span className="font-bold text-sm text-white" style={{ color: agent?.color }}>
                        {agent?.name}
                      </span>
                      <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                        Round #{msg.round}
                      </span>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      msg.stance === 'BULLISH'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : msg.stance === 'BEARISH'
                        ? 'bg-rose-500/20 text-rose-400'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {msg.stance} ({msg.confidence}%)
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pl-7">{msg.argument}</p>

                  <div className="pl-7 text-[11px] font-mono text-slate-500">
                    Metric: {msg.keyMetric}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Consensus Dial & Target Orders (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              Swarm Decision Consensus
            </h2>
            <span className="text-xs text-emerald-400 font-semibold">{consensus?.agreementRate}% Agreement</span>
          </div>

          {consensus && (
            <div className="space-y-5">
              {/* Overall Consensus Box */}
              <div className="p-5 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 text-center space-y-2">
                <div className="text-xs text-slate-400 uppercase tracking-widest">Final Signal Output</div>
                <div className={`text-2xl font-black ${
                  consensus.consensusScore > 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {consensus.overallStance.replace('_', ' ')}
                </div>
                <div className="text-xs text-slate-400">
                  Consensus Score: <span className="font-bold text-white">{consensus.consensusScore}</span> / 100
                </div>
              </div>

              {/* Recommended Execution Targets */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Risk Manager Executed Parameters
                </h4>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Recommended Position Size</span>
                  <span className="font-bold text-blue-400">{consensus.recommendedPositionSize}% of Portfolio</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Suggested Hard Stop-Loss</span>
                  <span className="font-bold text-rose-400">${consensus.suggestedStopLoss}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Suggested Take-Profit</span>
                  <span className="font-bold text-emerald-400">${consensus.suggestedTakeProfit}</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

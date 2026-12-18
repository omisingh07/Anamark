/**
 * HKUDS/Vibe-Trading Multi-Agent Swarm Framework & Tree-of-Thoughts Debate Engine
 * Coordinates Macro, Quant, Catalyst, and Risk agents to debate signals and reach consensus.
 */

export interface AgentPersona {
  id: 'MACRO' | 'QUANT' | 'CATALYST' | 'RISK_MGR';
  name: string;
  role: string;
  avatar: string;
  color: string;
  weight: number; // Weight in decision voting (0 - 1)
  specialty: string;
}

export interface AgentDeliberationMessage {
  id: string;
  agentId: 'MACRO' | 'QUANT' | 'CATALYST' | 'RISK_MGR';
  round: number; // 1: Initial Assessment, 2: Cross-Examination, 3: Final Vote
  timestamp: string;
  stance: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidence: number; // 0 - 100%
  argument: string;
  keyMetric: string;
}

export interface SwarmConsensus {
  symbol: string;
  timestamp: string;
  overallStance: 'STRONG_BULLISH' | 'BULLISH' | 'NEUTRAL' | 'BEARISH' | 'STRONG_BEARISH';
  consensusScore: number; // -100 (Strong Bearish) to +100 (Strong Bullish)
  agreementRate: number; // % agreement among agents
  recommendedPositionSize: number; // % of portfolio capital (e.g. 5%)
  suggestedStopLoss: number; // Price level
  suggestedTakeProfit: number; // Price level
  agentVotes: {
    agentId: 'MACRO' | 'QUANT' | 'CATALYST' | 'RISK_MGR';
    stance: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
    confidence: number;
  }[];
  debateTranscript: AgentDeliberationMessage[];
}

export const SWARM_AGENTS: AgentPersona[] = [
  {
    id: 'MACRO',
    name: 'Macro Economist Agent',
    role: 'Global Macro & Liquidity Analyst',
    avatar: '🌐',
    color: '#3b82f6', // Blue
    weight: 0.25,
    specialty: 'Fed Interest Rates, Inflation Metrics, Yield Curve, DXY Index'
  },
  {
    id: 'QUANT',
    name: 'Quant Alpha Agent',
    role: 'Statistical Arbitrage & Alpha Engineer',
    avatar: '⚡',
    color: '#8b5cf6', // Purple
    weight: 0.35,
    specialty: 'Alpha101/GTJA Factors, Volume Imbalance, Mean Reversion'
  },
  {
    id: 'CATALYST',
    name: 'Catalyst & Sentiment Agent',
    role: 'Earnings, News & Vibe Intelligence',
    avatar: '🔥',
    color: '#f59e0b', // Amber
    weight: 0.20,
    specialty: 'Earnings Calls, Regulatory Filings, Social Sentiment Vibe'
  },
  {
    id: 'RISK_MGR',
    name: 'Risk & Portfolio Manager Agent',
    role: 'Capital Preservation & Risk Gatekeeper',
    avatar: '🛡️',
    color: '#ef4444', // Red
    weight: 0.20,
    specialty: 'Value at Risk (VaR), Max Drawdown, Kelly Criterion Sizing'
  }
];

/**
 * Simulates Tree-of-Thoughts Multi-Agent Debate for a given stock/crypto symbol and price history.
 */
export function runAgentSwarmDebate(
  symbol: string,
  currentPrice: number,
  priceChange24h: number,
  _volume24h: number
): SwarmConsensus {
  const isBullishTrend = priceChange24h > 0;
  const absChange = Math.abs(priceChange24h);

  // Round 1: Initial Stances
  const round1Messages: AgentDeliberationMessage[] = [
    {
      id: 'm1',
      agentId: 'MACRO',
      round: 1,
      timestamp: new Date().toLocaleTimeString(),
      stance: isBullishTrend ? 'BULLISH' : 'NEUTRAL',
      confidence: 78,
      argument: `Global macro environment shows stable Treasury yields. ${symbol} aligns with broader liquidity expansion trends.`,
      keyMetric: '10Y Yield: 4.12% | DXY: 103.8'
    },
    {
      id: 'm2',
      agentId: 'QUANT',
      round: 1,
      timestamp: new Date().toLocaleTimeString(),
      stance: priceChange24h > 1.5 ? 'BULLISH' : priceChange24h < -1.5 ? 'BEARISH' : 'NEUTRAL',
      confidence: 85,
      argument: `Alpha #12 & GTJA #5 show high factor momentum scores. Price-volume covariance index is positive.`,
      keyMetric: `Z-Score: ${(priceChange24h / 1.2).toFixed(2)} | RSI(14): ${Math.round(50 + priceChange24h * 3)}`
    },
    {
      id: 'm3',
      agentId: 'CATALYST',
      round: 1,
      timestamp: new Date().toLocaleTimeString(),
      stance: isBullishTrend ? 'BULLISH' : 'BEARISH',
      confidence: 72,
      argument: `News sentiment index is ${isBullishTrend ? 'Positive (84/100)' : 'Cautious (42/100)'}. Institutional flow velocity spiking.`,
      keyMetric: `Vibe Index: ${isBullishTrend ? '84/100' : '42/100'}`
    },
    {
      id: 'm4',
      agentId: 'RISK_MGR',
      round: 1,
      timestamp: new Date().toLocaleTimeString(),
      stance: absChange > 4 ? 'BEARISH' : 'NEUTRAL',
      confidence: 90,
      argument: `Volatility spike detected. Standard VaR(95%) is 2.8%. Recommending strict stop-loss positioning before entry.`,
      keyMetric: `VaR (95%): 2.8% | Volatility: ${Math.round(15 + absChange * 2)}%`
    }
  ];

  // Round 2: Cross-Examination Debate
  const round2Messages: AgentDeliberationMessage[] = [
    {
      id: 'm5',
      agentId: 'QUANT',
      round: 2,
      timestamp: new Date().toLocaleTimeString(),
      stance: priceChange24h >= 0 ? 'BULLISH' : 'BEARISH',
      confidence: 88,
      argument: `@Risk_Mgr: Acknowledging VaR warnings, but mean reversion factor confirms low downside gap probability.`,
      keyMetric: 'Sharpe Ratio Projection: 2.14'
    },
    {
      id: 'm6',
      agentId: 'RISK_MGR',
      round: 2,
      timestamp: new Date().toLocaleTimeString(),
      stance: 'NEUTRAL',
      confidence: 82,
      argument: `@Quant: Conceding to positive Sharpe projection, but capping maximum allocation to 4.5% of total portfolio value.`,
      keyMetric: 'Max Position Cap: 4.5%'
    }
  ];

  const transcript = [...round1Messages, ...round2Messages];

  // Calculate Weighted Consensus Score
  let scoreSum = 0;
  const agentVotes = SWARM_AGENTS.map(agent => {
    const lastMsg = transcript.filter(m => m.agentId === agent.id).pop() || round1Messages[0];
    const numericStance = lastMsg.stance === 'BULLISH' ? 1 : lastMsg.stance === 'BEARISH' ? -1 : 0;
    const weightedScore = numericStance * (lastMsg.confidence / 100) * agent.weight;
    scoreSum += weightedScore;

    return {
      agentId: agent.id,
      stance: lastMsg.stance,
      confidence: lastMsg.confidence
    };
  });

  const normalizedConsensus = Math.round(scoreSum * 100); // -100 to +100

  let overallStance: SwarmConsensus['overallStance'] = 'NEUTRAL';
  if (normalizedConsensus >= 40) overallStance = 'STRONG_BULLISH';
  else if (normalizedConsensus >= 15) overallStance = 'BULLISH';
  else if (normalizedConsensus <= -40) overallStance = 'STRONG_BEARISH';
  else if (normalizedConsensus <= -15) overallStance = 'BEARISH';

  // Agreement Rate
  const agreeingAgents = agentVotes.filter(v => v.stance === (normalizedConsensus > 0 ? 'BULLISH' : 'BEARISH')).length;
  const agreementRate = Math.round((agreeingAgents / SWARM_AGENTS.length) * 100);

  // Position Sizing & Price Targets
  const recommendedPositionSize = Math.max(1, Math.min(10, Math.round(3 + (normalizedConsensus / 20))));
  const suggestedStopLoss = Math.round((currentPrice * (1 - (normalizedConsensus > 0 ? 0.025 : 0.015))) * 100) / 100;
  const suggestedTakeProfit = Math.round((currentPrice * (1 + (normalizedConsensus > 0 ? 0.06 : 0.03))) * 100) / 100;

  return {
    symbol,
    timestamp: new Date().toLocaleTimeString(),
    overallStance,
    consensusScore: normalizedConsensus,
    agreementRate,
    recommendedPositionSize,
    suggestedStopLoss,
    suggestedTakeProfit,
    agentVotes,
    debateTranscript: transcript
  };
}

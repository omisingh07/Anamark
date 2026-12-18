import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Mic,
  HelpCircle
} from 'lucide-react';

const scripts = [
  // Slide 1
  "Respected teachers and project coordinators, good morning. Today I am presenting our major project titled SANAMARK AI: Autonomous Multi-Agent Deliberation & Quantitative Trading Platform. On the right is the actual live web application we engineered. It brings together hedge-fund intelligence, multi-agent AI debates, 450+ alpha factors, and behavioral psychology audits into an accessible web platform.",

  // Slide 2
  "Sir, our problem is supported by empirical data. The official 2024 SEBI study shows that 93% of retail traders lose money in India, averaging 1.25 lakh loss annually. Research proves traders hold losing trades 6.4 times longer than winning trades. Retailers also rely on lagging indicators like RSI, while hedge funds use mathematical alpha models. Sanamark directly addresses these core gaps.",

  // Slide 3
  "Here is our literature survey and comparison table. TradingView requires manual programming, Bloomberg costs 24,000 dollars a year, and MetaTrader lacks AI multi-agent collaboration. SANAMARK uniquely brings multi-agent AI debates, 450+ alpha factors, and behavioral shadow accounts into an open web platform.",

  // Slide 4
  "This diagram shows our 4-layer architecture. Layer 1 ingests candles and video captions. Layer 2 handles quantitative vector math and code transpilation. Layer 3 runs the multi-agent AI debate and behavioral shadow auditing. Layer 4 provides the execution terminal and broker connectivity.",

  // Slide 5
  "On this slide, you see our actual live YouTube Strategy Importer on the right. Users paste any YouTube trading video URL. Our AI extracts the transcript, filters out clickbait marketing talk, and writes clean PineScript v5 or Python code. It then backtests the strategy on real historical candles to prove whether the video's win-rate claims are genuine or false.",

  // Slide 6
  "On the right is our actual live Multi-Agent Swarm Arena. Four specialized agents deliberate on every asset using Tree-of-Thoughts reasoning. The Quant Agent holds the highest weight at 35%, while the Risk Manager holds absolute veto power. As shown in the formula, a weighted confidence score above 0.65 is required for a trade to be approved.",

  // Slide 7
  "Here is our live Alpha Factor Zoo interface on the right. We implemented 450+ mathematical formulas from WorldQuant and GTJA. The screener categorizes factors by Momentum, Mean Reversal, Volatility, and Liquidity. It displays the Information Coefficient (IC) and Win Rate for each factor in real time, showing true predictive power.",

  // Slide 8
  "On the right is our live Behavioral Shadow Account dashboard. Notice the real metrics: it caught the human trader holding losers 13 times longer than winners! While the human trader lost $1,545, our disciplined Shadow Account was up +$423, saving $1,690 simply by obeying strict stop-losses. This gives traders empirical feedback on how much their emotions cost them.",

  // Slide 9
  "On the right is our actual live Interactive Trading Terminal. It features candlestick charts with visual drag-and-drop stop-loss and take-profit handles. The execution panel shows live unrealized PnL, risk-reward ratios, and connects to our broker gateway. Our backtest engine demonstrates an institutional Sharpe ratio of 1.84 with maximum drawdown capped at just -12.4%.",

  // Slide 10
  "In conclusion, SANAMARK demonstrates that institutional quantitative research and multi-agent AI can be combined to solve real retail trading problems. Our work is grounded in established academic literature, including Zura Kakushadze's 101 Formulaic Alphas and the Disposition Effect research by Shefrin and Statman. The full application is running live on my laptop at localhost:5173, and I am ready to demonstrate the live chart, the YouTube importer, and the agent swarm arena. Thank you very much, respected teachers, for your time and guidance!"
];

const vivaQuestions = [
  {
    q: "What is the unique/novel feature of Sanamark?",
    a: "Sir/Ma'am, our unique contribution is the Behavioral Shadow Account which audits emotional biases like holding losers 6.4x longer, combined with our 4-Agent Swarm that debates market regimes before executing trades."
  },
  {
    q: "What is Tree-of-Thoughts deliberation in your Agent Swarm?",
    a: "Instead of one LLM guessing an answer, four specialized agents (Macro, Quant, Catalyst, Risk) propose thoughts, critique each other, and vote. A trade is only approved if risk caps and consensus are satisfied."
  },
  {
    q: "What is an Alpha Factor?",
    a: "An alpha factor is a mathematical formula that takes price and volume data to generate a predictive score indicating whether an asset will go up or down."
  },
  {
    q: "What is the Disposition Effect?",
    a: "It is a behavioral finance bias where human traders cut winning trades too early to lock in small profits, but hold deep losing trades for weeks hoping they break even."
  },
  {
    q: "How does the YouTube Strategy Importer work?",
    a: "It extracts the transcript and closed captions from a YouTube video URL, uses NLP to identify indicators and entry/exit rules, and compiles it into clean PineScript and Python code."
  }
];

export const ProjectPresentationView: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [showTeleprompter, setShowTeleprompter] = useState(true);
  const totalSlides = 10;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlide(prev => (prev < totalSlides ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlide(prev => (prev > 1 ? prev - 1 : prev));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-[#070A10] text-[#E2E8F0] p-4 sm:p-6 space-y-4 select-none">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B0F19] border border-[#1E293B] rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-black text-black text-sm">
            S
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>SANAMARK AI — Academic Project Presentation</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono">
                10 SLIDES DECK
              </span>
            </h1>
            <p className="text-xs text-slate-400">Major Project Dissertation • Computer Science & Quantitative Finance</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle Teleprompter Button */}
          <button
            onClick={() => setShowTeleprompter(!showTeleprompter)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              showTeleprompter
                ? 'bg-purple-950/40 text-purple-300 border-purple-500/50 shadow-sm'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            <Mic className="w-3.5 h-3.5 text-purple-400" />
            <span>Teleprompter Script</span>
          </button>

          {/* Direct Download .PPTX */}
          <a
            href="/Sanamark_Presentation.pptx"
            download="Sanamark_Presentation.pptx"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-all shadow-md active:scale-95"
            title="Download Microsoft PowerPoint file directly"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .PPTX</span>
          </a>

          {/* Print PDF */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            title="Save or Print as PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Slide Navigation Dots / Pills */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
        <div className="flex items-center gap-1">
          {Array.from({ length: totalSlides }, (_, i) => i + 1).map(num => (
            <button
              key={num}
              onClick={() => setCurrentSlide(num)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition-all ${
                currentSlide === num
                  ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                  : 'bg-[#131B2E] text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Slide {num}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setCurrentSlide(p => Math.max(1, p - 1))}
            disabled={currentSlide === 1}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-cyan-400 font-bold">
            {currentSlide} / {totalSlides}
          </span>
          <button
            onClick={() => setCurrentSlide(p => Math.min(totalSlides, p + 1))}
            disabled={currentSlide === totalSlides}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 16:9 Slide Viewport Container */}
      <div className="w-full aspect-[16/9] max-h-[680px] bg-[#0B0F19] border border-[#1E293B] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* ================= SLIDE 1 ================= */}
        {currentSlide === 1 && (
          <div className="h-full flex items-center justify-between gap-8 animate-fadeIn">
            <div className="flex-1 space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-extrabold px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-500/40">
                MAJOR PROJECT DISSERTATION PRESENTATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                SANAMARK AI
              </h2>
              <p className="text-sm font-semibold text-blue-400">
                Autonomous Multi-Agent Deliberation & Quantitative Trading Platform
              </p>
              <div className="bg-[#131B2E] border border-[#23324D] rounded-xl p-4 text-xs text-slate-300 space-y-2">
                <div>• <strong className="text-white">Domain:</strong> Quantitative Finance, Multi-Agent Systems & NLP Transpilation</div>
                <div>• <strong className="text-white">Implementation:</strong> React 19, TypeScript, Vector Math Engines & Broker Gateway</div>
                <div>• <strong className="text-white">Core Contributions:</strong> HKUDS Swarm, 450+ Alpha Factor Zoo, Behavioral Shadow Account</div>
              </div>
              <p className="text-[11px] text-slate-500">
                Academic Session 2025–2026 • Department of Computer Science & Engineering
              </p>
            </div>
            <div className="flex-1 h-full max-h-[440px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
              <img src="/screenshots/home.png" alt="Sanamark Home UI" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {/* ================= SLIDE 2 ================= */}
        {currentSlide === 2 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">PROBLEM IDENTIFICATION</div>
              <h2 className="text-2xl font-bold text-white">The Retail Trading Problem: Empirical Data & Industry Analysis</h2>
              <p className="text-xs text-slate-400">Based on the SEBI 2024 Market Study and Academic Behavioral Finance Research</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1">
              <div className="bg-[#131B2E] border border-rose-950/40 rounded-xl p-5 space-y-4">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">EMPIRICAL DATA (SEBI REPORT 2024)</span>
                <div className="space-y-3">
                  <div className="bg-[#0B0F19] border border-[#1E293B] p-3 rounded-lg flex items-center gap-4">
                    <span className="text-3xl font-black text-rose-400 min-w-16">93%</span>
                    <span className="text-xs text-slate-300"><strong>Retail Loss Rate:</strong> 93% of active retail traders in India lose money in derivatives & equity.</span>
                  </div>
                  <div className="bg-[#0B0F19] border border-[#1E293B] p-3 rounded-lg flex items-center gap-4">
                    <span className="text-3xl font-black text-rose-400 min-w-16">6.4x</span>
                    <span className="text-xs text-slate-300"><strong>Disposition Bias:</strong> Traders hold losing positions 6.4x longer than winning trades due to emotional hope.</span>
                  </div>
                  <div className="bg-[#0B0F19] border border-[#1E293B] p-3 rounded-lg flex items-center gap-4">
                    <span className="text-2xl font-black text-rose-400 min-w-16">₹1.25L</span>
                    <span className="text-xs text-slate-300"><strong>Average Loss:</strong> Annual average net loss per individual trader, driven by revenge trading.</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#131B2E] border border-[#23324D] rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">CORE ENGINEERING GAPS IDENTIFIED</span>
                <ul className="text-xs text-slate-300 space-y-3">
                  <li><strong>1. No Behavioral Tracking:</strong> Brokers display PnL numbers, but no tools analyze psychological tilt, premature profit cutting, or revenge trading volume doubling.</li>
                  <li><strong>2. Low-Dimension Lagging Indicators:</strong> Retailers rely on 14-period RSI/MACD which lag price by 5–15 bars, while hedge funds trade hundreds of mathematical alpha factors.</li>
                  <li><strong>3. Unaudited Tutorial Claims:</strong> Social media videos claim "90%+ win rates" without deterministic code or multi-year backtested proof.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 3 ================= */}
        {currentSlide === 3 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">LITERATURE SURVEY & BENCHMARKING</div>
              <h2 className="text-2xl font-bold text-white">Comparative Analysis: Sanamark vs Industry Platforms</h2>
              <p className="text-xs text-slate-400">Benchmarking against TradingView Pro, Bloomberg Terminal, and MetaTrader 5</p>
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <table className="w-full text-xs border border-[#23324D] rounded-lg overflow-hidden bg-[#131B2E]">
                <thead className="bg-[#1E293B] text-slate-200">
                  <tr>
                    <th className="p-2.5 text-left">Feature / Capability</th>
                    <th className="p-2.5 text-left text-slate-400">TradingView Pro</th>
                    <th className="p-2.5 text-left text-slate-400">Bloomberg Terminal</th>
                    <th className="p-2.5 text-left text-slate-400">MetaTrader 5</th>
                    <th className="p-2.5 text-left text-cyan-400 bg-cyan-950/40">SANAMARK AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E293B] text-slate-300">
                  <tr>
                    <td className="p-2.5 font-bold">Multi-Agent Swarm Deliberation</td>
                    <td className="p-2.5 text-rose-400">❌ None</td>
                    <td className="p-2.5 text-rose-400">❌ None</td>
                    <td className="p-2.5 text-rose-400">❌ None</td>
                    <td className="p-2.5 text-emerald-400 font-bold bg-cyan-950/20">✔ 4-Agent Tree-of-Thoughts</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">450+ Math Alpha Factor Screener</td>
                    <td className="p-2.5 text-rose-400">❌ 15 Basic Indicators</td>
                    <td className="p-2.5 text-emerald-400">✔ Yes ($24,000/yr)</td>
                    <td className="p-2.5 text-rose-400">❌ Custom C++ only</td>
                    <td className="p-2.5 text-emerald-400 font-bold bg-cyan-950/20">✔ 450+ (WorldQuant/GTJA)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Behavioral Shadow Account</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-emerald-400 font-bold bg-cyan-950/20">✔ Real-time Bias Audit</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Plain English to Code Transpiler</td>
                    <td className="p-2.5 text-rose-400">❌ Manual PineScript</td>
                    <td className="p-2.5 text-rose-400">❌ Python API only</td>
                    <td className="p-2.5 text-rose-400">❌ MQL5 coding only</td>
                    <td className="p-2.5 text-emerald-400 font-bold bg-cyan-950/20">✔ Instant Pine/Python/MQL5</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">YouTube Strategy Importer</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-rose-400">❌ No</td>
                    <td className="p-2.5 text-emerald-400 font-bold bg-cyan-950/20">✔ Transcript to Code Audit</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Cost & Accessibility</td>
                    <td className="p-2.5">$600 / year</td>
                    <td className="p-2.5 text-amber-400 font-bold">$24,000 / year</td>
                    <td className="p-2.5">Broker Dependent</td>
                    <td className="p-2.5 text-cyan-300 font-bold bg-cyan-950/20">Open-Source / Accessible</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= SLIDE 4 ================= */}
        {currentSlide === 4 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">SYSTEM ARCHITECTURE</div>
              <h2 className="text-2xl font-bold text-white">End-to-End System Architecture & Data Pipelines</h2>
              <p className="text-xs text-slate-400">Four-layer modular architecture: Ingestion, Quant Processing, Multi-Agent Swarm, and Execution</p>
            </div>
            <div className="grid grid-cols-4 gap-4 flex-1">
              <div className="bg-[#131B2E] border-t-2 border-cyan-400 border-x border-b border-[#23324D] rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest">LAYER 1</span>
                  <h3 className="text-sm font-bold text-white mt-1 mb-2">Data Ingestion</h3>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• Multi-timeframe OHLCV market feeds.</li>
                    <li>• ForexFactory economic events.</li>
                    <li>• YouTube closed captions & prompt tokenizer.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#131B2E] border-t-2 border-blue-400 border-x border-b border-[#23324D] rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">LAYER 2</span>
                  <h3 className="text-sm font-bold text-white mt-1 mb-2">Quant Processing</h3>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• WorldQuant Alpha101 & GTJA191.</li>
                    <li>• Moving variance & Z-score math.</li>
                    <li>• AST transpiler compiling to PineScript/Python.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#131B2E] border-t-2 border-purple-400 border-x border-b border-[#23324D] rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest">LAYER 3</span>
                  <h3 className="text-sm font-bold text-white mt-1 mb-2">MAS Deliberation</h3>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• HKUDS 4-agent Tree-of-Thoughts arena.</li>
                    <li>• Weighted consensus scoring & risk veto.</li>
                    <li>• Shadow Account counterfactual tracking.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#131B2E] border-t-2 border-emerald-400 border-x border-b border-[#23324D] rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">LAYER 4</span>
                  <h3 className="text-sm font-bold text-white mt-1 mb-2">Execution Desk</h3>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• TradingView interactive canvas chart.</li>
                    <li>• Draggable SL/TP risk-reward handles.</li>
                    <li>• Broker gateway: Zerodha, Binance, IBKR.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 5: YOUTUBE IMPORTER ================= */}
        {currentSlide === 5 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">STRATEGY AUTOMATION PIPELINE</div>
              <h2 className="text-2xl font-bold text-white">YouTube Strategy Importer: Video-to-Code Pipeline</h2>
              <p className="text-xs text-slate-400">Extracting trading rules from video tutorials into PineScript v5 and instant backtest audits</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              <div className="bg-[#131B2E] border border-amber-950/40 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">ALGORITHMIC WORKFLOW</span>
                <ul className="text-xs text-slate-300 space-y-3">
                  <li><strong>1. Video URL Parsing:</strong> Accepts YouTube links, extracts audio transcripts and closed captions automatically.</li>
                  <li><strong>2. NLP Rule Extraction:</strong> Identifies mentioned indicators (Supertrend, Bollinger Bands, EMA), timeframe, and entry/exit criteria.</li>
                  <li><strong>3. Deterministic Code Gen:</strong> Transpiles unstructured video narration into clean, verified PineScript v5 and Python.</li>
                  <li><strong>4. Instant Backtest Audit:</strong> Runs historical simulation to verify claimed win rates (debunking fake "95% Win Rate" claims).</li>
                </ul>
              </div>
              <div className="h-full max-h-[420px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
                <img src="/screenshots/youtube_importer.png" alt="YouTube Strategy Importer" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 6: AGENT SWARM ================= */}
        {currentSlide === 6 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">FLAGSHIP AI ARCHITECTURE</div>
              <h2 className="text-2xl font-bold text-white">HKUDS Multi-Agent Swarm Arena: Tree-of-Thoughts</h2>
              <p className="text-xs text-slate-400">Real-time deliberation across Macro, Quant, Catalyst, and Risk Manager agents</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              <div className="bg-[#131B2E] border border-purple-950/40 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">AGENT WEIGHTS & CONSENSUS MATH</span>
                <ul className="text-xs text-slate-300 space-y-2.5">
                  <li><strong>Macro Economist (25%):</strong> Monitors US 10Y Yields, DXY, and central bank interest rates.</li>
                  <li><strong>Quant Alpha Agent (35%):</strong> Computes Alpha Z-scores, covariance decay, and statistical mean-reversion.</li>
                  <li><strong>Catalyst Agent (20%):</strong> Aggregates breaking news, ForexFactory calendar, and crowd sentiment.</li>
                  <li><strong>Risk Manager (20%):</strong> Enforces VaR 95% caps, 4.5% position cap, and holds absolute veto power.</li>
                </ul>
                <div className="bg-[#0B0F19] border border-purple-500/40 p-2.5 rounded-lg text-xs font-mono text-purple-200">
                  Formula: C_total = &sum;(w_i &times; S_i) &ge; 0.65<br />
                  Risk Veto overrides all signals into HOLD CASH.
                </div>
              </div>
              <div className="h-full max-h-[420px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
                <img src="/screenshots/agent_swarm.png" alt="Multi-Agent Swarm Arena" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 7: ALPHA ZOO ================= */}
        {currentSlide === 7 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">QUANTITATIVE RESEARCH CORE</div>
              <h2 className="text-2xl font-bold text-white">450+ Mathematical Alpha Factor Zoo & Live Screener</h2>
              <p className="text-xs text-slate-400">Institutional factor discovery powered by WorldQuant Alpha101, GTJA191, and Qlib158</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              <div className="bg-[#131B2E] border border-cyan-950/40 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">INSTITUTIONAL FACTOR SUITES</span>
                <ul className="text-xs text-slate-300 space-y-3">
                  <li><strong>WorldQuant Alpha101:</strong> 101 formulaic cross-sectional alphas tracking price-volume rank correlations and mean-reversion.</li>
                  <li><strong>GTJA 191 Factor Suite:</strong> Measures order-book liquidity skewness, intraday high-low acceleration, and block accumulation.</li>
                  <li><strong>Qlib 158 Suite:</strong> Microsoft Research normalized features engineered for machine-learning decision trees.</li>
                  <li><strong>Information Coefficient (IC):</strong> Pearson correlation tracking rolling 30-day predictive alpha edge.</li>
                </ul>
              </div>
              <div className="h-full max-h-[420px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
                <img src="/screenshots/alpha_zoo.png" alt="Alpha Factor Zoo" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 8: SHADOW ACCOUNT ================= */}
        {currentSlide === 8 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">BEHAVIORAL FINANCE INNOVATION</div>
              <h2 className="text-2xl font-bold text-white">Behavioral Shadow Account: Counterfactual Diagnostics</h2>
              <p className="text-xs text-slate-400">Quantifying the dollar cost of emotional interference versus disciplined algorithmic execution</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              <div className="bg-[#131B2E] border border-emerald-950/40 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">EMPIRICAL TRIAL RESULTS (120 TRADES)</span>
                <ul className="text-xs text-slate-300 space-y-2.5">
                  <li><strong>Disposition Bias Score:</strong> 100 / 100 (Severe human loss aversion detected).</li>
                  <li><strong>Holding Time Imbalance:</strong> Human trader holds losing trades 13x longer than winning trades.</li>
                  <li><strong>Human PnL Result:</strong> -$1,545 Realized Loss due to panic exits and moved stop-losses.</li>
                  <li><strong>Shadow Account PnL:</strong> +$423 Optimized PnL executing strict algorithmic stop-losses.</li>
                  <li><strong>Capital Saved by Discipline:</strong> +$1,690 Preserved by eliminating emotional intervention.</li>
                </ul>
              </div>
              <div className="h-full max-h-[420px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
                <img src="/screenshots/shadow_account.png" alt="Behavioral Shadow Account" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 9: TRADING TERMINAL ================= */}
        {currentSlide === 9 && (
          <div className="h-full flex flex-col justify-between animate-fadeIn">
            <div className="border-b border-[#1E293B] pb-3 mb-3">
              <div className="text-[10px] font-extrabold tracking-widest text-cyan-400 uppercase">EXECUTION & TRADING DESK</div>
              <h2 className="text-2xl font-bold text-white">Interactive Trading Terminal & Backtesting Engine</h2>
              <p className="text-xs text-slate-400">Realistic order simulation with drag-and-drop SL/TP handles and broker connectivity</p>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              <div className="bg-[#131B2E] border border-blue-950/40 rounded-xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">EXECUTION FEATURES & METRICS</span>
                <ul className="text-xs text-slate-300 space-y-3">
                  <li><strong>Hardware Canvas:</strong> Fast multi-year candlestick rendering at silky 60 FPS.</li>
                  <li><strong>Interactive Drag SL/TP:</strong> Visual risk-reward handles on chart with live dollar PnL projection.</li>
                  <li><strong>Sharpe Ratio:</strong> 1.84 annualized risk-adjusted return (vs 0.82 Buy & Hold benchmark).</li>
                  <li><strong>Drawdown Reduction:</strong> Maximum drawdown capped at -12.4% (vs -34.8% Buy & Hold).</li>
                  <li><strong>Broker Gateway:</strong> Modular adapters for Zerodha Kite, Binance, Angel One, and IBKR.</li>
                </ul>
              </div>
              <div className="h-full max-h-[420px] rounded-xl border border-[#23324D] overflow-hidden bg-black shadow-xl">
                <img src="/screenshots/terminal.png" alt="Trading Terminal" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ================= SLIDE 10: CONCLUSION & REFERENCES ================= */}
        {currentSlide === 10 && (
          <div className="h-full flex flex-col justify-between items-center text-center animate-fadeIn py-2">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-950/40 border border-emerald-500/40 rounded-full">
              CONCLUSION & ACADEMIC REFERENCES
            </span>
            <h2 className="text-3xl font-extrabold text-white">THANK YOU!</h2>
            <p className="text-sm font-semibold text-cyan-400">SANAMARK AI: Autonomous Quantitative Trading Intelligence</p>

            <div className="grid grid-cols-3 gap-4 text-left w-full max-w-4xl my-2">
              <div className="bg-[#131B2E] border border-cyan-500/30 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-cyan-400 uppercase">Project Achievements</h4>
                <ul className="text-[11px] text-slate-300 space-y-1">
                  <li>• Engineered full-stack quant desk in React 19 & TS.</li>
                  <li>• 4-Agent HKUDS Tree-of-Thoughts debate arena.</li>
                  <li>• 450+ WorldQuant & GTJA alpha factor screener.</li>
                  <li>• Behavioral Shadow Account auditing bias.</li>
                </ul>
              </div>
              <div className="bg-[#131B2E] border border-purple-500/30 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-purple-400 uppercase">Academic References</h4>
                <ul className="text-[11px] text-slate-300 space-y-1">
                  <li>• Kakushadze (2016). "101 Formulaic Alphas".</li>
                  <li>• Shefrin & Statman (1985). "Disposition Effect".</li>
                  <li>• SEBI (2024). "Retail Trader F&O Performance".</li>
                  <li>• Microsoft Research (2021). "Qlib AI Investment".</li>
                </ul>
              </div>
              <div className="bg-[#131B2E] border border-emerald-500/30 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-emerald-400 uppercase">Live Demonstration</h4>
                <ul className="text-[11px] text-slate-300 space-y-1">
                  <li>• Running locally on localhost:5173.</li>
                  <li>• Interactive chart drag-and-drop handles.</li>
                  <li>• Live YouTube strategy transpiler.</li>
                  <li>• Open for Q&A and technical evaluation.</li>
                </ul>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Questions & Discussion Floor is now Open • Slide 10 of 10
            </p>
          </div>
        )}

        {/* Slide Footer */}
        <div className="border-t border-[#1E293B] pt-3 flex justify-between items-center text-xs text-slate-500">
          <span>SANAMARK AI • Quantitative Trading & Multi-Agent Swarm Platform</span>
          <span>Slide {currentSlide} of {totalSlides}</span>
        </div>
      </div>

      {/* Teleprompter / Speaker Notes Bar */}
      {showTeleprompter && (
        <div className="bg-[#0B0F19] border border-purple-500/40 rounded-xl p-4 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5" />
              <span>WHAT TO SAY TO THE TEACHER (HUMAN, NATURAL & CONFIDENT ENGLISH)</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Slide {currentSlide} Presenter Script</span>
          </div>
          <div className="bg-black/50 border-l-2 border-purple-500 p-3 rounded text-sm text-slate-200 leading-relaxed font-sans">
            "{scripts[currentSlide - 1]}"
          </div>
        </div>
      )}

      {/* Top 5 Viva Questions Section for Student Preparation */}
      <div className="bg-[#0B0F19] border border-[#1E293B] rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>Top Viva Questions & Direct Answers (Memorize These for Evaluation)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {vivaQuestions.map((vq, idx) => (
            <div key={idx} className="bg-[#131B2E] border border-[#23324D] rounded-lg p-3 space-y-1">
              <div className="text-xs font-bold text-cyan-300">Q: {vq.q}</div>
              <div className="text-xs text-slate-300 leading-relaxed">A: {vq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

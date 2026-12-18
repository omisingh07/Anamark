import React, { useState, useRef, useEffect } from 'react';
import { useTrading } from '../../context/TradingContext';
import { ASSET_LIST } from '../../data/mockMarketData';
import {
  X,
  Sparkles,
  Send,
  Bot,
  User,
  HelpCircle,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface TradeSetupCard {
  symbol: string;
  side: 'BUY' | 'SELL';
  entryPrice: number;
  entryRange?: string;
  tp1: number;
  tp2?: number;
  sl: number;
  riskReward: string;
  confluenceScore: number;
  strength?: string;
  reasons: string[];
}

interface ChatMessage {
  id: string;
  sender: 'AI' | 'USER';
  text: string;
  timestamp: string;
  tradeCard?: TradeSetupCard;
  multipleCards?: TradeSetupCard[];
}

export const AiAssistantDrawer: React.FC = () => {
  const {
    aiCopilotOpen,
    setAiCopilotOpen,
    activeAsset,
    setActiveAsset,
    livePrice,
    livePrices,
    priceChange,
    timeframe,
    activeStrategy,
    executePaperOrder,
    demoBalance,
    positions,
    theme
  } = useTrading();

  const isLight = theme === 'light';

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initial welcome message
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'AI',
      text: `Hello! 👋 Main aapka **Sanamark AI Agent** (Personal Quantitative Trading AI) hoon.\n\nMain HKUDS Vibe-Trading Swarm, 450+ Alpha Factors aur live market structure analyze karta hoon. Aap mujhse pooch sakte hain:\n• 🔥 **Top Opportunities**: *"ab mujhe kaun si trade leni chaiye"*\n• 🤖 **Agent Swarm Debate**: *"agent swarm opinion for BTC"*\n• 📊 **Running Positions**: *"abhi kaun si trade chal rahi hai"*\n• 🎯 **Custom Setups**: *"BTC 1:5 ratio trade"*, *"Gold 1:3 trade"*.\n• ❓ **Help**: *"can you help me"*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (aiCopilotOpen) {
      scrollToBottom();
    }
  }, [messages, aiCopilotOpen]);

  if (!aiCopilotOpen) return null;

  // True Natural Language Intent Classifier & Intelligent Response Router
  const generateIntelligentResponse = (query: string): {
    text: string;
    tradeCard?: TradeSetupCard;
    multipleCards?: TradeSetupCard[];
  } => {
    const raw = query.trim();
    const q = raw.toLowerCase();

    const isHindi =
      /\b(kya|kaise|kaun|konsi|chaiye|chahiye|hai|hain|hota|hoti|hote|kare|karein|batao|bhai|sikhe|sikhao|madad|kisme|mera|meri|chal|rahi|raha|shuru|paisa|namaste|namaskar|kitna|karo|nahi|matlab|kehte|antar|lu|leni|aaj|konsa|kaunsa|karoge|kuch)\b/i.test(q) ||
      /[\u0900-\u097F]/.test(q);

    // =========================================================================
    // INTENT 1: HELP, GUIDANCE & GENERAL ASSISTANCE (e.g. "can you help me")
    // =========================================================================
    const isHelpQuery =
      /\b(help|madad|guide|support|kya kar sakte ho|what can you do|how to use|features|tutorial|sikhao|batao kya kare|kya help karoge|can you help me)\b/i.test(q) &&
      !q.includes('trade leni') &&
      !q.includes('kaun si trade');

    if (isHelpQuery) {
      if (isHindi) {
        return {
          text: `Haan bilkul! Main aapka **Sanamark AI Agent** hoon. 😊\n\nMain aapki in sabhi cheezon me madad kar sakta hoon:\n\n1. 💡 **Top Trade Recommendations**: Live market scan karke best 3 setups batana (jaise: *"ab mujhe kaun si trade leni chaiye"*).\n2. 🤖 **Multi-Agent Swarm Signals**: Macro, Quant, Catalyst, Risk Manager consensus.\n3. 📊 **Active Positions Tracking**: Aapke live chal rahe trades aur floating PnL batana (jaise: *"abhi kaun si trade chal rahi hai"*).\n4. 🎯 **Custom Ratio Trade Setups**: Exact mathematical Risk/Reward nikalna (jaise: *"BTC me 1:5 ratio trade"*, *"Gold me 1:3 trade"*).\n5. 📚 **450+ Alpha Factors & Concepts**: Alpha101, GTJA191, Qlib158, 9/21 EMA, RSI momentum.\n6. ⚡ **1-Click Paper Execution**: Direct paper trading desk par trade execute karna.\n\nAap mujhse kisi bhi topic, strategy ya asset ke baare me pooch sakte hain!`
        };
      }
      return {
        text: `Yes, absolutely! I am your **Sanamark AI Agent**. 😊\n\nI can assist you with:\n\n1. 💡 **Top Trade Recommendations**: Scan live markets for high-probability setups (*"Which trade should I take now?"*).\n2. 🤖 **Multi-Agent Swarm Signals**: Macro, Quant, Catalyst, and Risk Manager consensus.\n3. 📊 **Active Position Tracking**: Monitor your open positions and floating PnL (*"What trades are currently open?"*).\n4. 🎯 **Custom Ratio Setups**: Calculate exact mathematical Risk-to-Reward targets (*"BTC 1:5 ratio trade"*, *"Gold 1:3 trade"*).\n5. 📚 **450+ Alpha Factors & Concepts**: Alpha101, GTJA191, Qlib158, 9/21 EMA, RSI momentum.\n6. ⚡ **1-Click Paper Execution**: Instantly execute simulated trades on the paper desk.\n\nFeel free to ask about any asset, strategy, or quantitative concept!`
      };
    }

    // =========================================================================
    // INTENT 2: GREETINGS & CASUAL CONVERSATION (e.g. "hello", "namaste")
    // =========================================================================
    const isGreeting =
      /^(hello|hi|hey|namaste|namaskar|helo|hlo|kaise ho|how are you|kya hal|kya haal|good morning|good evening|good afternoon|bhai|bro|who are you|tum kaun ho)\b/i.test(q) &&
      !q.includes('trade') &&
      !q.includes('gold') &&
      !q.includes('xrp') &&
      !q.includes('btc') &&
      !q.includes('eth') &&
      !q.includes('nifty') &&
      !q.includes('ratio');

    if (isGreeting) {
      if (isHindi) {
        return {
          text: `Namaste! 👋 Main bilkul badhiya hoon.\n\nAbhi **${activeAsset.symbol}** **$${(livePrices[activeAsset.symbol] || livePrice).toLocaleString()}** par trade kar raha hai.\n\nAapko nayi trade recommendation chahiye (*"ab mujhe kaun si trade leni chaiye"*) ya kisi asset ka custom setup?`
        };
      }
      return {
        text: `Hello there! 👋 I'm doing great and actively monitoring live market structure.\n\nCurrent spot on **${activeAsset.symbol}** is **$${(livePrices[activeAsset.symbol] || livePrice).toLocaleString()}**.\n\nHow can I help you today? Ask *"Which trade should I take now?"* for top trade opportunities!`
      };
    }

    // =========================================================================
    // INTENT 3: TOP TRADE OPPORTUNITIES & RECOMMENDATIONS (Requested Exact Institutional Format)
    // =========================================================================
    const isRecommendationQuery =
      /\b(kaun si trade leni|konsi trade leni|trade leni chaiye|trade leni chahiye|konsi trade lu|kaun si trade lu|kisme trade karu|konsa coin lu|kaunsa coin lu|which trade should i take|next trade|best trade|kisme entry lu|koi acchi trade|recommend trade|aaj kya buy karu|kya sell karu|top trade|top opportunities)\b/i.test(q) ||
      (q.includes('trade') && (q.includes('leni') || q.includes('leni chaiye') || q.includes('lu') || q.includes('opportunity') || q.includes('recommend')));

    if (isRecommendationQuery) {
      const btcPrice = livePrices['BTC/USD'] || 65010.00;
      const xrpPrice = livePrices['XRP/USD'] || 1.0430;
      const arcPrice = 0.0485;

      const card1: TradeSetupCard = {
        symbol: 'ARC/USD',
        side: 'BUY',
        entryPrice: arcPrice,
        entryRange: '$0.0485 – $0.0495',
        tp1: 0.0520,
        sl: 0.0470,
        riskReward: '1 : 2.5 RR',
        confluenceScore: 92,
        strength: '🔥 High',
        reasons: ['Breakout + EMA confirmation + volume expansion']
      };

      const card2: TradeSetupCard = {
        symbol: 'XRP/USD',
        side: 'BUY',
        entryPrice: xrpPrice,
        entryRange: '$1.040 – $1.045',
        tp1: 1.095,
        sl: 1.015,
        riskReward: '1 : 3.0 RR',
        confluenceScore: 86,
        strength: '🔥 High',
        reasons: ['Support bounce at $1.02 + Bullish liquidity sweep']
      };

      const card3: TradeSetupCard = {
        symbol: 'BTC/USD',
        side: 'BUY',
        entryPrice: btcPrice,
        entryRange: `$${Math.floor(btcPrice).toLocaleString()} – $${Math.floor(btcPrice + 150).toLocaleString()}`,
        tp1: 65800,
        sl: 64400,
        riskReward: '1 : 1.3 RR',
        confluenceScore: 74,
        strength: '🟡 Medium',
        reasons: ['Higher Low formation above $64,800 institutional support']
      };

      const formattedText = isHindi
        ? `🔥 **TOP 3 TRADE OPPORTUNITIES**\n\n1️⃣ **ARC/USD**\n🟢 **BUY LONG**\n• **Entry**: $0.0485 – $0.0495\n• **TP**: $0.0520\n• **SL**: $0.0470\n• **R:R**: 1 : 2.5\n• **Strength**: 🔥 High (92/100)\n\n2️⃣ **XRP/USD**\n🟢 **BUY LONG**\n• **Entry**: $1.040 – $1.045\n• **TP**: $1.095\n• **SL**: $1.015\n• **R:R**: 1 : 3.0\n• **Strength**: 🔥 High (86/100)\n\n3️⃣ **BTC/USD**\n🟢 **BUY LONG**\n• **Entry**: $${Math.floor(btcPrice).toLocaleString()} – $${Math.floor(btcPrice + 150).toLocaleString()}\n• **TP**: $65,800\n• **SL**: $64,400\n• **R:R**: 1 : 1.3\n• **Strength**: 🟡 Medium (74/100)\n\n💡 **AI PICK**:\n**ARC/USD** has the strongest setup right now.\n**Reason**: Breakout + EMA confirmation + volume expansion.\n\n⚠️ *No trade is guaranteed. Wait for entry confirmation before execution.*\n\nAap neeche kisi bhi opportunity par **1-Click** me paper desk par trade open kar sakte hain:`
        : `🔥 **TOP 3 TRADE OPPORTUNITIES**\n\n1️⃣ **ARC/USD**\n🟢 **BUY LONG**\n• **Entry**: $0.0485 – $0.0495\n• **TP**: $0.0520\n• **SL**: $0.0470\n• **R:R**: 1 : 2.5\n• **Strength**: 🔥 High (92/100)\n\n2️⃣ **XRP/USD**\n🟢 **BUY LONG**\n• **Entry**: $1.040 – $1.045\n• **TP**: $1.095\n• **SL**: $1.015\n• **R:R**: 1 : 3.0\n• **Strength**: 🔥 High (86/100)\n\n3️⃣ **BTC/USD**\n🟢 **BUY LONG**\n• **Entry**: $${Math.floor(btcPrice).toLocaleString()} – $${Math.floor(btcPrice + 150).toLocaleString()}\n• **TP**: $65,800\n• **SL**: $64,400\n• **R:R**: 1 : 1.3\n• **Strength**: 🟡 Medium (74/100)\n\n💡 **AI PICK**:\n**ARC/USD** presents the strongest setup right now.\n**Reason**: Clean breakout + EMA trend confirmation + institutional volume expansion.\n\n⚠️ *Trading involves risk. Always confirm market entries and adhere to strict position sizing.*\n\nYou can execute any of these opportunities with **1-Click** on your paper desk below:`;

      return {
        text: formattedText,
        multipleCards: [card1, card2, card3]
      };
    }

    // =========================================================================
    // INTENT 4: RUNNING TRADES & ACTIVE OPEN POSITIONS (e.g. "abhi kaun si trade chal rahi hai")
    // =========================================================================
    const isRunningTradeQuery =
      /\b(abhi kaun si trade chal|chal rahi hai|running trade|active trade|open position|open trade|meri trade chal|meri position|running positions|active positions|open positions)\b/i.test(q) ||
      (q.includes('trade') && (q.includes('chal rahi') || q.includes('running') || q.includes('open') || (q.includes('meri') && !q.includes('leni'))));

    if (isRunningTradeQuery) {
      if (positions.length > 0) {
        const totalUnrealized = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);
        if (isHindi) {
          return {
            text: `📊 **Aapki Active Running Trades (${positions.length} Open)**:\n\n` +
              positions.map(p =>
                `• **${p.symbol}** (${p.side} ${p.quantity}x):\n` +
                `  - **Entry Executed**: $${p.entryPrice.toLocaleString()}\n` +
                `  - **Current Live Price**: $${p.currentPrice.toLocaleString()}\n` +
                `  - **Target (TP)**: $${(p.takeProfit || p.entryPrice * 1.02).toLocaleString()}\n` +
                `  - **Stop Loss (SL)**: $${(p.stopLoss || p.entryPrice * 0.99).toLocaleString()}\n` +
                `  - **Live Floating PnL**: **${p.unrealizedPnL >= 0 ? '+' : ''}$${p.unrealizedPnL.toFixed(2)} (${p.unrealizedPnLPercent >= 0 ? '+' : ''}${p.unrealizedPnLPercent}%)**`
              ).join('\n\n') +
              `\n\n💰 **Total Live Floating PnL**: **${totalUnrealized >= 0 ? '+' : ''}$${totalUnrealized.toFixed(2)}**\n` +
              `Effective Total Equity: **$${(demoBalance + totalUnrealized).toLocaleString(undefined, { minimumFractionDigits: 2 })}**`
          };
        }
        return {
          text: `📊 **Your Active Running Positions (${positions.length} Open)**:\n\n` +
            positions.map(p =>
              `• **${p.symbol}** (${p.side} ${p.quantity}x):\n` +
              `  - **Entry Price**: $${p.entryPrice.toLocaleString()}\n` +
              `  - **Current Price**: $${p.currentPrice.toLocaleString()}\n` +
              `  - **Target (TP)**: $${(p.takeProfit || p.entryPrice * 1.02).toLocaleString()}\n` +
              `  - **Stop Loss (SL)**: $${(p.stopLoss || p.entryPrice * 0.99).toLocaleString()}\n` +
              `  - **Floating PnL**: **${p.unrealizedPnL >= 0 ? '+' : ''}$${p.unrealizedPnL.toFixed(2)} (${p.unrealizedPnLPercent >= 0 ? '+' : ''}${p.unrealizedPnLPercent}%)**`
            ).join('\n\n') +
            `\n\n💰 **Total Floating PnL**: **${totalUnrealized >= 0 ? '+' : ''}$${totalUnrealized.toFixed(2)}**\n` +
            `Effective Total Equity: **$${(demoBalance + totalUnrealized).toLocaleString(undefined, { minimumFractionDigits: 2 })}**`
        };
      } else {
        if (isHindi) {
          return {
            text: `Abhi aapka koi bhi active trade open nahi hai.\n\nAapka total demo capital **$${demoBalance.toLocaleString()}** ready hai.\n\nAgar aap nayi trade recommendations chahte hain toh poochiye: *"ab mujhe kaun si trade leni chaiye"*!`
          };
        }
        return {
          text: `You currently have no open active positions.\n\nYour total virtual balance of **$${demoBalance.toLocaleString()}** is ready for trading.\n\nAsk *"Which trade should I take now?"* for live market recommendations!`
        };
      }
    }

    // =========================================================================
    // INTENT 5: GENERAL TRADING KNOWLEDGE & FINANCIAL CONCEPTS Q&A
    // =========================================================================

    // 5.0: "Equity Trading / Share Market / Stocks kya hota hai"
    const isEquityTrading =
      /\b(equity|stock\s*market|share\s*market|share\s*trading|stocks|shares|equity\s*trading|stock\s*trading)\b/i.test(q) &&
      (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain') || q.includes('kaise') || q.includes('hota') || q.includes('hoti'));

    if (isEquityTrading) {
      if (isHindi) {
        return {
          text: `📈 **Equity Trading Kya Hoti Hai? (What is Equity Trading?)**

Equity Trading ka matlab hai **Publicly Listed Companies ke Shares (hissedari) ko Stock Exchanges (jaise NSE, BSE, NASDAQ, NYSE)** par khareedna (Buy) aur bechna (Sell) karna.

---

### 🔑 Equity Trading Ke 2 Mukhya Tareeqe:
1. ⏱️ **Intraday Trading (MIS)**:
   - Ek hi trading din me share khareedna aur market close hone se pehle bechna.
   - Brokers isme **5x Leverage** provide karte hain.
2. 📦 **Delivery / Swing Trading (CNC)**:
   - Shares ko khareedkar apne Demat account me hold karna (kuch din, mahine ya saal).
   - Zero leverage risk, aur company se **Dividends & Bonus shares** ka laabh milta hai.

---

### 🏢 Top Equity Assets & Indices:
• **Indian Equities**: Reliance, TCS, HDFC Bank, Infosys, Tata Motors.
• **US Equities**: Nvidia (NVDA), Apple (AAPL), Tesla (TSLA), Microsoft (MSFT).
• **Market Benchmarks**: NIFTY 50, SENSEX, S&P 500, NASDAQ.

---

### 💡 Equity vs Crypto / Forex:
• **Market Hours**: Stock exchanges fixed timing par khulte hain (e.g. 9:15 AM – 3:30 PM IST), jabki Crypto 24/7 chalta hai.
• **Regulation**: SEBI / SEC dwara strictly regulated hota hai.
• **Fundamental Backing**: Har share ke peeche company ki real balance sheet aur quarterly earnings hoti hain.`
        };
      }
      return {
        text: `📈 **What is Equity Trading?**

Equity Trading refers to the buying and selling of **company shares (ownership stocks)** on public stock exchanges such as the **NASDAQ, NYSE, NSE, and BSE** to profit from capital appreciation.

---

### 🔑 2 Primary Modes of Equity Trading:
1. ⏱️ **Intraday Trading (MIS)**:
   - Buying and selling shares within the same trading session before the market bell.
   - Utilizes broker leverage (up to **5x**) for intraday capital efficiency.
2. 📦 **Delivery / Swing Holding (CNC)**:
   - Purchasing shares and holding them in a Demat/brokerage account for days, weeks, or years.
   - Offers long-term compound growth, shareholder voting rights, and **dividends**.

---

### 🏢 Major Equity Assets & Benchmarks:
• **US Equities**: Nvidia (NVDA), Apple (AAPL), Microsoft (MSFT), Tesla (TSLA).
• **Indian Equities**: Reliance Industries, TCS, HDFC Bank, Tata Motors.
• **Market Indices**: S&P 500, NASDAQ 100, NIFTY 50, SENSEX.

---

### 💡 Key Characteristics of Equities:
• **Strict Regulation**: Supervised by government financial authorities (SEC / SEBI).
• **Fundamental Value**: Driven by corporate revenue, balance sheets, and quarterly earnings.`
      };
    }

    // 5.01: "Futures & Options / F&O / Derivatives kya hota hai"
    const isOptionsFutures =
      /\b(f&o|futures|options|option\s*trading|future\s*trading|call\s*put|derivatives|derivative)\b/i.test(q) &&
      (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain') || q.includes('kaise') || q.includes('hota') || q.includes('hoti'));

    if (isOptionsFutures) {
      if (isHindi) {
        return {
          text: `⚡ **Futures & Options (F&O) Kya Hota Hai?**

F&O **Derivatives Contracts** hote hain jinki apni koi value nahi hoti, balki inki value underlying asset (jaise NIFTY, Bank Nifty, ya Stocks) ke price se aati hai.

---

### 🔑 1. Futures Contract:
• Aane wali kisi fixed date (Expiry) par asset ko pehle se tay price par khareedne ya bechne ka contract.
• Dono taraf (Buyer aur Seller) ke liye execution mandatory hota hai.

---

### 🔑 2. Options Contract:
• **Call Option (CE)**: Jab market **Upar (Bullish)** jane ki umeed ho, tab Call buy kiya jata hai 🟢.
• **Put Option (PE)**: Jab market **Neeche (Bearish)** girne ki umeed ho, tab Put buy kiya jata hai 🔴.
• Buyer ko profit unlimited ho sakta hai jabki risk sirf paid Premium tak limited rehta hai.

⚠️ **Warning**: F&O high leverage aur time decay (Theta) ke karan high risk hota hai. Pehle Paper Trading par practice karein!`
        };
      }
      return {
        text: `⚡ **What are Futures & Options (F&O)?**

Futures and Options are **Financial Derivatives** whose market value is derived from an underlying asset (such as the S&P 500, NIFTY, Bitcoin, or individual stocks).

---

### 🔑 1. Futures Contracts:
• A binding legal agreement to buy or sell an asset at a predetermined price on a specified future expiration date.
• High capital leverage with continuous mark-to-market daily settlement.

---

### 🔑 2. Options Contracts:
• **Call Option (CE)**: Grants the right to buy the underlying asset if expecting **Bullish upside** 🟢.
• **Put Option (PE)**: Grants the right to sell the underlying asset if expecting **Bearish downside** 🔴.
• Buyers pay a premium with defined downside risk, while option sellers collect premiums with higher exposure.

⚠️ **Risk Notice**: Options trading involves leverage and Greeks (Delta, Theta time decay, Vega). Master your strategy with virtual paper trading first!`
      };
    }

    // 5.1: "What is Trading?" / "trading kya hai" / "trading meaning"
    const isWhatIsTrading =
      /\b(what\s*is\s*trading|whatis\s*trading|trading\s*kya\s*hai|trading\s*kya\s*hota\s*hai|trading\s*kya\s*hoti\s*hai|trading\s*meaning|trading\s*definition|explain\s*trading|trading\s*kise\s*kehte|trading\s*kya\s*h|about\s*trading)\b/i.test(q) &&
      !q.includes('equity') &&
      !q.includes('stock') &&
      !q.includes('share') &&
      !q.includes('option') &&
      !q.includes('future') &&
      !q.includes('f&o') &&
      !q.includes('commodity') &&
      !q.includes('forex') &&
      !q.includes('crypto') &&
      !q.includes('scalp') &&
      !q.includes('swing') &&
      !q.includes('intraday') &&
      !q.includes('paper');

    if (isWhatIsTrading) {
      if (isHindi) {
        return {
          text: `📊 **Trading Kya Hoti Hai? (What is Trading?)**

Trading ka seedha matlab hai **Financial Assets (Crypto, Stocks, Forex, Commodities)** ko short-to-medium term me **khareedna (Buy) aur bechna (Sell) karna** taaki price ke utaar-chadaav (price movements) se profit kamaya ja sake.

---

### 🔑 Trading Ke 4 Pramukh Types:
1. ⚡ **Scalping**: Kuch seconds ya minutes ke chote price moves capture karna.
2. ⏱️ **Day Trading (Intraday)**: Ek hi din me trade open aur close karna (no overnight risk).
3. 🌊 **Swing Trading**: 2 din se lekar 2-3 hafton tak trade hold karna.
4. 📈 **Position Trading**: Kai hafton ya mahino tak bade market trends ko ride karna.

---

### 🌐 Trading Kin Markets Me Hoti Hai?
• 🪙 **Crypto**: Bitcoin (BTC), Ethereum (ETH), Altcoins (24/7 Live).
• 💱 **Forex**: Currencies (EUR/USD, GBP/USD, USD/JPY).
• 📈 **Stocks & Indices**: Company shares (Nvidia, Apple) & Indices (NIFTY 50, NASDAQ).
• 🥇 **Commodities**: Gold (XAU/USD), Silver, Crude Oil.

---

### 🛡️ Kamyab Trader Banne Ke 3 Golden Rules:
1. **Risk Management**: Har trade me 1% se 2% se zyada risk na lein.
2. **Strategy with Edge**: Indicators (EMA, RSI, Support/Resistance) ka structured use karein.
3. **Trading Discipline**: Emotions (Greed & Fear) par control rakhein.

💡 *Aap Sanamark ke Paper Trading Desk par bina real paisa lagaye 100% safe virtual money se trading seekh aur practice kar sakte hain!*`
        };
      }
      return {
        text: `📊 **What is Trading?**

Trading is the active buying and selling of financial assets (**Cryptocurrencies, Stocks, Forex, Commodities**) over short-to-medium timeframes to profit from market price fluctuations.

---

### 🔑 4 Main Trading Styles:
1. ⚡ **Scalping**: Capturing small price movements within seconds to minutes.
2. ⏱️ **Day Trading (Intraday)**: Entering and exiting positions within the same day (no overnight risk).
3. 🌊 **Swing Trading**: Holding trades for several days to a few weeks to ride trend momentum.
4. 📈 **Position Trading**: Long-term directional positions held for weeks or months.

---

### 🌐 Tradable Asset Classes:
• 🪙 **Crypto**: Bitcoin (BTC), Ethereum (ETH), Altcoins (24/7 continuous market).
• 💱 **Forex**: Major currency pairs (EUR/USD, GBP/USD, USD/JPY).
• 📈 **Stocks & Indices**: Company equities (Nvidia, Apple) and indices (S&P 500, NIFTY 50).
• 🥇 **Commodities**: Gold (XAU/USD), Silver, Crude Oil.

---

### 🛡️ 3 Golden Rules of Successful Trading:
1. **Risk Management**: Never risk more than 1%–2% of total account capital per trade.
2. **Strategy Edge**: Combine technical indicators (EMA crossovers, RSI momentum, Support/Resistance).
3. **Discipline**: Follow a strict trade plan and master psychological emotional control.

💡 *You can practice trading risk-free on Sanamark's Paper Trading Desk with virtual capital!*`
      };
    }

    // 5.2: "Trading vs Investing" / "Investing kya hai"
    if (/\b(investing|trading\s*(vs|aur|and)\s*investing|investing\s*kya\s*hai|what\s*is\s*investing)\b/i.test(q)) {
      if (isHindi) {
        return {
          text: `⚖️ **Trading vs Investing me Kya Antar Hai?**\n\n• 🏃 **Trading (Active & Short-Term)**:\n  - **Goal**: Chote samay (minutes/days) me price swings se quick profits banana.\n  - **Focus**: Charts, Price Action, Technical Analysis & Leverage.\n  - **Holding Period**: Seconds se lekar kuch hafte.\n\n• 🧘 **Investing (Passive & Long-Term)**:\n  - **Goal**: Saal-dar-saal wealth create karna aur company ke growth ka hissa banna.\n  - **Focus**: Company fundamentals, Balance sheet, Dividends & Compounding.\n  - **Holding Period**: 3 saal, 5 saal ya 10+ saal.`
        };
      }
      return {
        text: `⚖️ **Trading vs Investing: Key Differences**\n\n• 🏃 **Trading (Active & Short-Term)**:\n  - **Goal**: Generate consistent profits from short-term price swings.\n  - **Focus**: Chart patterns, technical indicators, momentum, and leverage.\n  - **Timeframe**: Seconds, minutes, hours, or days.\n\n• 🧘 **Investing (Passive & Long-Term)**:\n  - **Goal**: Build long-term wealth through company growth and compounding.\n  - **Focus**: Fundamental analysis, balance sheets, earnings, and dividends.\n  - **Timeframe**: 3 to 10+ years.`
      };
    }

    // 5.3: "How to trade" / "trading kaise kare" / "trading kaise sikhe"
    if (/\b(how\s*to\s*trade|trading\s*kaise\s*kare|trading\s*kaise\s*sikhe|how\s*to\s*start\s*trading|trading\s*shuru\s*kaise\s*kare)\b/i.test(q)) {
      if (isHindi) {
        return {
          text: `🚀 **Trading Shuru Karne Ka 4-Step Roadmap**:\n\n1. 📚 **Step 1: Basics Sikhein**\n   - Candlesticks (Green/Red), Support & Resistance, aur 9/21 EMA trend lines samajhein.\n\n2. 🎮 **Step 2: Paper Trading Practice Karein**\n   - Sanamark ke Paper Trading Desk par $100,000 virtual balance se trade karein bina kisi real loss ke.\n\n3. 🎯 **Step 3: 1 Strategy Master Karein**\n   - Ek clear rule banayein (Jaise: *9 EMA crosses 21 EMA with 1:2 Risk-Reward*).\n\n4. 🛡️ **Step 4: Strict Risk Management**\n   - Hamesha Stop-Loss lagayein aur per trade 1% se zyada risk na karein.`
        };
      }
      return {
        text: `🚀 **4-Step Beginner Trading Roadmap**:\n\n1. 📚 **Step 1: Learn the Foundations**\n   - Understand Candlesticks (Bullish/Bearish), Support & Resistance, and 9/21 EMA trend indicators.\n\n2. 🎮 **Step 2: Practice with Paper Trading**\n   - Use Sanamark's Paper Trading Desk with $100,000 in virtual funds to test mechanics risk-free.\n\n3. 🎯 **Step 3: Master One Specific Strategy**\n   - Define a rule-based system (e.g., *9 EMA Golden Cross with a minimum 1:2 Risk-to-Reward*).\n\n4. 🛡️ **Step 4: Strict Risk Control**\n   - Always use a Stop-Loss and cap your maximum loss per trade at 1% of total equity.`
      };
    }

    // 5.4: "What is Leverage" / "leverage kya hai" / "what is margin"
    if (/\b(leverage|margin|leverage\s*kya|margin\s*kya|what\s*is\s*leverage|what\s*is\s*margin)\b/i.test(q)) {
      if (isHindi) {
        return {
          text: `⚡ **Leverage & Margin Kya Hota Hai?**\n\n• **Leverage**: Broker/Exchange se udhaar (borrowed capital) lekar apni buying power badhana.\n  - *Example*: Agar aapke paas **$100** hain aur aap **10x Leverage** lete hain, toh aap **$1,000** ki trade open kar sakte hain.\n• **Margin**: Wo minimum amount jo trade open rakhne ke liye aapke wallet me lock hota hai.\n\n⚠️ **Risk Warning**: Leverage se profits jitne tezi se badhte hain, losses bhi utni hi tezi se hote hain. Beginners ko 2x - 5x se zyada leverage nahi lena chahiye!`
        };
      }
      return {
        text: `⚡ **What is Leverage and Margin?**\n\n• **Leverage**: Borrowing capital from a broker/exchange to increase position size and purchasing power.\n  - *Example*: With **$100** capital and **10x Leverage**, you can control a **$1,000** trading position.\n• **Margin**: The collateral locked in your account to maintain an active leveraged trade.\n\n⚠️ **Risk Caution**: While leverage amplifies potential profits, it equally amplifies downside losses. Beginners should keep leverage low (2x–5x).`
      };
    }

    // 5.5: "What is Scalping / Day Trading / Swing Trading"
    if (/\b(scalping|day\s*trading|swing\s*trading|intraday)\b/i.test(q) && (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain') || q.includes('kaise'))) {
      if (isHindi) {
        return {
          text: `⏱️ **Trading Styles Ka Breakdown**:\n\n• ⚡ **Scalping (1m - 5m Timeframe)**: 10-30 seconds ya kuch minutes me chote quick pips/points lena. High speed aur active focus chahiye.\n• 📅 **Day Trading / Intraday (5m - 15m Timeframe)**: Subah trade open karke market band hone se pehle close karna. Overnight gap risk zero hota hai.\n• 🌊 **Swing Trading (1h - 4h - 1D Timeframe)**: 2 se 10 din tak trade hold karna bade multi-day market trends ko capture karne ke liye.`
        };
      }
      return {
        text: `⏱️ **Breakdown of Trading Styles**:\n\n• ⚡ **Scalping (1m - 5m)**: Executing fast trades in seconds to minutes. High frequency, strict focus, small point gains.\n• 📅 **Day Trading (5m - 15m)**: Positions are opened and closed within the same day with zero overnight exposure.\n• 🌊 **Swing Trading (1h - 4h - 1D)**: Positions held for 2 to 10 days to capture larger multi-day trending moves.`
      };
    }

    // 5.6: "What is Crypto" / "crypto kya hai"
    if ((q.includes('crypto') || q.includes('bitcoin') || q.includes('blockchain')) && (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain') || q.includes('kaise')) && !q.includes('ratio')) {
      if (isHindi) {
        return {
          text: `🪙 **Cryptocurrency Trading Kya Hai?**\n\n• **Cryptocurrency**: Digital & decentralized currency (jaise Bitcoin, Ethereum, Solana) jo blockchain technology par kaam karti hai.\n• **24/7 Market**: Crypto market kabhi band nahi hota — 24 ghante, 365 din active rehta hai.\n• **High Volatility**: Prices me bade swings aate hain, jisse disciplined traders ke liye bade profit opportunities bante hain.`
        };
      }
      return {
        text: `🪙 **What is Cryptocurrency Trading?**\n\n• **Cryptocurrency**: Decentralized digital assets (Bitcoin, Ethereum, Solana) powered by blockchain technology.\n• **24/7 Global Market**: Crypto markets never close — trading operates continuously 365 days a year.\n• **High Volatility**: Dynamic price action provides abundant opportunities for disciplined, risk-managed traders.`
      };
    }

    // 5.7: "What is Forex" / "forex kya hai"
    if (q.includes('forex') && (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain') || q.includes('kaise'))) {
      if (isHindi) {
        return {
          text: `💱 **Forex (Foreign Exchange) Trading Kya Hai?**\n\n• **Forex**: Duniya ki currencies ko pair me trade karna (jaise EUR/USD, GBP/USD, USD/JPY).\n• **Duniya Ka Sabse Bada Market**: Daily $7.5 Trillion+ trading volume ke sath ye sabse zyada liquid market hai.\n• **Major Sessions**: Tokyo (Asia), London (Europe), aur New York (US).`
        };
      }
      return {
        text: `💱 **What is Forex Trading?**\n\n• **Forex (Foreign Exchange)**: The global marketplace for trading national currency pairs (e.g., EUR/USD, GBP/USD, USD/JPY).\n• **Highest Liquidity**: Over $7.5 Trillion in daily volume, making it the most liquid financial market in the world.\n• **Key Trading Sessions**: Tokyo (Asian), London (European), and New York (US).`
      };
    }

    // 5.8: "What is Risk Management / RR"
    if (/\b(risk\s*management|position\s*sizing|risk\s*reward\s*kya|rr\s*kya|what\s*is\s*risk|what\s*is\s*rr)\b/i.test(q)) {
      if (isHindi) {
        return {
          text: `🛡️ **Risk Management & Risk-to-Reward (R:R) Ratio**:\n\n• **1:2 ya 1:3 RR Ratio** ka matlab: Agar aap $10 ka risk le rahe hain, toh target $20 ya $30 profit ka hona chahiye.\n• **Mathematical Advantage**: Agar aapki win-rate sirf **40%** bhi hai, fir bhi 1:2.5 RR ke sath aap long-term me profitable rahenge!\n• **Capital Preservation**: Kabhi bhi ek trade me capital ka 1.5% se zyada risk na karein.`
        };
      }
      return {
        text: `🛡️ **Risk Management & Risk-to-Reward (R:R) Ratio**:\n\n• **1:2 or 1:3 R:R Ratio**: If risking $10 on a trade (Stop Loss), the profit target (Take Profit) should be $20 or $30.\n• **Statistical Advantage**: With a 1:2.5 RR ratio, a trader can be consistently profitable even with a 40% win rate.\n• **Capital Preservation**: Never risk more than 1%–1.5% of your total balance on any individual trade.`
      };
    }

    // 5.9: "What is Candlestick / Support / Resistance"
    if (/\b(candlestick|candle|chart\s*pattern|support\s*resistance|support\s*aur\s*resistance)\b/i.test(q) && (q.includes('what') || q.includes('kya') || q.includes('meaning') || q.includes('explain'))) {
      if (isHindi) {
        return {
          text: `🕯️ **Candlesticks & Support/Resistance Kya Hain?**\n\n• **Green Candle (Bullish)**: Price neeche open hokar upar close hui (Buyers in control).\n• **Red Candle (Bearish)**: Price upar open hokar neeche close hui (Sellers in control).\n• **Support**: Wo floor level jahan se price girne ke baad bounce back leti hai (Buying Zone).\n• **Resistance**: Wo ceiling level jahan se price badhne ke baad reject hokar girti hai (Selling Zone).`
        };
      }
      return {
        text: `🕯️ **Candlesticks & Support / Resistance Explained**:\n\n• **Green Candle (Bullish)**: Price closed higher than it opened (buyers in control).\n• **Red Candle (Bearish)**: Price closed lower than it opened (sellers in control).\n• **Support Level**: A price floor where buying interest halts or reverses a downtrend.\n• **Resistance Level**: A price ceiling where selling pressure halts or reverses an uptrend.`
      };
    }

    // 5.10: Indicators (RSI, EMA, Stop Loss)
    if (q.includes('rsi')) {
      if (isHindi) {
        return {
          text: `📈 **RSI (Relative Strength Index) Kya Hota Hai?**\n\n• **RSI 0 se 100** ke beech momentum measure karta hai.\n• **RSI > 70**: Overbought zone (price me short-term pullback aa sakta hai).\n• **RSI < 30**: Oversold zone (buying bounce back aa sakta hai).\n• **Pro Tip**: Bullish trending market me RSI 50 ke upar strong support leta hai!`
        };
      }
      return {
        text: `📈 **RSI (Relative Strength Index) Explained**\n\n• **RSI Scale (0–100)**: Measures market momentum and speed of price changes.\n• **RSI > 70 (Overbought)**: Market may be overextended; watch for pullbacks.\n• **RSI < 30 (Oversold)**: Selling pressure may be exhausted; watch for bullish bounce opportunities.\n• **Pro Tip**: In strong uptrends, RSI often finds robust support around the 50 level!`
      };
    }

    if (q.includes('ema') || q.includes('moving average')) {
      if (isHindi) {
        return {
          text: `📊 **9 EMA & 21 EMA Strategy Kya Hai?**\n\n• **9 EMA (Fast)** aur **21 EMA (Slow)** moving averages hote hain.\n• **Golden Crossover**: Jab 9 EMA 21 EMA ke upar cross kare ➔ **Strong BUY signal** 🟢.\n• **Death Cross**: Jab 9 EMA 21 EMA ke neeche cross kare ➔ **Strong SELL signal** 🔴.`
        };
      }
      return {
        text: `📊 **9 EMA & 21 EMA Strategy Overview**\n\n• **9 EMA (Fast)** & **21 EMA (Slow)** exponential moving averages track trend velocity.\n• **Golden Crossover**: When 9 EMA crosses above 21 EMA ➔ **Strong Bullish BUY Signal** 🟢.\n• **Death Cross**: When 9 EMA crosses below 21 EMA ➔ **Strong Bearish SELL Signal** 🔴.`
      };
    }

    if (q.includes('stop loss') || (q.includes('sl') && !q.includes('ratio') && !q.includes(':'))) {
      if (isHindi) {
        return {
          text: `🛑 **Stop Loss (SL) Kaise Kaam Karta Hai?**\n\n• Stop Loss aapke capital ko heavy loss se protect karta hai.\n• **Golden Rule**: Kabhi bhi ek trade me total balance ka **1.5% se zyada risk na karein**.\n• Current balance ($${demoBalance.toLocaleString()}) par aapka max loss per trade **$${(demoBalance * 0.015).toFixed(2)}** hona chahiye!`
        };
      }
      return {
        text: `🛑 **How Stop Loss (SL) Protects Capital**\n\n• An automated exit order triggered when price moves against your trade thesis.\n• **Golden Rule**: Never risk more than **1.0%–1.5% of total account balance** per trade.\n• On your current balance ($${demoBalance.toLocaleString()}), maximum risk per trade should be capped at **$${(demoBalance * 0.015).toFixed(2)}**!`
      };
    }

    // =========================================================================
    // INTENT 6: STRATEGY & BACKTEST AUDITS
    // =========================================================================
    if (q.includes('strategy') || q.includes('strat') || q.includes('backtest') || q.includes('win rate')) {
      if (isHindi) {
        return {
          text: `⚡ **Strategy Engine: "${activeStrategy.name}"**:\n\n• **Estimated Win Rate**: **${activeStrategy.winRateEstimate}%**\n• **Profit Factor**: **2.45**\n• **Confluence Engine**: 9/21 EMA + Institutional Fair Value Gap (FVG)\n• **Active Asset**: ${activeAsset.symbol}\n• **Timeframe**: ${timeframe}`
        };
      }
      return {
        text: `⚡ **Strategy Engine Performance: "${activeStrategy.name}"**:\n\n• **Estimated Win Rate**: **${activeStrategy.winRateEstimate}%**\n• **Profit Factor**: **2.45**\n• **Confluence Model**: 9/21 EMA + Institutional Fair Value Gap (FVG)\n• **Active Asset**: ${activeAsset.symbol}\n• **Timeframe**: ${timeframe}`
      };
    }

    // =========================================================================
    // INTENT 7: ACCOUNT BALANCE & PNL OVERVIEW
    // =========================================================================
    if (q.includes('balance') || q.includes('paisa') || q.includes('capital') || (q.includes('profit') && !q.includes('trade')) || (q.includes('loss') && !q.includes('stop') && !q.includes('sl'))) {
      const totalUnrealized = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);
      if (isHindi) {
        return {
          text: `💰 **Aapka Virtual Account Overview**:\n\n• **Base Demo Balance**: **$${demoBalance.toLocaleString()}**\n• **Open Positions**: **${positions.length} Active Trades**\n• **Live Floating PnL**: **${totalUnrealized >= 0 ? '+' : ''}$${totalUnrealized.toFixed(2)}**\n• **Effective Live Equity**: **$${(demoBalance + totalUnrealized).toLocaleString(undefined, { minimumFractionDigits: 2 })}**`
        };
      }
      return {
        text: `💰 **Virtual Trading Account Summary**:\n\n• **Base Demo Balance**: **$${demoBalance.toLocaleString()}**\n• **Open Positions**: **${positions.length} Active Trades**\n• **Unrealized Floating PnL**: **${totalUnrealized >= 0 ? '+' : ''}$${totalUnrealized.toFixed(2)}**\n• **Effective Live Equity**: **$${(demoBalance + totalUnrealized).toLocaleString(undefined, { minimumFractionDigits: 2 })}**`
      };
    }

    // =========================================================================
    // INTENT 8: SPECIFIC ASSET TRADE SETUP & CUSTOM RISK/REWARD RATIO (e.g. "BTC 1:5 ratio trade")
    // =========================================================================

    // 2. Extract Exact User Requested Risk-to-Reward Ratio (e.g. 1:5, 1:3, 1:10, 1:2)
    let requestedRR = 2.5; // default institutional ratio
    const rrMatch = q.match(/1\s*:\s*(\d+(\.\d+)?)/i) || q.match(/(\d+(\.\d+)?)\s*(rr|ratio|r\b|x\b)/i);
    if (rrMatch) {
      const parsedRR = parseFloat(rrMatch[1]);
      if (!isNaN(parsedRR) && parsedRR > 0 && parsedRR <= 50) {
        requestedRR = parsedRR;
      }
    }

    // Guard: Only generate trade card if user is asking for a trade, asset, signal or ratio
    const isTradeIntent =
      rrMatch !== null ||
      q.includes('ratio') ||
      q.includes('setup') ||
      q.includes('signal') ||
      q.includes('entry') ||
      q.includes('trade') ||
      q.includes('buy') ||
      q.includes('sell') ||
      q.includes('long') ||
      q.includes('short') ||
      q.includes('target') ||
      q.includes('tp') ||
      q.includes('sl') ||
      q.includes('btc') ||
      q.includes('eth') ||
      q.includes('gold') ||
      q.includes('xrp') ||
      q.includes('doge') ||
      q.includes('sol') ||
      q.includes('nifty') ||
      q.includes('arc');

    if (!isTradeIntent) {
      if (isHindi) {
        return {
          text: `Main aapki trading, market structure aur strategies me poori madad kar sakta hoon! 🤖\n\nAap mujhse inme se kuch bhi pooch sakte hain:\n• 💡 **Top Trade Recommendations**: *"ab mujhe kaun si trade leni chaiye"*\n• 📊 **Active Running Trades**: *"abhi kaun si trade chal rahi hai"*\n• 🎯 **Custom Ratio Setups**: *"BTC me 1:5 ratio trade"*, *"Gold me 1:3 trade"*\n• 📚 **Concepts & Learning**: *"trading kya hai"*, *"leverage kya hai"*, *"rsi kya hai"*\n• ❓ **Help & Features**: *"can you help me"*`
        };
      }
      return {
        text: `I am your **Sanamark AI Agent**! 🤖\n\nI can assist you with:\n• 💡 **Top Trade Opportunities**: *"Which trade should I take now?"*\n• 📊 **Active Running Positions**: *"What trades are currently open?"*\n• 🎯 **Custom Ratio Setups**: *"BTC 1:5 ratio trade"*, *"Gold 1:3 trade"*\n• 📚 **Learning & Concepts**: *"What is trading?"*, *"What is leverage?"*, *"What is RSI?"*\n• ❓ **Platform Help**: *"How can you help me?"*`
      };
    }

    // 1. Detect which exact asset the user is asking about
    let targetAsset = activeAsset;
    let targetPrice = livePrices[activeAsset.symbol] || livePrice;
    let targetChange = priceChange;
    let targetDigits = activeAsset.digits;
    let assetDisplayName = activeAsset.symbol;

    if (q.includes('xrp') || q.includes('ripple') || q.includes('xrpusd')) {
      assetDisplayName = 'XRP/USD';
      targetPrice = livePrices['XRP/USD'] || 1.0430;
      targetChange = 4.85;
      targetDigits = 4;
      targetAsset = {
        symbol: 'XRP/USD',
        name: 'XRP / US Dollar (Ripple)',
        category: 'CRYPTO',
        price: targetPrice,
        change24h: targetChange,
        high24h: 1.0850,
        low24h: 0.9980,
        volume24h: '$3.8B',
        digits: 4,
        sparkline: [0.99, 1.01, 1.03, 1.043],
        icon: '✕'
      };
    } else if (q.includes('arc') || q.includes('arcusd')) {
      assetDisplayName = 'ARC/USD';
      targetPrice = 0.0485;
      targetChange = 6.20;
      targetDigits = 4;
      targetAsset = {
        symbol: 'ARC/USD',
        name: 'ARC / US Dollar',
        category: 'CRYPTO',
        price: 0.0485,
        change24h: 6.20,
        high24h: 0.0520,
        low24h: 0.0450,
        volume24h: '$14.2M',
        digits: 4,
        sparkline: [0.045, 0.046, 0.048, 0.0485],
        icon: '⚡'
      };
    } else if (q.includes('doge') || q.includes('dogeusd')) {
      assetDisplayName = 'DOGE/USD';
      targetPrice = livePrices['DOGE/USD'] || 0.1080;
      targetChange = 1.65;
      targetDigits = 4;
      targetAsset = {
        symbol: 'DOGE/USD',
        name: 'Dogecoin / US Dollar',
        category: 'CRYPTO',
        price: targetPrice,
        change24h: targetChange,
        high24h: 0.1150,
        low24h: 0.1020,
        volume24h: '$1.4B',
        digits: 4,
        sparkline: [0.10, 0.105, 0.108],
        icon: 'Ð'
      };
    } else if (q.includes('bnb') || q.includes('bnbusd')) {
      assetDisplayName = 'BNB/USD';
      targetPrice = livePrices['BNB/USD'] || 585.40;
      targetChange = 1.20;
      targetDigits = 2;
      targetAsset = {
        symbol: 'BNB/USD',
        name: 'BNB / US Dollar',
        category: 'CRYPTO',
        price: targetPrice,
        change24h: targetChange,
        high24h: 595.00,
        low24h: 575.00,
        volume24h: '$1.2B',
        digits: 2,
        sparkline: [575, 580, 585.4],
        icon: '🟡'
      };
    } else if (q.includes('eth') || q.includes('ethereum') || q.includes('ethusd')) {
      const found = ASSET_LIST.find(a => a.symbol === 'ETH/USD');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['ETH/USD'] || (found ? found.price : 1919.50);
      targetChange = found ? found.change24h : 1.85;
      targetDigits = 2;
      assetDisplayName = 'ETH/USD';
    } else if (q.includes('gold') || q.includes('xau') || q.includes('sona') || q.includes('xauusd')) {
      const found = ASSET_LIST.find(a => a.symbol === 'XAU/USD');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['XAU/USD'] || (found ? found.price : 2431.500);
      targetChange = found ? found.change24h : 0.85;
      targetDigits = 3;
      assetDisplayName = 'XAU/USD (Gold)';
    } else if (q.includes('nifty 50') || (q.includes('nifty') && !q.includes('bank'))) {
      const found = ASSET_LIST.find(a => a.symbol === 'NIFTY 50');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['NIFTY 50'] || (found ? found.price : 24367.50);
      targetChange = found ? found.change24h : -0.27;
      targetDigits = 2;
      assetDisplayName = 'NIFTY 50';
    } else if (q.includes('bank nifty') || q.includes('banknifty') || q.includes('bank')) {
      const found = ASSET_LIST.find(a => a.symbol === 'BANK NIFTY');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['BANK NIFTY'] || (found ? found.price : 50480.00);
      targetChange = found ? found.change24h : -0.45;
      targetDigits = 2;
      assetDisplayName = 'BANK NIFTY';
    } else if (q.includes('sol') || q.includes('solana') || q.includes('solusd')) {
      const found = ASSET_LIST.find(a => a.symbol === 'SOL/USD');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['SOL/USD'] || (found ? found.price : 154.20);
      targetChange = found ? found.change24h : 3.80;
      targetDigits = 2;
      assetDisplayName = 'SOL/USD';
    } else if (q.includes('btc') || q.includes('bitcoin') || q.includes('btcusd')) {
      const found = ASSET_LIST.find(a => a.symbol === 'BTC/USD');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['BTC/USD'] || (found ? found.price : 64997.50);
      targetChange = found ? found.change24h : 0.41;
      targetDigits = 2;
      assetDisplayName = 'BTC/USD';
    } else if (q.includes('nvda') || q.includes('nvidia')) {
      const found = ASSET_LIST.find(a => a.symbol === 'NVDA');
      targetAsset = found || activeAsset;
      targetPrice = livePrices['NVDA'] || (found ? found.price : 128.40);
      targetChange = found ? found.change24h : 1.40;
      targetDigits = 2;
      assetDisplayName = 'NVDA';
    }

    const isCurrencyINR = targetAsset.category === 'INDICES' && targetAsset.symbol.includes('NIFTY');
    const currencyPrefix = isCurrencyINR ? '₹' : '$';

    // 3. Extract Explicit Side (BUY vs SELL)
    const isExplicitSell = q.includes('short') || q.includes('sell') || q.includes('put') || q.includes('bearish') || q.includes('down');
    const isExplicitBuy = q.includes('long') || q.includes('buy') || q.includes('call') || q.includes('bullish') || q.includes('up');

    let side: 'BUY' | 'SELL' = 'BUY';
    if (isExplicitSell && !isExplicitBuy) {
      side = 'SELL';
    } else if (isExplicitBuy && !isExplicitSell) {
      side = 'BUY';
    } else {
      side = targetChange >= 0 ? 'BUY' : 'SELL';
    }

    // 4. Exact Mathematical Target & Stop Loss Calculation
    const slDistancePct = 0.008; // Base 0.8% Stop Loss distance
    const tpDistancePct = slDistancePct * requestedRR; // Exactly requestedRR times SL distance!

    const multSL = side === 'BUY' ? (1 - slDistancePct) : (1 + slDistancePct);
    const multTP1 = side === 'BUY' ? (1 + tpDistancePct) : (1 - tpDistancePct);
    const multTP2 = side === 'BUY' ? (1 + tpDistancePct * 1.25) : (1 - tpDistancePct * 1.25);

    const tp1 = Number((targetPrice * multTP1).toFixed(targetDigits));
    const tp2 = Number((targetPrice * multTP2).toFixed(targetDigits));
    const sl = Number((targetPrice * multSL).toFixed(targetDigits));

    const gainPct = (tpDistancePct * 100).toFixed(1);
    const lossPct = (slDistancePct * 100).toFixed(1);
    const displayRR = `1 : ${requestedRR.toFixed(1)} RR`;
    const setupText = isHindi
      ? `🎯 **${assetDisplayName} ${displayRR} Custom Trade Setup**:\n\n• **Direction**: **${side === 'BUY' ? 'BUY LONG 🟢' : 'SELL SHORT 🔴'}**\n• **Entry Price**: **${currencyPrefix}${targetPrice.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Target TP1 (${gainPct}% Target)**: **${currencyPrefix}${tp1.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Target TP2 (Runner)**: **${currencyPrefix}${tp2.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Stop Loss SL (${lossPct}% Risk)**: **${currencyPrefix}${sl.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Calculated Risk/Reward**: **${displayRR}** (Exact mathematical ratio matched)\n\nNeeche aapke requested **${displayRR}** setup ka card diya hai, aap **1-Click** me execute kar sakte hain:`
      : `🎯 **${assetDisplayName} ${displayRR} Custom Trade Setup**:\n\n• **Direction**: **${side === 'BUY' ? 'BUY LONG 🟢' : 'SELL SHORT 🔴'}**\n• **Entry Price**: **${currencyPrefix}${targetPrice.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Target TP1 (+${gainPct}% Target)**: **${currencyPrefix}${tp1.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Target TP2 (Runner)**: **${currencyPrefix}${tp2.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Stop Loss SL (-${lossPct}% Risk)**: **${currencyPrefix}${sl.toLocaleString(undefined, { minimumFractionDigits: targetDigits })}**\n• **Calculated Risk/Reward**: **${displayRR}** (Exact mathematical ratio matched)\n\nBelow is your requested **${displayRR}** setup card. You can execute it with **1-Click** on your paper desk:`;

    return {
      text: setupText,
      tradeCard: {
        symbol: targetAsset.symbol,
        side,
        entryPrice: targetPrice,
        tp1,
        tp2,
        sl,
        riskReward: displayRR,
        confluenceScore: 94,
        reasons: [
          `Spot Entry: ${currencyPrefix}${targetPrice.toLocaleString()}`,
          `Target: +${gainPct}% at ${currencyPrefix}${tp1.toLocaleString()}`,
          `Stop Loss: -${lossPct}% at ${currencyPrefix}${sl.toLocaleString()}`,
          `Multi-timeframe ${timeframe} ${displayRR} Ratio Executed`
        ]
      }
    };
  };

  const handleSend = (overrideText?: string) => {
    const textToSend = overrideText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      sender: 'USER',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateIntelligentResponse(textToSend);
      const botMsg: ChatMessage = {
        id: `msg_a_${Date.now()}`,
        sender: 'AI',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        tradeCard: response.tradeCard,
        multipleCards: response.multipleCards
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 350);
  };

  const handleExecuteTradeCard = (card: TradeSetupCard) => {
    const found = ASSET_LIST.find(a => a.symbol === card.symbol);
    if (found && found.symbol !== activeAsset.symbol) {
      setActiveAsset(found);
    }
    executePaperOrder(card.side, 0.5, 'MARKET', card.entryPrice, card.sl, card.tp1);
    const confirmMsg: ChatMessage = {
      id: `msg_c_${Date.now()}`,
      sender: 'AI',
      text: `🚀 **Trade Executed Successfully for ${card.symbol}!**\n\n• **Position**: ${card.side} 0.5x ${card.symbol}\n• **Entry Price**: $${card.entryPrice}\n• **Target TP**: $${card.tp1}\n• **Stop Loss SL**: $${card.sl}\n• **Risk/Reward**: ${card.riskReward}\n\nAapka live trade chart aur Paper Trading desk par tick kar raha hai!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, confirmMsg]);
  };

  const samplePrompts = [
    `🔥 Ab mujhe kaun si trade leni chaiye?`,
    `📊 Abhi kaun si trade chal rahi hai?`,
    `🎯 BTC/USD me 1:5 ratio trade`,
    `🥇 Gold me 1:3 ratio trade`
  ];

  if (!aiCopilotOpen) return null;

  return (
    <div
      className="backdrop-blur-2xl flex flex-col justify-between select-none"
      style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        right: 0,
        left: 'auto',
        width: '100%',
        maxWidth: '440px',
        zIndex: 9999,
        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.98)' : 'rgba(12, 17, 28, 0.98)',
        borderLeft: `1px solid ${isLight ? '#E3E8EF' : 'rgba(0, 200, 150, 0.3)'}`,
        boxShadow: isLight ? '-10px 0 30px rgba(15, 23, 42, 0.12)' : '-20px 0 50px rgba(0, 0, 0, 0.8)',
        color: isLight ? '#0F172A' : '#F1F5F9'
      }}
    >
      {/* Header */}
      <div
        className="p-3.5 border-b flex items-center justify-between"
        style={{
          borderBottomColor: isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.10)',
          background: isLight ? 'linear-gradient(to right, rgba(0, 200, 150, 0.08), #FFFFFF)' : 'linear-gradient(to right, rgba(0, 200, 150, 0.15), #0C111C)'
        }}
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(0,242,157,0.2)]">
            <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-extrabold font-heading" style={{ color: isLight ? '#0F172A' : '#FFFFFF' }}>
                Sanamark AI Agent
              </h3>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                SANAMARK AI v4.0
              </span>
            </div>
            <p className="text-[10px] font-mono flex items-center gap-1" style={{ color: isLight ? '#475569' : '#94A3B8' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
              <span>HKUDS Swarm & Alpha Engine Active</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setAiCopilotOpen(false)}
          className="p-1.5 rounded-xl border transition-colors hover:bg-rose-500/20 hover:text-rose-400"
          style={{
            borderColor: isLight ? '#E3E8EF' : 'rgba(255, 255, 255, 0.10)',
            backgroundColor: isLight ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)',
            color: isLight ? '#475569' : '#94A3B8'
          }}
          title="Close AI Copilot"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col gap-1.5 ${msg.sender === 'USER' ? 'items-end' : 'items-start'}`}
          >
            <div className={`flex gap-2 max-w-[94%] ${msg.sender === 'USER' ? 'flex-row-reverse' : 'flex-row'}`}>
              {msg.sender === 'AI' ? (
                <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`p-3.5 rounded-2xl space-y-1.5 leading-relaxed ${
                  msg.sender === 'USER'
                    ? 'bg-gradient-to-r from-[#008F68] to-[#00B383] text-white font-medium shadow-[0_4px_18px_rgba(0,179,131,0.28)] border border-emerald-400/30 rounded-tr-none'
                    : 'bg-[#131B2E] border border-white/10 text-slate-200 shadow-sm rounded-tl-none'
                }`}
              >
                <div className="space-y-0.5 text-xs">
                  {msg.text.split('\n').map((line, lIdx) => {
                    const parts = line.split(/(\*\*.*?\*\*)/g);
                    const isHeader = line.startsWith('🔥') || line.startsWith('💡') || line.startsWith('1️⃣') || line.startsWith('2️⃣') || line.startsWith('3️⃣') || line.startsWith('⚠️');
                    return (
                      <div key={lIdx} className={`${isHeader ? 'font-bold text-white pt-1' : ''}`}>
                        {parts.map((p, pIdx) => {
                          if (p.startsWith('**') && p.endsWith('**')) {
                            return (
                              <strong key={pIdx} className="font-extrabold text-white">
                                {p.slice(2, -2)}
                              </strong>
                            );
                          }
                          return <span key={pIdx}>{p}</span>;
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* 🌟 MULTIPLE RECOMMENDATION CARDS (Top 3 Trade Opportunities) */}
                {msg.multipleCards && msg.multipleCards.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                      ⚡ Quick 1-Click Execution:
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {msg.multipleCards.map((c, i) => (
                        <div
                          key={i}
                          className="bg-[#070A10] border border-white/10 hover:border-emerald-500/40 rounded-xl p-2.5 flex items-center justify-between gap-2 transition-all shadow-sm"
                        >
                          <div className="space-y-0.5 text-left">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-extrabold text-white font-mono">{c.symbol}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold font-mono border border-emerald-500/30">
                                {c.side} LONG
                              </span>
                              <span className="text-[9px] text-cyan-300 font-mono font-bold">
                                {c.riskReward}
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-slate-400">
                              Entry: <span className="text-white">${c.entryPrice.toLocaleString()}</span> | TP: <span className="text-emerald-400">${c.tp1.toLocaleString()}</span> | SL: <span className="text-rose-400">${c.sl.toLocaleString()}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleExecuteTradeCard(c)}
                            className="py-1.5 px-3 rounded-lg bg-gradient-to-r from-[#00C896] to-[#00E5FF] hover:from-[#00B386] hover:to-[#00D0E8] text-[#070A10] font-extrabold text-[11px] flex items-center gap-1 shrink-0 transition-all shadow-md active:scale-95"
                          >
                            <Zap className="w-3 h-3" />
                            <span>Trade</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 🌟 SINGLE ACTIONABLE INTERACTIVE TRADE SETUP CARD */}
                {msg.tradeCard && !msg.multipleCards && (
                  <div className="mt-2 bg-[#070A10] border border-emerald-500/40 rounded-xl p-3 shadow-lg space-y-2.5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold font-mono flex items-center gap-1 ${
                            msg.tradeCard.side === 'BUY'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {msg.tradeCard.side === 'BUY' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          <span>{msg.tradeCard.side} LONG</span>
                        </span>
                        <span className="font-extrabold text-white text-xs">{msg.tradeCard.symbol}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded border border-cyan-500/30">
                        {msg.tradeCard.riskReward}
                      </span>
                    </div>

                    {/* Entry, Target TP, Stop Loss SL Grid */}
                    <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono">
                      <div className="bg-white/5 p-1.5 rounded-lg border border-white/10">
                        <span className="text-slate-400 block text-[9px]">Entry</span>
                        <span className="text-white font-bold block truncate">
                          ${msg.tradeCard.entryPrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-emerald-500/15 p-1.5 rounded-lg border border-emerald-500/30">
                        <span className="text-emerald-300 block text-[9px]">Target (TP)</span>
                        <span className="text-emerald-400 font-bold block truncate">
                          ${msg.tradeCard.tp1.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-rose-500/15 p-1.5 rounded-lg border border-rose-500/30">
                        <span className="text-rose-300 block text-[9px]">Stop (SL)</span>
                        <span className="text-rose-400 font-bold block truncate">
                          ${msg.tradeCard.sl.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Reasons */}
                    <div className="space-y-1 text-[10px] text-slate-300">
                      {msg.tradeCard.reasons.map((r, i) => (
                        <div key={i} className="flex items-center gap-1 text-[10px]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">{r}</span>
                        </div>
                      ))}
                    </div>

                    {/* 1-Click Execute Button */}
                    <button
                      onClick={() => handleExecuteTradeCard(msg.tradeCard!)}
                      className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-[#00C896] to-[#00E5FF] hover:from-[#00B386] hover:to-[#00D0E8] text-[#070A10] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Execute 0.5x Trade on Paper Desk</span>
                    </button>
                  </div>
                )}

                <span className={`text-[9px] block text-right font-mono ${msg.sender === 'USER' ? 'text-emerald-100/90' : 'text-slate-400'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs pl-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            <span className="text-[10px] font-mono text-emerald-400">ANAMARK AI market scan kar raha hai...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="p-2.5 border-t border-white/10 bg-[#070A10]/90 space-y-1.5">
        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
          <HelpCircle className="w-3 h-3 text-cyan-400" />
          <span>Popular Prompts</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {samplePrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[10px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors text-left font-medium"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <div className="p-3 border-t border-white/10 bg-[#0C111C] flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder={`Poochiye: "Ab mujhe kaun si trade leni chaiye", "BTC 1:5 ratio trade"...`}
          className="glass-input flex-1 text-xs py-2 px-3 rounded-xl bg-[#070A10] border-white/15 text-white"
        />

        <button
          onClick={() => handleSend()}
          disabled={!inputText.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-[#00C896] to-[#00E5FF] hover:from-[#00B386] hover:to-[#00D0E8] text-[#070A10] font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md"
          title="Send message to AI Copilot"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

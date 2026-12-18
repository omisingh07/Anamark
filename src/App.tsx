import React from 'react';
import { TradingProvider, useTrading } from './context/TradingContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TradingChart } from './components/chart/TradingChart';
import { OrderEntryPanel } from './components/trading/OrderEntryPanel';
import { PlainEnglishBuilder } from './components/strategy/PlainEnglishBuilder';
import { YouTubeStrategyImporter } from './components/strategy/YouTubeStrategyImporter';
import { BacktestView } from './components/backtest/BacktestView';
import { PaperTradingDesk } from './components/paper/PaperTradingDesk';
import { TradeJournal } from './components/journal/TradeJournal';
import { SessionClock } from './components/sessions/SessionClock';
import { PortfolioDashboard } from './components/portfolio/PortfolioDashboard';
import { BrokerGateway } from './components/broker/BrokerGateway';
import { AiAssistantDrawer } from './components/ai/AiAssistantDrawer';
import { AiDecisionModal } from './components/ai/AiDecisionModal';
import { MarketIntelligence } from './components/news/MarketIntelligence';
import { HomePage } from './components/home/HomePage';
import { LoginPage } from './components/auth/LoginPage';
import { AlphaFactorZoo } from './components/vibe/AlphaFactorZoo';
import { AgentSwarmView } from './components/vibe/AgentSwarmView';
import { ShadowAccountView } from './components/vibe/ShadowAccountView';

const MainLayout: React.FC = () => {
  const { activeTab, setActiveTab, orderPanelOpen, theme } = useTrading();

  React.useEffect(() => {
    if ((activeTab as string) === 'PRESENTATION') {
      setActiveTab('HOME');
    }
  }, [activeTab, setActiveTab]);

  if (activeTab === 'LOGIN') {
    return <LoginPage />;
  }

  return (
    <div
      className="anamark-root flex flex-col h-screen w-screen overflow-hidden font-sans"
      data-theme={theme}
      style={{
        width: '100vw',
        height: '100vh',
        minHeight: '100vh',
        maxHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace Body */}
      <div
        className="flex-1 flex min-h-0 min-w-0 overflow-hidden relative"
        style={{
          flex: 1,
          display: 'flex',
          minHeight: 0,
          minWidth: 0,
          height: 'calc(100vh - 50px)',
          overflow: 'hidden',
          position: 'relative',
          background: 'var(--bg-primary)'
        }}
      >
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Center Dynamic Content Area */}
        <main
          className="flex-1 flex min-h-0 min-w-0 overflow-hidden relative anamark-main-bg"
          style={{
            flex: 1,
            display: 'flex',
            minHeight: 0,
            minWidth: 0,
            height: '100%',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          {activeTab === 'HOME' && <HomePage />}

          {activeTab === 'CHART' && (
            <div style={{ width: '100%', height: '100%', display: 'flex', minHeight: 0, minWidth: 0, overflow: 'hidden', position: 'relative', flex: 1 }}>
              {/* Full-width TradingView Pro Chart */}
              <div style={{ flex: 1, width: '100%', height: '100%', position: 'relative', minHeight: 0, minWidth: 0, overflow: 'hidden', display: 'flex' }}>
                <TradingChart />
              </div>

              {/* Collapsible Slide-Out Order Execution Drawer */}
              <div
                className={`transition-all duration-300 ease-in-out h-full overflow-hidden shrink-0 z-30 ${
                  orderPanelOpen ? 'w-84' : 'w-0'
                }`}
                style={{ borderLeft: orderPanelOpen ? '1px solid var(--border)' : 'none', height: '100%' }}
              >
                {orderPanelOpen && <OrderEntryPanel />}
              </div>
            </div>
          )}

          {activeTab === 'AI_STRATEGY' && <PlainEnglishBuilder />}

          {activeTab === 'YOUTUBE_IMPORT' && <YouTubeStrategyImporter />}

          {activeTab === 'BACKTEST' && <BacktestView />}

          {activeTab === 'PAPER_TRADING' && <PaperTradingDesk />}

          {activeTab === 'TRADE_JOURNAL' && <TradeJournal />}

          {activeTab === 'MARKET_SESSIONS' && <SessionClock />}

          {activeTab === 'PORTFOLIO' && <PortfolioDashboard />}

          {activeTab === 'BROKER_GATEWAY' && <BrokerGateway />}

          {activeTab === 'MARKET_INTEL' && <MarketIntelligence />}

          {activeTab === 'ALPHA_ZOO' && <AlphaFactorZoo />}

          {activeTab === 'AGENT_SWARM' && <AgentSwarmView />}

          {activeTab === 'SHADOW_ACCOUNT' && <ShadowAccountView />}
        </main>

        {/* Interactive AI Assistant Drawer */}
        <AiAssistantDrawer />

        {/* AI Decision Explanation Debrief Modal */}
        <AiDecisionModal />
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <TradingProvider>
      <MainLayout />
    </TradingProvider>
  );
};

export default App;

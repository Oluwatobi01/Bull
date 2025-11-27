import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import SentimentAnalyzer from './components/SentimentAnalyzer';
import ChatBot from './components/ChatBot';
import { TrendingUp } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analysis':
        return <SentimentAnalyzer />;
      case 'advisor':
        return <ChatBot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-slate-50 font-sans selection:bg-bull/30 selection:text-bull">
      {/* Mobile Header */}
      <header className="md:hidden h-16 bg-dark-800 border-b border-dark-700 flex items-center px-4 sticky top-0 z-40">
        <TrendingUp className="text-bull mr-2" size={24} />
        <h1 className="text-lg font-bold text-white">BullCrypto AI</h1>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {renderContent()}
      </main>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;

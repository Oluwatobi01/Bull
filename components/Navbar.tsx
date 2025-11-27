import React from 'react';
import { TrendingUp, LayoutDashboard, BrainCircuit, Bot } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: <LayoutDashboard className="w-6 h-6 md:w-5 md:h-5" /> 
    },
    { 
      id: 'analysis', 
      label: 'Sentiment AI', 
      icon: <BrainCircuit className="w-6 h-6 md:w-5 md:h-5" /> 
    },
    { 
      id: 'advisor', 
      label: 'Crypto Advisor', 
      icon: <Bot className="w-6 h-6 md:w-5 md:h-5" /> 
    },
  ];

  return (
    <nav className="fixed bottom-0 md:top-0 md:bottom-auto w-full bg-dark-800 border-t md:border-b md:border-t-0 border-dark-700 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="p-1.5 bg-bull/10 rounded-lg border border-bull/20">
              <TrendingUp className="text-bull" size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-bull to-blue-500">
              BullCrypto AI
            </span>
          </div>

          {/* Navigation Items */}
          <div className="flex w-full md:w-auto justify-around md:justify-end md:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  activeTab === item.id
                    ? 'text-bull bg-bull/10 md:bg-dark-700 font-semibold shadow-sm'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-dark-700/50'
                }`}
              >
                {item.icon}
                <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
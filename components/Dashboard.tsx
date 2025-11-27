import React from 'react';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { MOCK_COINS, MOCK_CHART_DATA } from '../constants';
import MarketChart from './MarketChart';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-gradient-to-r from-dark-800 to-dark-700 p-6 rounded-2xl shadow-xl border border-dark-700">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">$64,230.50</h2>
                <div className="flex items-center space-x-2 text-bull">
                  <ArrowUpRight size={20} />
                  <span className="font-semibold">+2.5% (24h)</span>
                </div>
              </div>
              <div className="px-3 py-1 bg-bull/10 text-bull rounded-full text-sm font-medium border border-bull/20">
                Market Sentiment: Greed
              </div>
            </div>
            <MarketChart data={MOCK_CHART_DATA} color="#10B981" />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Market Cap', value: '$2.4T', change: '+1.2%' },
              { label: '24h Volume', value: '$84B', change: '-5.4%' },
              { label: 'BTC Dominance', value: '52.1%', change: '+0.1%' },
              { label: 'ETH Gas', value: '15 Gwei', change: '-2.0%' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-dark-800 p-4 rounded-xl border border-dark-700 hover:border-gray-600 transition-colors">
                <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className={`text-xs flex items-center mt-1 ${stat.change.startsWith('+') ? 'text-bull' : 'text-bear'}`}>
                  {stat.change}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Coins List */}
        <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-dark-700 flex justify-between items-center bg-dark-800/50 backdrop-blur-sm sticky top-0 z-10">
            <h3 className="font-bold text-lg flex items-center">
              <Activity className="mr-2 text-blue-500" size={18} />
              Top Assets
            </h3>
            <button className="text-xs text-blue-400 hover:text-blue-300">View All</button>
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-2">
            {MOCK_COINS.map((coin) => (
              <div key={coin.id} className="group flex items-center justify-between p-3 rounded-xl hover:bg-dark-700 transition-all cursor-pointer border border-transparent hover:border-dark-600">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-xs font-bold text-gray-300 border border-dark-600">
                    {coin.symbol}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-200">{coin.name}</h4>
                    <span className="text-xs text-gray-500">{coin.symbol}/USD</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-200">${coin.price.toLocaleString()}</div>
                  <div className={`text-xs font-semibold flex items-center justify-end ${coin.change24h >= 0 ? 'text-bull' : 'text-bear'}`}>
                    {coin.change24h >= 0 ? <ArrowUpRight size={12} className="mr-0.5" /> : <ArrowDownRight size={12} className="mr-0.5" />}
                    {Math.abs(coin.change24h)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState } from 'react';
import { Search, BrainCircuit, AlertCircle, RefreshCw } from 'lucide-react';
import { analyzeMarketSentiment } from '../services/geminiService';
import { SentimentAnalysisResult, SentimentType } from '../types';

const SentimentAnalyzer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<SentimentAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setResult(null);
    
    try {
      const data = await analyzeMarketSentiment(inputText);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (type: SentimentType) => {
    switch (type) {
      case SentimentType.BULLISH: return 'text-bull border-bull bg-bull/10';
      case SentimentType.BEARISH: return 'text-bear border-bear bg-bear/10';
      default: return 'text-gray-400 border-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-bull to-blue-500">
          AI Sentiment Decoder
        </h2>
        <p className="text-gray-400">
          Paste a news headline, tweet, or coin name to reveal the hidden market sentiment.
        </p>
      </div>

      <div className="bg-dark-800 p-6 rounded-2xl shadow-xl border border-dark-700">
        <div className="relative">
          <textarea
            className="w-full h-32 bg-dark-900 border border-dark-700 rounded-xl p-4 text-gray-200 focus:outline-none focus:border-bull focus:ring-1 focus:ring-bull resize-none transition-all placeholder-gray-600"
            placeholder="e.g. Bitcoin just broke the $65k resistance level after ETF approval rumors..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <div className="absolute bottom-4 right-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !inputText.trim()}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-semibold transition-all ${
                loading || !inputText.trim()
                  ? 'bg-dark-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-bull to-emerald-600 text-white hover:opacity-90 shadow-lg shadow-bull/20'
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={18} />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <BrainCircuit size={18} />
                  <span>Analyze</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="animate-fade-in bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-dark-700 flex items-center justify-between bg-dark-900/50">
            <h3 className="text-xl font-bold text-gray-200 flex items-center">
              <Search className="mr-2 text-blue-400" size={20} />
              Analysis Result
            </h3>
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${getSentimentColor(result.sentiment)}`}>
              {result.sentiment.toUpperCase()}
            </span>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="col-span-1 flex flex-col items-center justify-center space-y-4 p-4 bg-dark-900 rounded-xl border border-dark-700">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="#1e293b"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke={result.sentiment === SentimentType.BULLISH ? '#10B981' : result.sentiment === SentimentType.BEARISH ? '#EF4444' : '#94a3b8'}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * result.confidence) / 100}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">{result.confidence}%</span>
                  <span className="text-xs text-gray-500 uppercase">Confidence</span>
                </div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-4">
              <div>
                <h4 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-2">Reasoning</h4>
                <p className="text-gray-200 leading-relaxed text-lg">
                  {result.reasoning}
                </p>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20 mt-4">
                <AlertCircle className="text-blue-400 flex-shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-blue-300">
                  This analysis is generated by AI and is based on the text provided. It does not constitute financial advice. Always do your own research.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SentimentAnalyzer;

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { getCryptoAdvisorResponse } from '../services/geminiService';

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'Hello! I am BullCrypto Advisor. Ask me anything about market trends, coin details, or blockchain technology.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Prepare history for Gemini
    const history = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model' as 'user' | 'model',
      parts: [{ text: msg.text }]
    }));

    // Add current user message to history effectively for the context
    // Note: In a real app we might manage history differently, but passing prior context is key.
    
    try {
      const responseText = await getCryptoAdvisorResponse(userMessage.text, history);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([{
      id: Date.now().toString(),
      role: 'model',
      text: 'Chat cleared. How can I help you analyze the market today?',
      timestamp: new Date()
    }]);
  };

  return (
    <div className="h-[calc(100vh-12rem)] md:h-[calc(100vh-10rem)] flex flex-col bg-dark-800 rounded-2xl border border-dark-700 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-dark-900 border-b border-dark-700 flex justify-between items-center shadow-md z-10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-bull/20 rounded-lg">
            <Bot className="text-bull" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-100">Crypto Advisor</h3>
            <p className="text-xs text-bull flex items-center">
              <span className="w-2 h-2 rounded-full bg-bull mr-1 animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-gray-500 hover:text-red-400 hover:bg-dark-700 rounded-lg transition-colors"
          title="Clear Chat"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'} space-x-3`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
                msg.role === 'user' ? 'bg-blue-600' : 'bg-bull'
              }`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
              </div>
              
              <div className={`p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-dark-700 text-gray-200 rounded-tl-none border border-dark-600'
              }`}>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-2 opacity-60 text-right`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="flex flex-row space-x-3 max-w-[80%]">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-bull flex items-center justify-center mt-1">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-dark-700 p-4 rounded-2xl rounded-tl-none border border-dark-600 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-dark-900 border-t border-dark-700">
        <div className="relative flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about crypto trends..."
            className="w-full bg-dark-800 text-gray-200 placeholder-gray-500 rounded-xl pl-4 pr-12 py-3 border border-dark-700 focus:outline-none focus:border-bull focus:ring-1 focus:ring-bull resize-none h-[52px] max-h-32 overflow-hidden scrollbar-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className={`absolute right-2 p-2 rounded-lg transition-all ${
              !input.trim() || loading 
                ? 'text-gray-600' 
                : 'text-bull hover:bg-bull/10'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;

import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User as UserIcon, 
  ShoppingBag, 
  Eye, 
  Star,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { Product } from '../../types';
import { api } from '../../services/api';

interface AIShoppingAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  recommendedProducts?: Product[];
  reasoning?: string;
  timestamp: string;
}

export const AIShoppingAssistant: React.FC<AIShoppingAssistantProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onQuickView
}) => {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Hello! I am NexusAI, your personal shopping assistant powered by Gemini 3.6 Flash. What are you looking for today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const quickPrompts = [
    'I need a gaming laptop under $1800 with OLED',
    'Show me active noise cancelling wireless headphones',
    'Find me waterproof hiking boots with Vibram soles',
    'Ergonomic office chair for long coding sessions'
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setLoading(true);

    try {
      const response = await api.askShoppingAssistant(textToSend);
      const assistantMsg: Message = {
        sender: 'assistant',
        text: response.reply,
        recommendedProducts: response.recommendedProducts,
        reasoning: response.reasoning,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (e) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'assistant',
          text: 'I encountered a temporary connection issue. Please check your query or try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl relative border-l border-slate-200">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white flex items-center gap-1.5">
                NexusAI Shopping Assistant
                <span className="bg-amber-400 text-slate-900 text-[9px] font-black px-1.5 py-0.5 rounded">
                  Gemini 3.6
                </span>
              </h3>
              <p className="text-[11px] text-slate-300">Natural language search & instant smart picks</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-400 font-medium">
                {msg.sender === 'user' ? (
                  <span>You • {msg.timestamp}</span>
                ) : (
                  <span className="flex items-center space-x-1 text-indigo-600 font-bold">
                    <Bot className="w-3 h-3" />
                    <span>NexusAI • {msg.timestamp}</span>
                  </span>
                )}
              </div>

              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${msg.sender === 'user' ? 'bg-indigo-600 text-white font-medium rounded-tr-none shadow-sm' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs'}`}
              >
                <p>{msg.text}</p>

                {msg.reasoning && (
                  <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-indigo-900 bg-indigo-50/50 p-2 rounded-lg">
                    <strong className="block text-indigo-700 font-bold mb-0.5">💡 AI Search Reasoning:</strong>
                    {msg.reasoning}
                  </div>
                )}
              </div>

              {/* Recommended Product Cards */}
              {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                <div className="mt-3 w-full space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Recommended Catalog Products ({msg.recommendedProducts.length})
                  </span>

                  {msg.recommendedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white p-3 rounded-2xl border border-indigo-200 shadow-xs flex items-center space-x-3 hover:border-indigo-400 transition-all"
                    >
                      <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} alt={p.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-xs truncate">{p.title}</h4>
                        <div className="flex items-center space-x-2 text-[11px] mt-0.5">
                          <span className="font-extrabold text-slate-900">${p.price.toFixed(2)}</span>
                          <span className="text-amber-500 font-bold flex items-center">
                            <Star className="w-3 h-3 fill-current mr-0.5" /> {p.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => onQuickView(p)}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onAddToCart(p)}
                          className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-indigo-600 text-xs font-semibold bg-white p-3 rounded-2xl border border-indigo-100 max-w-[200px]">
              <span className="w-3.5 h-3.5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
              <span>Gemini searching...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Shortcut Bar */}
        <div className="p-3 bg-white border-t border-slate-200 overflow-x-auto no-scrollbar flex gap-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-[11px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap border border-slate-200 shrink-0 cursor-pointer transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Footer */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask anything (e.g. 'gifts for developer', 'waterproof boots')..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl cursor-pointer disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { Sparkles, X, Send, Loader2 } from 'lucide-react';
import { getDesignAdvice } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    const advice = await getDesignAdvice(prompt);
    setResponse(advice);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-rose-gold text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <Sparkles className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-medium whitespace-nowrap">Design Help</span>
      </button>

      {/* Assistant Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm slide-in-bottom">
          <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
            <div className="bg-rose-gold p-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg leading-tight">Pixi Assistant</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-80">AI Powered Stylist</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)}><X className="w-6 h-6" /></button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {!response && !isLoading ? (
                <div className="text-center space-y-4">
                  <p className="text-slate-500 italic">"Tell me what you're wearing, your mood, or the occasion, and I'll suggest a custom nail design for you!"</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button onClick={() => setPrompt("I'm going to a wedding with a navy blue dress.")} className="text-xs border border-pixi-pink-200 px-3 py-1 rounded-full hover:bg-pixi-pink-50 transition-colors">Wedding guest vibe</button>
                    <button onClick={() => setPrompt("Something cute for a first date!")} className="text-xs border border-pixi-pink-200 px-3 py-1 rounded-full hover:bg-pixi-pink-50 transition-colors">First date</button>
                    <button onClick={() => setPrompt("Boss girl vibes for an office presentation.")} className="text-xs border border-pixi-pink-200 px-3 py-1 rounded-full hover:bg-pixi-pink-50 transition-colors">Office/Professional</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {response && (
                    <div className="bg-pixi-pink-50 p-6 rounded-2xl text-sm leading-relaxed whitespace-pre-line border border-pixi-pink-100">
                      {response}
                    </div>
                  )}
                  {isLoading && (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                      <Loader2 className="w-8 h-8 text-rose-gold animate-spin" />
                      <p className="text-sm text-slate-400 font-medium">Brewing creative ideas...</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-6 border-t border-pixi-pink-50 bg-pixi-pink-50/30">
              <div className="flex gap-3">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ask for advice..."
                  className="flex-grow bg-white border border-pixi-pink-200 rounded-full px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-gold transition-all"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-rose-gold text-white p-3 rounded-full hover:bg-rose-gold/90 transition-colors disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Assistant;

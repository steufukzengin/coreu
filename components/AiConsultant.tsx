
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

const AiConsultant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hallo! Ik ben de CoreU AI Consultant. Hoe kan ik u helpen met vragen over smart cities, maritiem, luchtvaart of fabrieksautomatisering?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMessage);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <section id="ai-consultant" className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block p-2 px-4 bg-cyan-600/10 rounded-full text-cyan-400 text-sm font-bold mb-4 animate-bounce">
            AI-Gestuurd Advies
          </div>
          <h2 className="text-4xl font-bold mb-4">CoreU <span className="text-cyan-400">AI Consultant</span></h2>
          <p className="text-slate-400">Krijg technisch advies voor uw project of stel vragen over onze expertisegebieden.</p>
        </div>

        <div className="bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
          {/* Chat Header */}
          <div className="bg-slate-700/50 p-6 border-b border-slate-600 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center text-white">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div>
                <p className="font-bold">CoreU GPT-Vision</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs text-slate-400">Online | Innovatie Modus</span>
                </div>
              </div>
            </div>
            <i className="fa-solid fa-ellipsis-vertical text-slate-400 cursor-pointer"></i>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="h-[500px] overflow-y-auto p-8 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl shadow-lg ${
                  msg.role === 'user' 
                  ? 'bg-cyan-600 text-white rounded-tr-none' 
                  : 'bg-slate-700 text-slate-200 rounded-tl-none border border-slate-600'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 p-4 rounded-2xl rounded-tl-none border border-slate-600 flex gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-150"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-300"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-slate-900 border-t border-slate-700">
            <div className="flex gap-4">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Bijv: Kan je een technologie aanbevelen voor een slim havenproject?"
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white w-14 h-14 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-cyan-500/20"
              >
                <i className="fa-solid fa-paper-plane text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiConsultant;

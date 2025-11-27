import React, { useState, useRef, useEffect } from 'react';
import { consultOracle } from '../services/geminiService';
import { Send, Cpu, Bot, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

interface Message {
  role: 'user' | 'oracle';
  content: string;
}

export const Oracle: React.FC = () => {
  const { language } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message when language changes
  useEffect(() => {
    setMessages([{ role: 'oracle', content: t('oracle.intro', language) }]);
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    const response = await consultOracle(userMsg, language);
    
    setMessages(prev => [...prev, { role: 'oracle', content: response }]);
    setLoading(false);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-lg overflow-hidden backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-950 p-4 border-b border-gray-200 dark:border-slate-800 flex items-center gap-2">
        <Cpu className="text-neon-purple animate-pulse-fast" />
        <h2 className="font-mono font-bold text-gray-900 dark:text-white">{t('oracle.title', language)}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${
              msg.role === 'oracle' 
                ? 'bg-purple-100 dark:bg-purple-900/50 text-neon-purple' 
                : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-slate-300'
            }`}>
              {msg.role === 'oracle' ? <Bot size={18} /> : <User size={18} />}
            </div>
            <div className={`max-w-[80%] p-3 rounded text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
              msg.role === 'user' 
                ? 'bg-gray-800 dark:bg-slate-800 text-white' 
                : 'bg-white dark:bg-black/40 border border-purple-200 dark:border-purple-900/30 text-gray-800 dark:text-purple-100 font-mono'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded bg-purple-100 dark:bg-purple-900/50 text-neon-purple flex items-center justify-center flex-shrink-0">
               <Bot size={18} />
             </div>
             <div className="flex items-center gap-1 text-neon-purple font-mono text-xs mt-2">
               {t('oracle.loading', language)}
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('oracle.placeholder', language)}
            className="flex-1 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white rounded px-4 py-2 focus:outline-none focus:border-neon-purple font-mono text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-purple-100 dark:bg-neon-purple/20 text-neon-purple border border-purple-200 dark:border-neon-purple/50 px-4 py-2 rounded hover:bg-neon-purple hover:text-white transition-all disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

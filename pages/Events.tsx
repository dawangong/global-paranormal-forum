import React, { useState, useEffect } from 'react';
import { ParanormalEvent } from '../types';
import { generateParanormalEvent } from '../services/geminiService';
import { Calendar, MapPin, Activity, AlertTriangle, RefreshCw, ChevronDown, ChevronUp, ThumbsUp, MessageCircle, Send } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

// Helper for LocalStorage
const STORAGE_KEY_PREFIX = 'gpf_local_events_data_v3_';

interface LocalEventData extends ParanormalEvent {
  likes: number;
  comments: { id: string; text: string; date: string }[];
}

export const Events: React.FC = () => {
  const [events, setEvents] = useState<LocalEventData[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState<string>('');
  const { language } = useApp();

  // Initialize data from local storage or generate default
  // Reloads when language changes to ensure content matches locale
  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      const storageKey = `${STORAGE_KEY_PREFIX}${language}`;
      const saved = localStorage.getItem(storageKey);
      
      if (saved) {
        setEvents(JSON.parse(saved));
      } else {
        await loadMoreEvents(5, true); 
      }
      setLoading(false);
    };
    initData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]); 

  // Save to local storage whenever events change
  useEffect(() => {
    if (events.length > 0) {
      const storageKey = `${STORAGE_KEY_PREFIX}${language}`;
      localStorage.setItem(storageKey, JSON.stringify(events));
    }
  }, [events, language]);

  const loadMoreEvents = async (count: number = 3, reset: boolean = false) => {
    setLoading(true);
    const promises = Array(count).fill(0).map(() => generateParanormalEvent(language));
    const newRawEvents = await Promise.all(promises);
    
    // Add local interaction fields
    const newEvents: LocalEventData[] = newRawEvents.map(e => ({
      ...e,
      likes: Math.floor(Math.random() * 20),
      comments: []
    }));

    setEvents(prev => reset ? newEvents : [...newEvents, ...prev]); 
    setLoading(false);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setEvents(prev => prev.map(ev => 
      ev.id === id ? { ...ev, likes: ev.likes + 1 } : ev
    ));
  };

  const handleAddComment = (id: string) => {
    if (!commentInput.trim()) return;
    const newComment = {
      id: Math.random().toString(36).substr(2, 9),
      text: commentInput,
      date: new Date().toLocaleString()
    };
    
    setEvents(prev => prev.map(ev => 
      ev.id === id ? { ...ev, comments: [newComment, ...ev.comments] } : ev
    ));
    setCommentInput('');
  };

  const getStatusColor = (status: string) => {
    if (status === 'ONGOING') return 'text-red-500 border-red-500 bg-red-500/10';
    if (status === 'CONTAINED') return 'text-green-500 border-green-500 bg-green-500/10';
    return 'text-gray-500 border-gray-500 bg-gray-500/10';
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 dark:border-slate-800 pb-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight font-mono mb-2">
          {t('events.title', language)}
        </h2>
        <p className="text-neon-red dark:text-neon-red/80 font-mono text-xs md:text-sm">
          {t('events.subtitle', language)}
        </p>
      </div>

      <div className="flex justify-end">
        <button 
            onClick={() => loadMoreEvents(3)}
            disabled={loading}
            className="flex items-center gap-2 bg-gray-900 dark:bg-slate-800 hover:bg-gray-800 dark:hover:bg-slate-700 text-white px-4 py-2 rounded text-sm transition-colors border border-gray-700 dark:border-slate-600 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            {t('events.load_new', language)}
        </button>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm transition-all hover:border-gray-400 dark:hover:border-slate-600">
            {/* Header / Summary */}
            <div 
              className="p-5 cursor-pointer flex flex-col md:flex-row gap-4 md:items-center justify-between group"
              onClick={() => toggleExpand(event.id)}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getStatusColor(event.status)}`}>
                     {event.status === 'ONGOING' ? t('events.status.ongoing', language) : (event.status === 'CONTAINED' ? t('events.status.contained', language) : t('events.status.unknown', language))}
                   </span>
                   <span className="flex items-center text-xs text-orange-500 font-mono font-bold">
                     <Activity size={12} className="mr-1" /> {t('entity.danger', language)}: {event.dangerLevel}%
                   </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-neon-purple transition-colors">{event.title}</h3>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 dark:text-slate-400 font-mono">
                  <span className="flex items-center gap-1"><Calendar size={14} /> <span className="opacity-60 mr-1">{t('events.field.time', language)}:</span> {event.date}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> <span className="opacity-60 mr-1">{t('events.field.location', language)}:</span> {event.location}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-gray-400 dark:text-slate-600">
                 {expandedId === event.id ? <ChevronUp /> : <ChevronDown />}
              </div>
            </div>

            {/* Expanded Content */}
            {expandedId === event.id && (
              <div className="px-5 pb-5 pt-0 border-t border-gray-100 dark:border-slate-800/50 bg-gray-50/50 dark:bg-black/20">
                <div className="mt-4 space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 dark:text-slate-500 uppercase tracking-widest mb-1">{t('events.field.process', language)}</h4>
                    <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-mono border-l-2 border-neon-red pl-4">
                      {event.fullProcess}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-slate-600 italic">
                    <AlertTriangle size={12} />
                    {language === 'zh' ? '该记录由外勤特工冒死传回。' : 'Record transmitted by field agent at extreme risk.'}
                  </div>

                  {/* Interaction Section */}
                  <div className="pt-4 mt-4 border-t border-gray-200 dark:border-slate-800">
                    <div className="flex items-center gap-4 mb-4">
                        <button 
                            onClick={(e) => handleLike(e, event.id)}
                            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-neon-purple dark:text-slate-500 dark:hover:text-neon-green transition-colors"
                        >
                            <ThumbsUp size={16} /> {t('events.interact.like', language)} ({event.likes})
                        </button>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded p-4">
                        <h5 className="text-xs font-bold text-gray-900 dark:text-white uppercase mb-3 flex items-center gap-2">
                            <MessageCircle size={14} /> {t('events.interact.comment', language)}
                        </h5>
                        
                        <div className="flex gap-2 mb-4">
                            <input 
                                value={commentInput}
                                onChange={(e) => setCommentInput(e.target.value)}
                                placeholder={t('forum.write_comment', language)}
                                className="flex-1 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded px-3 py-2 outline-none focus:border-neon-purple dark:text-white"
                                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(event.id)}
                            />
                            <button 
                                onClick={() => handleAddComment(event.id)}
                                className="bg-neon-purple text-white px-3 rounded hover:bg-neon-purple/80"
                            >
                                <Send size={16} />
                            </button>
                        </div>

                        <div className="space-y-3 max-h-40 overflow-y-auto custom-scrollbar">
                            {event.comments.length === 0 && (
                                <p className="text-xs text-gray-400 italic">{t('events.interact.no_comments', language)}</p>
                            )}
                            {event.comments.map(comment => (
                                <div key={comment.id} className="text-xs border-b border-gray-100 dark:border-slate-800 pb-2 last:border-0">
                                    <div className="flex justify-between text-gray-500 dark:text-slate-500 mb-1">
                                        <span className="font-bold">Unknown Agent</span>
                                        <span className="font-mono text-[10px]">{comment.date}</span>
                                    </div>
                                    <p className="text-gray-700 dark:text-slate-300">{comment.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && events.length === 0 && (
          <div className="text-center py-20 text-neon-purple font-mono animate-pulse">
            {t('arch.accessing', language)}
          </div>
        )}
      </div>
    </div>
  );
};
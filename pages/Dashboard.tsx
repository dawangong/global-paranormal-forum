import React, { useState, useEffect } from 'react';
import { GlitchText } from '../components/GlitchText';
import { Activity, Radio, Users, Eye, Zap, Skull, Map, ShieldAlert, Calendar, Fingerprint } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';
import { getDashboardAlerts, getDailyOmen } from '../services/geminiService';

// Helper to translate alert tags
const getAlertLabel = (type: string, lang: string) => {
  if (lang !== 'zh') return type;
  switch (type) {
    case 'KETER': return '极危';
    case 'EUCLID': return '欧几里得';
    case 'SAFE': return '安全';
    case 'HAZARD': return '危害';
    case 'UNKNOWN': return '未知';
    case 'WARN': return '警告';
    case 'INFO': return '信息';
    default: return type;
  }
};

export const Dashboard: React.FC = () => {
  const { language } = useApp();
  const [alerts, setAlerts] = useState<any[]>([]);
  const [omen, setOmen] = useState('');
  const [stability] = useState(Math.floor(Math.random() * 40) + 60); // Random stability for UI

  useEffect(() => {
    setAlerts(getDashboardAlerts(language));
    setOmen(getDailyOmen(language));
  }, [language]);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'KETER': return 'border-red-600 text-red-600 dark:text-red-400';
      case 'EUCLID': return 'border-yellow-600 text-yellow-600 dark:text-yellow-400';
      case 'SAFE': return 'border-blue-600 text-blue-600 dark:text-blue-400';
      case 'HAZARD': return 'border-purple-600 text-purple-600 dark:text-purple-400';
      default: return 'border-gray-600 text-gray-600 dark:text-gray-400';
    }
  };

  const getAlertBg = (type: string) => {
     switch (type) {
      case 'KETER': return 'bg-red-50 dark:bg-red-950/30';
      case 'EUCLID': return 'bg-yellow-50 dark:bg-yellow-950/30';
      case 'SAFE': return 'bg-blue-50 dark:bg-blue-950/30';
      case 'HAZARD': return 'bg-purple-50 dark:bg-purple-950/30';
      default: return 'bg-gray-50 dark:bg-gray-900/50';
    }
  };

  const todayDate = new Date().toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div className="text-center py-12 relative">
        <h1 className="text-4xl md:text-7xl font-black mb-4 tracking-tighter text-gray-900 dark:text-white uppercase">
          <GlitchText text={t('dash.title', language)} as="h1" />
        </h1>
        <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto font-mono text-sm md:text-base px-4 leading-relaxed">
          {t('dash.subtitle', language)}
          <br />
          <span className="text-neon-green font-bold mt-3 block tracking-widest border-t border-gray-200 dark:border-slate-800 pt-3 inline-block">
            {t('dash.status', language)}
          </span>
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: t('dash.stat.sanity', language), value: '87%', icon: Activity, color: 'text-green-500' },
          { label: t('dash.stat.rifts', language), value: '12', icon: Radio, color: 'text-red-500' },
          { label: t('dash.stat.investigators', language), value: '4,093', icon: Users, color: 'text-blue-500' },
          { label: t('dash.stat.containment', language), value: '98.2%', icon: Zap, color: 'text-yellow-500' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 p-5 rounded hover:bg-gray-50 dark:hover:bg-slate-800 transition-all shadow-sm flex flex-col items-center justify-center gap-3 group relative overflow-hidden">
            <div className={`absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity ${stat.color}`}>
              <stat.icon size={64} />
            </div>
            <stat.icon className={`h-8 w-8 ${stat.color} group-hover:scale-110 transition-transform relative z-10`} />
            <div className="text-3xl font-bold font-mono text-gray-800 dark:text-gray-100 relative z-10">{stat.value}</div>
            <div className="text-[10px] text-gray-500 dark:text-slate-500 uppercase tracking-[0.2em] text-center relative z-10">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Urgent Alerts */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900/60 border border-red-200 dark:border-red-900/30 rounded-lg shadow-sm flex flex-col h-[500px]">
          <div className="p-5 border-b border-gray-100 dark:border-slate-800 bg-red-50/50 dark:bg-red-950/10 flex justify-between items-center">
            <h2 className="flex items-center gap-2 text-xl font-bold text-red-600 dark:text-red-500 font-mono tracking-tight">
              <Eye className="animate-pulse" /> {t('dash.alerts.title', language)}
            </h2>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {alerts.map((alert, idx) => (
               <div key={idx} className={`p-4 border-l-4 rounded-r shadow-sm transition-all hover:translate-x-1 ${getAlertColor(alert.type)} ${getAlertBg(alert.type)} flex justify-between items-center group`}>
                <span className="flex-1 mr-4 text-sm font-medium">
                  <span className={`font-bold mr-3 text-xs px-1.5 py-0.5 rounded border ${getAlertColor(alert.type)} bg-white/50 dark:bg-black/20`}>{getAlertLabel(alert.type, language)}</span>
                  <span className="text-gray-800 dark:text-gray-200">{alert.text}</span>
                </span>
                <span className="text-xs font-mono opacity-60 group-hover:opacity-100">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Omen */}
        <div className="relative bg-white dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 rounded-lg p-0 shadow-sm flex flex-col h-auto overflow-hidden">
          {/* Decorative Background Icon */}
          <div className="absolute -bottom-10 -right-10 text-gray-100 dark:text-slate-800/50 pointer-events-none rotate-12">
            <Fingerprint size={200} />
          </div>

          <div className="p-6 border-b border-gray-100 dark:border-slate-800 bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-900/10">
             <div className="flex justify-between items-start">
               <h2 className="flex items-center gap-2 text-lg font-bold text-neon-purple font-mono">
                  <Skull size={20} /> {t('dash.omen.title', language)}
               </h2>
               <div className="text-xs font-mono text-gray-500 dark:text-slate-500 text-right">
                  <div className="flex items-center gap-1 justify-end"><Calendar size={12}/> {todayDate}</div>
                  <div className="text-[10px] opacity-60">ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
               </div>
             </div>
          </div>

          <div className="p-6 flex-1 flex flex-col relative z-10">
            <div className="bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-slate-700 rounded-lg p-6 mb-6 flex-grow flex items-center justify-center relative group">
               {/* Corner accents */}
               <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-neon-purple/50"></div>
               <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-neon-purple/50"></div>
               
               <p className="text-gray-800 dark:text-gray-200 italic font-serif text-xl leading-relaxed text-center">
                "{omen}"
               </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-500 dark:text-slate-400 mb-1">
                  <span>{t('dash.omen.stability', language)}</span>
                  <span className={stability > 80 ? 'text-green-500' : 'text-yellow-500'}>{stability}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${stability > 80 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                    style={{ width: `${stability}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-slate-800/50">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-500 font-mono">
                   <Map size={14} className="text-gray-400"/>
                   <div>
                     <span className="block text-[10px] uppercase opacity-60">{t('events.field.location', language)}</span>
                     <span className="font-bold">{t('dash.omen.location', language)}</span>
                   </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-500 font-mono">
                   <ShieldAlert size={14} className="text-neon-red"/>
                   <div>
                     <span className="block text-[10px] uppercase opacity-60">{t('entity.danger', language)}</span>
                     <span className="font-bold text-neon-red">{t('dash.omen.level', language)}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Quote */}
      <div className="text-center pt-12 pb-6 flex flex-col items-center gap-3 border-t border-gray-100 dark:border-slate-800/50 mt-8">
        <p className="text-xs text-gray-500 dark:text-slate-600 font-mono tracking-[0.2em] uppercase">
          {t('dash.quote', language)}
        </p>
        <p className="text-[10px] text-gray-400 dark:text-slate-800 font-mono opacity-50 hover:opacity-100 transition-opacity cursor-help">
          {t('dash.credit', language)}
        </p>
      </div>
    </div>
  );
};
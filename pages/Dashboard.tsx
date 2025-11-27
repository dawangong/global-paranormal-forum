import React, { useState, useEffect } from 'react';
import { GlitchText } from '../components/GlitchText';
import { Activity, Radio, Users, Eye, Zap, Skull, Map, ShieldAlert } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';
import { getDashboardAlerts, getDailyOmen } from '../services/geminiService';

export const Dashboard: React.FC = () => {
  const { language } = useApp();
  const [alerts, setAlerts] = useState<any[]>([]);
  const [omen, setOmen] = useState('');

  useEffect(() => {
    setAlerts(getDashboardAlerts(language));
    setOmen(getDailyOmen(language));
  }, [language]);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'KETER': return 'border-red-600 text-red-600';
      case 'EUCLID': return 'border-yellow-600 text-yellow-600';
      case 'SAFE': return 'border-blue-600 text-blue-600';
      case 'HAZARD': return 'border-purple-600 text-purple-600';
      default: return 'border-gray-600 text-gray-600';
    }
  };

  const getAlertBg = (type: string) => {
     switch (type) {
      case 'KETER': return 'bg-white dark:bg-red-950/20';
      case 'EUCLID': return 'bg-white dark:bg-yellow-950/20';
      case 'SAFE': return 'bg-white dark:bg-blue-950/20';
      case 'HAZARD': return 'bg-white dark:bg-purple-950/20';
      default: return 'bg-white dark:bg-gray-950/20';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center py-10">
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-gray-900 dark:text-white">
          <GlitchText text={t('dash.title', language)} as="h1" />
        </h1>
        <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto font-mono text-sm md:text-base px-4">
          {t('dash.subtitle', language)}
          <br />
          <span className="text-neon-green font-bold mt-2 block">{t('dash.status', language)}</span>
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
          <div key={idx} className="bg-white/50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800 p-4 rounded backdrop-blur flex flex-col items-center justify-center gap-2 group hover:border-neon-purple/50 dark:hover:border-slate-600 transition-all shadow-sm">
            <stat.icon className={`h-6 w-6 ${stat.color} group-hover:scale-110 transition-transform`} />
            <div className="text-2xl font-bold font-mono text-gray-800 dark:text-gray-100">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-widest text-center">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Urgent Alerts - Takes up 2 columns on desktop */}
        <div className="md:col-span-2 bg-red-50/50 dark:bg-black/40 border border-red-200 dark:border-red-900/30 rounded-lg p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-bold text-red-600 dark:text-red-500 mb-4 font-mono">
            <Eye className="animate-pulse" /> {t('dash.alerts.title', language)}
          </h2>
          <div className="space-y-3 font-mono text-sm max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {alerts.map((alert, idx) => (
               <div key={idx} className={`p-3 border-l-4 flex justify-between items-center shadow-sm transition-all hover:translate-x-1 ${getAlertColor(alert.type)} ${getAlertBg(alert.type)}`}>
                <span className="text-gray-800 dark:text-gray-200 flex-1 mr-4">
                  <span className={`font-bold mr-2 ${getAlertColor(alert.type)}`}>[{alert.type}]</span>
                  {alert.text}
                </span>
                <span className="text-xs text-gray-500 whitespace-nowrap">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Omen / Side Widget */}
        <div className="bg-white/50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800 rounded-lg p-6 shadow-sm flex flex-col h-auto">
          <h2 className="flex items-center gap-2 text-lg font-bold text-neon-purple mb-4 font-mono">
             <Skull size={20} /> {t('dash.omen.title', language)}
          </h2>
          <div className="flex-1 flex flex-col justify-center items-center text-center p-6 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded bg-gray-50 dark:bg-black/20">
            <p className="text-gray-700 dark:text-gray-300 italic mb-6 font-serif text-lg leading-relaxed">
              "{omen}"
            </p>
            <div className="flex gap-2 text-xs text-gray-400 font-mono mt-auto">
              <span className="flex items-center gap-1"><Map size={12}/> Sector 4</span>
              <span className="flex items-center gap-1"><ShieldAlert size={12}/> Level 3</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Quote */}
      <div className="text-center pt-10 pb-4 flex flex-col items-center gap-2">
        <p className="text-xs text-gray-500 dark:text-slate-700 font-mono tracking-widest">
          {t('dash.quote', language)}
        </p>
        <p className="text-[10px] text-gray-400 dark:text-slate-800 font-mono">
          {t('dash.credit', language)}
        </p>
      </div>
    </div>
  );
};
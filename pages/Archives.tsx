import React, { useState, useEffect } from 'react';
import { EntityCard } from '../components/EntityCard';
import { Entity, OriginType, getOriginLabel } from '../types';
import { generateRandomEntity } from '../services/geminiService';
import { RefreshCw, Loader, ChevronDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

export const Archives: React.FC = () => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterOrigin, setFilterOrigin] = useState<OriginType | 'ALL'>('ALL');
  const { language } = useApp();

  // Load initial simulated data
  const loadEntities = async (count: number = 3, append: boolean = false) => {
    setLoading(true);
    const promises = Array(count).fill(0).map(() => 
      generateRandomEntity(filterOrigin === 'ALL' ? undefined : filterOrigin, language)
    );
    const newEntities = await Promise.all(promises);
    
    setEntities(prev => append ? [...prev, ...newEntities] : newEntities);
    setLoading(false);
  };

  // Reload when language changes to keep content consistent with locale
  useEffect(() => {
    setEntities([]); // Clear old language entities
    loadEntities(6, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, filterOrigin]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-neon-purple dark:text-neon-green tracking-tight font-mono">{t('arch.title', language)}</h2>
          <p className="text-gray-500 dark:text-slate-400 text-sm">{t('arch.subtitle', language)}</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <select 
                value={filterOrigin}
                onChange={(e) => setFilterOrigin(e.target.value as any)}
                className="appearance-none bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 text-gray-900 dark:text-white text-sm rounded px-4 py-2 pr-10 focus:ring-1 focus:ring-neon-purple outline-none cursor-pointer"
            >
                <option value="ALL">{t('arch.filter.all', language)}</option>
                {Object.values(OriginType).map(origin => (
                <option key={origin} value={origin}>{getOriginLabel(origin, language)}</option>
                ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
          </div>
          
          <button 
            onClick={() => loadEntities(3, true)}
            disabled={loading}
            className="flex items-center gap-2 bg-gray-900 dark:bg-slate-800 hover:bg-gray-800 dark:hover:bg-slate-700 text-white px-4 py-2 rounded text-sm transition-colors border border-gray-700 dark:border-slate-600"
          >
            {loading ? <Loader className="animate-spin" size={16} /> : <RefreshCw size={16} />}
            {t('arch.btn.discovery', language)}
          </button>
        </div>
      </div>

      {loading && entities.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-neon-purple dark:text-neon-green font-mono animate-pulse">
          {t('arch.accessing', language)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entities.map(entity => (
            <EntityCard key={entity.id} entity={entity} />
          ))}
        </div>
      )}
      
      {entities.length > 0 && (
        <div className="flex justify-center pt-8">
           <button 
            onClick={() => loadEntities(3, true)}
            disabled={loading}
            className="text-neon-purple hover:text-gray-900 dark:hover:text-white text-sm font-mono border-b border-dashed border-neon-purple pb-1 hover:border-gray-900 dark:hover:border-white transition-all"
           >
             {loading ? t('arch.btn.loading', language) : t('arch.btn.loadmore', language)}
           </button>
        </div>
      )}
    </div>
  );
};

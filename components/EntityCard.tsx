import React from 'react';
import { Entity, EntityGrade, getOriginLabel } from '../types';
import { Shield, Skull, Box, Code } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

interface EntityCardProps {
  entity: Entity;
  onClick?: () => void;
}

const getGradeColor = (grade: EntityGrade) => {
  switch (grade) {
    case EntityGrade.SAFE: return 'text-green-600 dark:text-green-500 border-green-500 bg-green-50 dark:bg-green-500/10';
    case EntityGrade.EUCLID: return 'text-yellow-600 dark:text-yellow-500 border-yellow-500 bg-yellow-50 dark:bg-yellow-500/10';
    case EntityGrade.KETER: return 'text-red-600 dark:text-red-500 border-red-500 bg-red-50 dark:bg-red-500/10';
    case EntityGrade.THAUMIEL: return 'text-purple-600 dark:text-purple-500 border-purple-500 bg-purple-50 dark:bg-purple-500/10';
    case EntityGrade.APOLLYON: return 'text-gray-900 dark:text-white border-gray-900 dark:border-white bg-gray-200 dark:bg-white/10';
    default: return 'text-gray-500 border-gray-500';
  }
};

export const EntityCard: React.FC<EntityCardProps> = ({ entity, onClick }) => {
  const { language } = useApp();
  const gradeStyle = getGradeColor(entity.grade);

  return (
    <div 
      onClick={onClick}
      className="relative group border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 rounded hover:border-neon-purple transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-sm shadow-sm hover:shadow-[0_0_20px_rgba(189,0,255,0.15)] flex flex-col h-full"
    >
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

      {/* Decorative corner markers */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gray-400 dark:border-slate-600 group-hover:border-neon-green transition-colors duration-500"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gray-400 dark:border-slate-600 group-hover:border-neon-green transition-colors duration-500"></div>

      {/* Header */}
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
           <div className="text-[10px] text-gray-400 dark:text-slate-500 font-mono mb-1 tracking-widest">ID: {entity.id}</div>
           <h3 className="font-mono text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-neon-purple dark:group-hover:text-neon-green transition-colors leading-tight">
             {entity.name}
           </h3>
        </div>
        <span className={`px-2 py-1 text-xs font-bold border rounded uppercase tracking-widest shadow-sm ${gradeStyle}`}>
          {entity.grade}
        </span>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-4 text-xs font-mono relative z-10 border-b border-gray-100 dark:border-slate-800 pb-3">
         <span className="flex items-center gap-1.5 text-gray-600 dark:text-slate-400 bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
           <Box size={12}/> {getOriginLabel(entity.origin, language)}
         </span>
         <span className={`flex items-center gap-1.5 px-2 py-1 rounded ${entity.dangerLevel > 70 ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400'}`}>
           <Skull size={12}/> {t('entity.danger', language)}: {entity.dangerLevel}%
         </span>
      </div>

      {/* Content */}
      <p className="text-sm text-gray-600 dark:text-slate-300 mb-6 line-clamp-3 leading-relaxed relative z-10 flex-grow">
        {entity.description}
      </p>

      {/* Footer */}
      <div className="mt-auto pt-3 border-t border-gray-100 dark:border-slate-800 relative z-10">
        <div className="text-xs font-mono text-gray-500 dark:text-slate-500 flex items-start gap-2">
          <Shield size={14} className="text-gray-400 dark:text-slate-400 mt-0.5 flex-shrink-0" />
          <span className="line-clamp-2">
            <strong className="text-gray-700 dark:text-slate-300 mr-1">{t('entity.containment', language)}:</strong> 
            {entity.containmentProcedures}
          </span>
        </div>
      </div>
      
      {/* Hover scanline effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none z-0"></div>
    </div>
  );
};
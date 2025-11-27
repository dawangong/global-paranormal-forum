import React from 'react';
import { Entity, EntityGrade, getOriginLabel } from '../types';
import { Shield, Skull, Box } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

interface EntityCardProps {
  entity: Entity;
  onClick?: () => void;
}

const getGradeColor = (grade: EntityGrade) => {
  switch (grade) {
    case EntityGrade.SAFE: return 'text-green-600 dark:text-green-500 border-green-500 bg-green-50 dark:bg-green-950/20';
    case EntityGrade.EUCLID: return 'text-yellow-600 dark:text-yellow-500 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20';
    case EntityGrade.KETER: return 'text-red-600 dark:text-red-600 border-red-600 bg-red-50 dark:bg-red-950/30';
    case EntityGrade.THAUMIEL: return 'text-purple-600 dark:text-purple-500 border-purple-500 bg-purple-50 dark:bg-purple-950/30';
    case EntityGrade.APOLLYON: return 'text-gray-900 dark:text-gray-100 border-gray-900 dark:border-gray-100 bg-gray-200 dark:bg-black';
    default: return 'text-gray-500 border-gray-500';
  }
};

export const EntityCard: React.FC<EntityCardProps> = ({ entity, onClick }) => {
  const { language } = useApp();
  const gradeStyle = getGradeColor(entity.grade);

  return (
    <div 
      onClick={onClick}
      className="relative group border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 rounded-sm hover:border-neon-purple transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-sm shadow-sm hover:shadow-md"
    >
      {/* Decorative corner markers */}
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gray-300 dark:border-slate-600 group-hover:border-neon-green transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gray-300 dark:border-slate-600 group-hover:border-neon-green transition-colors"></div>

      <div className="flex justify-between items-start mb-3">
        <h3 className="font-mono text-lg font-bold text-gray-800 dark:text-gray-200 group-hover:text-neon-purple dark:group-hover:text-neon-green">{entity.name}</h3>
        <span className={`px-2 py-0.5 text-xs font-bold border rounded uppercase tracking-wider ${gradeStyle}`}>
          {entity.grade}
        </span>
      </div>

      <div className="flex gap-2 mb-3 text-xs text-gray-500 dark:text-slate-400 font-mono">
         <span className="flex items-center gap-1"><Box size={12}/> {getOriginLabel(entity.origin, language)}</span>
         <span className="flex items-center gap-1 text-red-500 dark:text-red-400"><Skull size={12}/> {t('entity.danger', language)}: {entity.dangerLevel}%</span>
      </div>

      <p className="text-sm text-gray-600 dark:text-slate-300 mb-4 line-clamp-3 leading-relaxed">
        {entity.description}
      </p>

      <div className="text-xs font-mono text-gray-500 dark:text-slate-500 border-t border-gray-200 dark:border-slate-800 pt-2 flex items-center gap-2">
        <Shield size={12} className="text-gray-400 dark:text-slate-400" />
        <span className="truncate max-w-full">
          <strong className="mr-1">{t('entity.containment', language)}:</strong> 
          {entity.containmentProcedures}
        </span>
      </div>
      
      {/* Hover scanline effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 pointer-events-none"></div>
    </div>
  );
};

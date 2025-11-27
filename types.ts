export type Language = 'zh' | 'en';
export type Theme = 'dark' | 'light';

export enum EntityGrade {
  SAFE = 'Safe',
  EUCLID = 'Euclid',
  KETER = 'Keter',
  THAUMIEL = 'Thaumiel',
  APOLLYON = 'Apollyon',
  UNKNOWN = 'Unknown'
}

export enum OriginType {
  FOLKLORE = '民间传说',
  COSMIC = '宇宙视界',
  DIGITAL = '电子幽灵',
  BIOLOGICAL = '异体变异',
  CONCEPTUAL = '概念模因'
}

// Helper to translate origins based on current language
export const getOriginLabel = (origin: OriginType, lang: Language): string => {
  if (lang === 'zh') return origin;
  
  const map: Record<OriginType, string> = {
    [OriginType.FOLKLORE]: 'Folklore',
    [OriginType.COSMIC]: 'Cosmic Horror',
    [OriginType.DIGITAL]: 'Digital Ghost',
    [OriginType.BIOLOGICAL]: 'Biological Mutation',
    [OriginType.CONCEPTUAL]: 'Conceptual Meme'
  };
  return map[origin];
};

export const getGradeLabel = (grade: EntityGrade, lang: Language): string => {
  if (lang === 'en') return grade;
  // Simple mapping for Chinese display if needed, though SCP grades are often kept as EN terms in CN communities.
  // We will keep them EN for flavor but allow override if strictly requested.
  return grade;
};

export interface Entity {
  id: string;
  name: string;
  grade: EntityGrade;
  origin: OriginType;
  description: string;
  containmentProcedures: string;
  imageUrl?: string;
  dangerLevel: number; // 0-100
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  timestamp: string;
  tags: string[];
  likes: number;
  dislikes: number; // Added "Trample/Step"
  views: number;
  replies: number;
  category: 'survival' | 'sighting' | 'bounty' | 'theory' | 'discussion';
  isHot?: boolean;
  comments: Comment[];
}

export interface ParanormalEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  dangerLevel: number;
  description: string; // Brief
  fullProcess: string; // Detailed occurrence
  status: 'ONGOING' | 'CONTAINED' | 'UNKNOWN';
}

export interface NavItem {
  id: string; // Used for translation lookup
  path: string;
  icon: any; 
}
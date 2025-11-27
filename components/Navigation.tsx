import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Ghost, Menu, X, Database, MessageSquare, Radio, Globe, Sun, Moon, FileText, Volume2, VolumeX } from 'lucide-react';
import { NavItem } from '../types';
import { useApp } from '../contexts/AppContext';
import { t } from '../utils/translations';

const NAV_ITEMS: NavItem[] = [
  { id: 'nav.nexus', path: '/', icon: Radio },
  { id: 'nav.events', path: '/events', icon: FileText },
  { id: 'nav.archives', path: '/archives', icon: Database },
  { id: 'nav.forum', path: '/forum', icon: MessageSquare },
  { id: 'nav.oracle', path: '/oracle', icon: Ghost },
];

// Dark ambient background noise URL
const AMBIENT_MUSIC_URL = "https://cdn.pixabay.com/audio/2022/10/18/audio_31c2730e64.mp3"; 

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { language, setLanguage, theme, toggleTheme } = useApp();

  // Handle auto-play on mount
  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = 0.3; // Low volume
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                setIsPlaying(true);
            }).catch(error => {
                // Auto-play was prevented
                setIsPlaying(false);
                console.log("Autoplay prevented:", error);
            });
        }
    }
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
        audioRef.current.pause();
    } else {
        audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-white/90 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10 transition-colors duration-300">
      <audio ref={audioRef} src={AMBIENT_MUSIC_URL} loop />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Ghost className="h-8 w-8 text-neon-purple animate-pulse" />
            <span className="font-bold text-xl tracking-tighter text-gray-900 dark:text-white">
              <span className="text-neon-green">G</span>.P.<span className="text-neon-red">F</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-baseline space-x-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-200 dark:bg-slate-800 text-neon-purple dark:text-neon-green border border-gray-300 dark:border-slate-700'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-900 hover:text-black dark:hover:text-white'
                    }`
                  }
                >
                  <item.icon size={16} />
                  {t(item.id, language)}
                </NavLink>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 pl-4 border-l border-gray-300 dark:border-slate-700">
               {/* Audio Toggle */}
               <button 
                onClick={toggleAudio}
                className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors ${isPlaying ? 'text-neon-green' : 'text-gray-400'}`}
                title={isPlaying ? t('nav.audio.on', language) : t('nav.audio.off', language)}
               >
                 {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
               </button>

               <button 
                onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                className="p-2 rounded hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors flex items-center gap-1 text-xs font-mono font-bold"
               >
                 <Globe size={16} /> {language.toUpperCase()}
               </button>
               <button 
                onClick={toggleTheme}
                className="p-2 rounded hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors"
               >
                 {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
               </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden items-center gap-2">
             <button 
                onClick={toggleAudio}
                className={`p-2 ${isPlaying ? 'text-neon-green' : 'text-gray-400'}`}
               >
                 {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button 
              onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
              className="p-2 text-xs font-bold text-gray-600 dark:text-gray-400"
            >
              {language.toUpperCase()}
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-400"
            >
               {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 block px-3 py-4 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-gray-100 dark:bg-slate-800 text-neon-purple dark:text-neon-green'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900'
                  }`
                }
              >
                <item.icon size={20} />
                {t(item.id, language)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
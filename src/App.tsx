import React, { useState, useEffect } from 'react';
import { INITIAL_SHORTS } from './data/initialShorts';
import { ShortItem } from './types';
import { ShortsFeed } from './components/ShortsFeed';
import { MindsetLab } from './components/MindsetLab';
import { HabitsTracker } from './components/HabitsTracker';
import { FavoritesView } from './components/FavoritesView';
import { AndroidExportModal } from './components/AndroidExportModal';
import { Flame, Compass, Bookmark, Brain, Smartphone, Sparkles, WifiOff } from 'lucide-react';

export default function App() {
  const [shorts, setShorts] = useState<ShortItem[]>(() => {
    const saved = localStorage.getItem('apex_shorts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return INITIAL_SHORTS;
  });

  const [activeTab, setActiveTab] = useState<'feed' | 'lab' | 'habits' | 'saved'>('feed');
  const [isAndroidModalOpen, setIsAndroidModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    localStorage.setItem('apex_shorts', JSON.stringify(shorts));
  }, [shorts]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleToggleLike = (id: string) => {
    setShorts(prev => prev.map(s => {
      if (s.id === id) {
        const isLiked = !s.isLiked;
        return {
          ...s,
          isLiked,
          likes: isLiked ? s.likes + 1 : s.likes - 1
        };
      }
      return s;
    }));
  };

  const handleToggleSave = (id: string) => {
    setShorts(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, isSaved: !s.isSaved };
      }
      return s;
    }));
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-zinc-950 text-zinc-100 overflow-hidden select-none font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top App Header */}
      <header className="h-14 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md px-4 flex items-center justify-between z-40 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-zinc-950 font-black shadow-lg shadow-amber-500/20">
            A
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-white flex items-center gap-1">
              ApexMind <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">PRO</span>
            </h1>
            <p className="text-[10px] text-zinc-400">Sucesso & Filosofia Infinita</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isOnline && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold">
              <WifiOff className="w-3 h-3" /> Offline
            </div>
          )}
          <button
            onClick={() => setIsAndroidModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-amber-400 font-bold text-xs transition shadow-sm"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gerar APK</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        {activeTab === 'feed' && (
          <ShortsFeed 
            shorts={shorts}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
          />
        )}
        {activeTab === 'lab' && <MindsetLab />}
        {activeTab === 'habits' && <HabitsTracker />}
        {activeTab === 'saved' && (
          <FavoritesView 
            shorts={shorts}
            onSelectShort={() => setActiveTab('feed')}
          />
        )}
      </main>

      {/* Bottom Mobile Navigation Bar */}
      <nav className="h-16 border-t border-zinc-900 bg-zinc-950/90 backdrop-blur-md px-6 flex items-center justify-around z-40 shrink-0">
        <button
          onClick={() => setActiveTab('feed')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'feed' ? 'text-amber-400 scale-105' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${activeTab === 'feed' ? 'fill-amber-400' : ''}`} />
          <span className="text-[10px] font-bold">Shorts</span>
        </button>

        <button
          onClick={() => setActiveTab('lab')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'lab' ? 'text-amber-400 scale-105' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Brain className={`w-5 h-5 ${activeTab === 'lab' ? 'fill-amber-400' : ''}`} />
          <span className="text-[10px] font-bold">Mentalidade</span>
        </button>

        <button
          onClick={() => setActiveTab('habits')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'habits' ? 'text-amber-400 scale-105' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Flame className={`w-5 h-5 ${activeTab === 'habits' ? 'fill-amber-400' : ''}`} />
          <span className="text-[10px] font-bold">Hábitos</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'saved' ? 'text-amber-400 scale-105' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${activeTab === 'saved' ? 'fill-amber-400' : ''}`} />
          <span className="text-[10px] font-bold">Salvos</span>
        </button>
      </nav>

      {/* Android APK & GitHub Export Modal */}
      <AndroidExportModal 
        isOpen={isAndroidModalOpen}
        onClose={() => setIsAndroidModalOpen(false)}
      />

    </div>
  );
}

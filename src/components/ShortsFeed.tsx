import React, { useState, useRef, useEffect } from 'react';
import { ShortItem } from '../types';
import { Heart, Share2, Bookmark, Volume2, VolumeX, Play, Pause, Sparkles, MessageSquare, Compass, Send } from 'lucide-react';

interface ShortsFeedProps {
  shorts: ShortItem[];
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
}

export const ShortsFeed: React.FC<ShortsFeedProps> = ({ shorts, onToggleLike, onToggleSave }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<{ id: string; user: string; text: string; time: string }[]>([
    { id: '1', user: 'Carlos Silva', text: 'Esse vídeo mudou minha perspectiva hoje!', time: 'há 2h' },
    { id: '2', user: 'Mariana Costa', text: 'Mentalidade inabalável. Foco total!', time: 'há 5h' }
  ]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const categories = ['Todos', 'Disciplina Extrema', 'Obsessão & Foco', 'Crença Inabalável', 'Estoicismo'];

  const filteredShorts = selectedCategory === 'Todos' 
    ? shorts 
    : shorts.filter(s => s.category === selectedCategory);

  const currentShort = filteredShorts[currentIndex] || shorts[0];

  useEffect(() => {
    // Play current video and pause others
    Object.keys(videoRefs.current).forEach((id) => {
      const v = videoRefs.current[id];
      if (v) {
        if (id === currentShort.id && isPlaying) {
          v.play().catch(() => setIsPlaying(false));
        } else {
          v.pause();
        }
      }
    });
  }, [currentIndex, isPlaying, currentShort]);

  const handleNext = () => {
    if (currentIndex < filteredShorts.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(true);
    } else {
      // Loop back or load more infinite
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    const v = videoRefs.current[currentShort.id];
    if (v) {
      if (isPlaying) v.pause();
      else v.play();
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([
      { id: Date.now().toString(), user: 'Você', text: commentText.trim(), time: 'agora' },
      ...comments
    ]);
    setCommentText('');
  };

  return (
    <div className="relative w-full h-[calc(100vh-120px)] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Category Pills Header */}
      <div className="absolute top-2 z-30 w-full px-4 overflow-x-auto no-scrollbar flex items-center gap-2 py-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-all ${
              selectedCategory === cat 
                ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/30 font-bold scale-105' 
                : 'bg-zinc-900/70 text-zinc-300 border border-zinc-800 hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Video Container */}
      <div 
        className="relative w-full max-w-md h-full flex items-center justify-center bg-zinc-950 overflow-hidden"
        onClick={togglePlay}
      >
        <video
          ref={(el) => { videoRefs.current[currentShort.id] = el; }}
          src={currentShort.videoUrl}
          poster={currentShort.thumbnail}
          className="absolute inset-0 w-full h-full object-cover cursor-pointer"
          loop
          playsInline
          muted={isMuted}
        />

        {/* Gradient overlays for cinematic contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950/40 pointer-events-none" />

        {/* Play/Pause center indicator */}
        {!isPlaying && (
          <div className="absolute z-20 w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-amber-400 animate-pulse pointer-events-none">
            <Play className="w-8 h-8 fill-amber-400 ml-1" />
          </div>
        )}

        {/* Top bar controls */}
        <div className="absolute top-14 right-4 z-20 flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            className="w-10 h-10 rounded-full bg-zinc-900/60 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-zinc-200 hover:bg-zinc-800 transition"
            title={isMuted ? 'Ativar som' : 'Silenciar'}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-amber-400" /> : <Volume2 className="w-5 h-5 text-amber-400" />}
          </button>
        </div>

        {/* Bottom Content & Quote */}
        <div className="absolute bottom-6 left-4 right-20 z-20 pointer-events-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              {currentShort.category}
            </span>
            <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> {currentShort.speaker}
            </span>
          </div>

          <h2 className="text-lg font-bold text-white mb-1.5 drop-shadow-md">
            {currentShort.title}
          </h2>

          <p className="text-xs text-zinc-300 leading-relaxed bg-black/40 backdrop-blur-md p-3 rounded-xl border border-zinc-800/80 shadow-lg">
            "{currentShort.quote}"
          </p>
        </div>

        {/* Right side engagement actions */}
        <div className="absolute bottom-6 right-3 z-20 flex flex-col items-center gap-5">
          {/* Like */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(currentShort.id);
            }}
            className="flex flex-col items-center group"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
              currentShort.isLiked 
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40 scale-110' 
                : 'bg-zinc-900/70 text-zinc-200 border border-zinc-700/50 hover:bg-zinc-800'
            }`}>
              <Heart className={`w-6 h-6 ${currentShort.isLiked ? 'fill-white' : ''}`} />
            </div>
            <span className="text-xs font-bold text-zinc-200 mt-1">{currentShort.likes}</span>
          </button>

          {/* Comments */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowComments(true);
            }}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-900/70 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-zinc-200 hover:bg-zinc-800 transition">
              <MessageSquare className="w-6 h-6 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-zinc-200 mt-1">{comments.length}</span>
          </button>

          {/* Bookmark */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(currentShort.id);
            }}
            className="flex flex-col items-center group"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
              currentShort.isSaved 
                ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/40 scale-110' 
                : 'bg-zinc-900/70 text-zinc-200 border border-zinc-700/50 hover:bg-zinc-800'
            }`}>
              <Bookmark className={`w-6 h-6 ${currentShort.isSaved ? 'fill-zinc-950' : ''}`} />
            </div>
            <span className="text-xs font-bold text-zinc-200 mt-1">Salvar</span>
          </button>

          {/* Share */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (navigator.share) {
                navigator.share({
                  title: currentShort.title,
                  text: currentShort.quote,
                  url: window.location.href
                }).catch(() => {});
              } else {
                alert('Link copiado para a área de transferência!');
              }
            }}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-900/70 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-zinc-200 hover:bg-zinc-800 transition">
              <Share2 className="w-6 h-6 text-zinc-200" />
            </div>
            <span className="text-xs font-bold text-zinc-200 mt-1">Partilhar</span>
          </button>
        </div>

        {/* Side navigation arrows for mobile/desktop */}
        <div className="absolute right-3 top-1/3 -translate-y-1/2 flex flex-col gap-2 z-20">
          <button 
            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            className="w-10 h-10 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-700/30 text-white flex items-center justify-center hover:bg-amber-500 hover:text-zinc-950 transition"
            title="Vídeo Anterior"
          >
            ↑
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); handleNext(); }}
            className="w-10 h-10 rounded-full bg-amber-500 text-zinc-950 font-bold shadow-lg shadow-amber-500/30 flex items-center justify-center hover:bg-amber-400 transition animate-bounce"
            title="Próximo Short"
          >
            ↓
          </button>
        </div>
      </div>

      {/* Comments Drawer / Modal */}
      {showComments && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end animate-fadeIn">
          <div className="bg-zinc-900 border-t border-zinc-800 rounded-t-3xl max-h-[70vh] flex flex-col p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-400" /> Reflexões da Comunidade ({comments.length})
              </h3>
              <button 
                onClick={() => setShowComments(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-4">
              {comments.map((c) => (
                <div key={c.id} className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/60">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-amber-400">{c.user}</span>
                    <span className="text-[10px] text-zinc-500">{c.time}</span>
                  </div>
                  <p className="text-xs text-zinc-200">{c.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Deixe sua reflexão de sucesso..."
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { ShortItem } from '../types';
import { Bookmark, Heart, Play, Sparkles } from 'lucide-react';

interface FavoritesViewProps {
  shorts: ShortItem[];
  onSelectShort: (id: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({ shorts, onSelectShort }) => {
  const savedShorts = shorts.filter(s => s.isSaved || s.isLiked);

  return (
    <div className="w-full h-[calc(100vh-120px)] overflow-y-auto px-4 py-6 bg-zinc-950 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Bookmark className="w-3.5 h-3.5" /> Biblioteca Pessoal
          </div>
          <h1 className="text-2xl font-black text-white">Salvos & Favoritos</h1>
          <p className="text-xs text-zinc-400">Seus shorts e ensinamentos guardados para consulta offline.</p>
        </div>

        {savedShorts.length === 0 ? (
          <div className="text-center py-20 space-y-3 bg-zinc-900/40 rounded-3xl border border-zinc-800">
            <Bookmark className="w-12 h-12 text-zinc-600 mx-auto" />
            <p className="text-sm font-bold text-zinc-300">Nenhum short salvo ainda</p>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">Toque no ícone de salvar ou curtir nos shorts do feed para guardá-los aqui.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {savedShorts.map((short) => (
              <div
                key={short.id}
                onClick={() => onSelectShort(short.id)}
                className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-amber-500/50 transition cursor-pointer aspect-[9/16] flex flex-col justify-end p-3"
              >
                <img
                  src={short.thumbnail}
                  alt={short.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                
                <div className="absolute top-3 right-3 flex items-center gap-1">
                  {short.isSaved && (
                    <span className="w-7 h-7 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center shadow-md">
                      <Bookmark className="w-3.5 h-3.5 fill-zinc-950" />
                    </span>
                  )}
                  {short.isLiked && (
                    <span className="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md">
                      <Heart className="w-3.5 h-3.5 fill-white" />
                    </span>
                  )}
                </div>

                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">{short.category}</span>
                  <h3 className="text-xs font-bold text-white line-clamp-2">{short.title}</h3>
                  <p className="text-[10px] text-zinc-300 line-clamp-2 italic">"{short.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

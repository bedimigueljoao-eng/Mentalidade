import React, { useState, useRef } from 'react';
import { INITIAL_AFFIRMATIONS, AUDIO_FREQUENCIES } from '../data/initialShorts';
import { Sparkles, Play, Pause, Volume2, Brain, Compass, RefreshCw, Award, ShieldCheck, Bot, Send } from 'lucide-react';

export const MindsetLab: React.FC = () => {
  const [currentAffirmationIndex, setCurrentAffirmationIndex] = useState(0);
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  
  // AI Coach state
  const [focusArea, setFocusArea] = useState('Alta Performance');
  const [briefing, setBriefing] = useState<string | null>(null);
  const [isLoadingBriefing, setIsLoadingBriefing] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentAffirmation = INITIAL_AFFIRMATIONS[currentAffirmationIndex];

  const nextAffirmation = () => {
    setCurrentAffirmationIndex((prev) => (prev + 1) % INITIAL_AFFIRMATIONS.length);
  };

  const toggleSound = (soundUrl: string, id: string) => {
    if (activeSoundId === id && isPlayingSound) {
      if (audioRef.current) audioRef.current.pause();
      setIsPlayingSound(false);
      setActiveSoundId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioRef.current = new Audio(soundUrl);
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {});
      setActiveSoundId(id);
      setIsPlayingSound(true);
    }
  };

  const generateAIBriefing = async () => {
    setIsLoadingBriefing(true);
    try {
      const res = await fetch('/api/morning-briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ focusArea })
      });
      const data = await res.json();
      setBriefing(data.briefing);
    } catch (e) {
      setBriefing('Foque na sua disciplina hoje. O sucesso é a soma de pequenos esforços repetidos.');
    } finally {
      setIsLoadingBriefing(false);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-120px)] overflow-y-auto px-4 py-6 bg-zinc-950 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header Title */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Brain className="w-3.5 h-3.5" /> Laboratório Mental
          </div>
          <h1 className="text-2xl font-black text-white">Reprogramação Subconsciente</h1>
          <p className="text-xs text-zinc-400">Ferramentas diárias para alinhar sua mente ao sucesso e à alta performance.</p>
        </div>

        {/* AI Success Coach & Morning Briefing Generator */}
        <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-5 rounded-3xl border border-amber-500/40 shadow-xl shadow-amber-500/5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-amber-400" /> Coach IA de Sucesso
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">Gemini Powered</span>
          </div>

          <div className="flex gap-2">
            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              <option value="Alta Performance">Alta Performance</option>
              <option value="Estoicismo & Disciplina">Estoicismo & Disciplina</option>
              <option value="Riqueza & Negócios">Riqueza & Negócios</option>
              <option value="Foco Absoluto">Foco Absoluto</option>
            </select>
            <button
              onClick={generateAIBriefing}
              disabled={isLoadingBriefing}
              className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5 disabled:opacity-50"
            >
              {isLoadingBriefing ? 'Gerando...' : 'Briefing IA'}
            </button>
          </div>

          {briefing && (
            <div className="bg-zinc-950/80 p-4 rounded-2xl border border-amber-500/30 text-xs text-zinc-200 leading-relaxed animate-fadeIn">
              <p className="font-medium">{briefing}</p>
            </div>
          )}
        </div>

        {/* Daily Affirmation Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-6 rounded-3xl border border-zinc-800 shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Afirmação de Poder
            </span>
            <button
              onClick={nextAffirmation}
              className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-300 hover:text-amber-400 flex items-center justify-center transition border border-zinc-700/50"
              title="Próxima Afirmação"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <blockquote className="text-base font-bold text-white leading-relaxed mb-6 italic">
            "{currentAffirmation.text}"
          </blockquote>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
            <span className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 font-semibold">
              Categoria: {currentAffirmation.category}
            </span>
            <button
              onClick={() => {
                if ('speechSynthesis' in window) {
                  const utterance = new SpeechSynthesisUtterance(currentAffirmation.text);
                  utterance.lang = 'pt-BR';
                  window.speechSynthesis.speak(utterance);
                } else {
                  alert('Síntese de voz não suportada neste navegador.');
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Ouvir Declaração
            </button>
          </div>
        </div>

        {/* Binaural & Ambient Frequencies */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" /> Frequências de Foco & Sucesso
            </h2>
            <span className="text-[11px] text-zinc-500">Áudios Offline</span>
          </div>

          <div className="space-y-2.5">
            {AUDIO_FREQUENCIES.map((freq) => {
              const isActive = activeSoundId === freq.id && isPlayingSound;
              return (
                <div 
                  key={freq.id}
                  onClick={() => toggleSound(freq.soundUrl, freq.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isActive 
                      ? 'bg-amber-500/10 border-amber-500/50 shadow-lg shadow-amber-500/10' 
                      : 'bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                      isActive ? 'bg-amber-500 text-zinc-950 animate-pulse' : 'bg-zinc-800 text-zinc-300'
                    }`}>
                      {isActive ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{freq.name}</h3>
                      <p className="text-xs text-zinc-400">{freq.desc}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    isActive ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {isActive ? 'Reproduzindo' : 'Tocar'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stoic Success Ritual Card */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 p-5 rounded-3xl border border-zinc-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Ritual Matinal Apex</h3>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            1. Ouça 1 frequência de foco por 5 minutos.<br/>
            2. Repita 3 afirmações de poder em voz alta.<br/>
            3. Assista a 3 shorts de mentalidade para programar o dia.
          </p>
        </div>

      </div>
    </div>
  );
};

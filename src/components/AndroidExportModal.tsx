import React from 'react';
import { Smartphone, Github, Download, CheckCircle, ExternalLink, ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface AndroidExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidExportModal: React.FC<AndroidExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const currentUrl = window.location.origin;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col p-6 shadow-2xl overflow-y-auto">
        
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Baixar APK & Versão Android</h2>
              <p className="text-[11px] text-zinc-400">Geração de APK via PWA & GitHub</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 text-xs text-zinc-300">
          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" /> 1. Arquitetura PWA Ativa
            </h3>
            <p className="leading-relaxed text-zinc-300">
              O manifesto (<code className="text-amber-400">manifest.json</code>) e o fluxo do GitHub Actions já estão configurados no repositório.
            </p>
          </div>

          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
              <Download className="w-4 h-4" /> 2. Baixar o APK Instantaneamente (1 Clique)
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Use o PWABuilder oficial para converter este app em um arquivo APK nativo para o seu Android:
            </p>
            <a
              href={`https://www.pwabuilder.com/?url=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              Gerar APK no PWABuilder <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
              <Github className="w-4 h-4" /> 3. GitHub Actions & Repositório
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              No seu GitHub, verifique a aba <span className="text-white font-bold">Actions</span> (conforme sua imagem). O workflow de build do PWA/Web já está ativo e pronto para gerar os artefatos de publicação.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs transition"
          >
            Fechar Janela
          </button>
        </div>

      </div>
    </div>
  );
};

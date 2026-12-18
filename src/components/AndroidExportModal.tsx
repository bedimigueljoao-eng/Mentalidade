import React from 'react';
import { Smartphone, Github, Download, CheckCircle, ExternalLink, ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface AndroidExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidExportModal: React.FC<AndroidExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col p-6 shadow-2xl overflow-y-auto">
        
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Versão Nativa Android & APK</h2>
              <p className="text-[11px] text-zinc-400">Guia de Publicação no GitHub & APK</p>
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
              <CheckCircle className="w-4 h-4" /> 1. Pronto para PWA & Android
            </h3>
            <p className="leading-relaxed text-zinc-300">
              Esta aplicação possui arquitetura Progressive Web App (PWA) com cache offline completo, armazenamento local de favoritos e vídeos em alta performance.
            </p>
          </div>

          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
              <Github className="w-4 h-4" /> 2. Como Publicar no GitHub
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-zinc-400">
              <li>Clique no botão <span className="text-white font-bold">GitHub</span> na barra superior do AI Studio.</li>
              <li>Exporte o repositório para a sua conta do GitHub.</li>
              <li>O repositório já virá com a build Vite otimizada e assets configurados.</li>
            </ol>
          </div>

          <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
              <Download className="w-4 h-4" /> 3. Como Gerar o APK Android
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Para gerar o arquivo <span className="text-white font-bold">.apk</span> pronto para instalar no seu celular Android:
            </p>
            <ul className="list-disc list-inside space-y-1 text-zinc-400">
              <li>Acesse <a href="https://www.pwabuilder.com" target="_blank" rel="noreferrer" className="text-amber-400 underline inline-flex items-center gap-0.5">PWABuilder.com <ExternalLink className="w-3 h-3" /></a>.</li>
              <li>Insira a URL pública deste aplicativo ou do seu GitHub Pages.</li>
              <li>Clique em <span className="text-white font-bold">Generate Store Package</span> para Android (Bubblewrap).</li>
              <li>Baixe o APK assinado e instale no seu Android!</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition"
          >
            Entendido, Vamos Programar a Mente!
          </button>
        </div>

      </div>
    </div>
  );
};

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize Gemini API client if key is available
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

app.post('/api/morning-briefing', async (req, res) => {
  try {
    const { focusArea } = req.body || { focusArea: 'Alta Performance' };

    if (!apiKey) {
      return res.json({
        briefing: `Bom dia! Hoje o seu foco em ${focusArea} será inabalável. Lembre-se: o sucesso é construído na disciplina diária e na rejeição às distrações. (Configure sua GEMINI_API_KEY para briefings gerados por IA em tempo real).`,
        quote: 'A disciplina é a ponte entre metas e realizações.'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Gere um briefing matinal inspirador de sucesso, mentalidade e estoicismo em português para alguém focado em: ${focusArea}. Inclua um conselho direto e enérgico de alta performance e uma frase filosófica marcante.`
    });

    const text = response.text || 'Mantenha o foco em seus objetivos hoje.';
    res.json({ briefing: text, quote: 'O obstáculo é o caminho.' });
  } catch (error: any) {
    console.error('Gemini error:', error);
    res.status(500).json({ error: error.message || 'Erro ao gerar briefing' });
  }
});

// Vite middleware in development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distDir = path.resolve(__dirname, 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.resolve(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

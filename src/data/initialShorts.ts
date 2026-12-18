import { ShortItem, Affirmation } from '../types';

export const INITIAL_SHORTS: ShortItem[] = [
  {
    id: 'short-1',
    title: 'O Poder da Disciplina Diária',
    category: 'Estoicismo',
    speaker: 'Marco Aurélio & Estoicismo',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-man-against-a-sunset-41618-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    likes: 3420,
    shares: 890,
    quote: 'Você tem poder sobre sua mente - não sobre os eventos externos. Perceba isso e você encontrará a força.',
    duration: '0:45'
  },
  {
    id: 'short-2',
    title: 'Obsessão Absoluta pelo Sucesso',
    category: 'Obsessão & Foco',
    speaker: 'Mentalidade Implacável',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-41584-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    likes: 9810,
    shares: 3120,
    quote: 'O sucesso não pertence aos talentosos. Pertence aos obcecados. Acorde com um propósito e durma com uma obsessão.',
    duration: '0:52'
  },
  {
    id: 'short-3',
    title: 'Crença Inabalável: Tudo É Possível',
    category: 'Crença Inabalável',
    speaker: 'Mentalidade de Campeão',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-meditating-in-nature-at-sunset-42998-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800',
    likes: 11400,
    shares: 4200,
    quote: 'Se a sua mente pode conceber e você tem uma crença absoluta, não há limites. Tudo na sua vida pode ser realizado.',
    duration: '0:38'
  },
  {
    id: 'short-4',
    title: 'Disciplina É Liberdade Absoluta',
    category: 'Disciplina Extrema',
    speaker: 'Jocko Willink Mindset',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-running-on-a-track-at-sunset-41617-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    likes: 14500,
    shares: 5800,
    quote: 'A disciplina iguala a liberdade. Quando você domina seus impulsos e executa sem desculpas, o mundo se curva à sua vontade.',
    duration: '0:42'
  },
  {
    id: 'short-5',
    title: 'A Arte da Resiliência e Fogo Interno',
    category: 'Estoicismo',
    speaker: 'Sêneca',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    likes: 9230,
    shares: 3400,
    quote: 'Sofremos mais na imaginação do que na realidade. O obstáculo é o combustível para a sua vitória.',
    duration: '0:49'
  },
  {
    id: 'short-6',
    title: 'Destruindo Limites Mentais',
    category: 'Crença Inabalável',
    speaker: 'David Goggins',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-typing-on-a-laptop-keyboard-43187-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    likes: 16700,
    shares: 6100,
    quote: 'Você está a apenas uma decisão de ter uma vida totalmente diferente. Acredite na sua força inesgotável.',
    duration: '0:55'
  },
  {
    id: 'short-7',
    title: 'Foco Diabólico e Execução Implacável',
    category: 'Obsessão & Foco',
    speaker: 'Apex Masterclass',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-financial-data-31910-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    likes: 13200,
    shares: 4800,
    quote: 'Enquanto os outros dormem, você executa. A obsessão cria mestres onde havia apenas amadores.',
    duration: '0:46'
  },
  {
    id: 'short-8',
    title: 'A Força de Vontade Que Move Montanhas',
    category: 'Disciplina Extrema',
    speaker: 'Filosofia Estoica',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fire-flames-in-a-dark-background-5231-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=800',
    likes: 18900,
    shares: 7200,
    quote: 'Nada pode resistir ao poder de uma vontade humana que está disposta a apostar a própria existência pelo seu objetivo.',
    duration: '0:50'
  }
];

export const INITIAL_AFFIRMATIONS: Affirmation[] = [
  { id: 'aff-1', text: 'Eu tenho uma crença inabalável. Tudo na minha vida pode e vai ser realizado.', category: 'Crença Inabalável' },
  { id: 'aff-2', text: 'Minha disciplina é absoluta. Eu executo minhas metas com foco diabólico e sem desculpas.', category: 'Disciplina' },
  { id: 'aff-3', text: 'Sou consumido por uma obsessão saudável de excelência e vitória em tudo o que faço.', category: 'Obsessão' },
  { id: 'aff-4', text: 'Nenhum obstáculo resiste à força da minha vontade e resiliência inquebrável.', category: 'Resiliência' },
  { id: 'aff-5', text: 'Eu sou o criador absoluto da minha realidade. O sucesso é o meu destino inevitável.', category: 'Sucesso' }
];

export const AUDIO_FREQUENCIES = [
  { id: 'binaural-1', name: 'Foco Alfa & Disciplina (8Hz)', desc: 'Ideal para produtividade profunda e foco inabalável', type: 'binaural', soundUrl: 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3' },
  { id: 'rain-2', name: 'Chuva Estoica & Foco', desc: 'Elimina ansiedade e traz clareza absoluta', type: 'nature', soundUrl: 'https://assets.mixkit.co/active_storage/sfx/1255/1255-preview.mp3' },
  { id: 'success-3', name: 'Frequência de Manifestação (528Hz)', desc: 'Frequência de transformação e crença absoluta', type: 'frequency', soundUrl: 'https://assets.mixkit.co/active_storage/sfx/2607/2607-preview.mp3' }
];

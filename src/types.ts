export interface ShortItem {
  id: string;
  title: string;
  category: 'Estoicismo' | 'Sucesso & Riqueza' | 'Alta Performance' | 'Mentalidade' | 'Filosofia' | 'Disciplina Extrema' | 'Obsessão & Foco' | 'Crença Inabalável';
  speaker: string;
  videoUrl: string;
  thumbnail: string;
  likes: number;
  shares: number;
  isLiked?: boolean;
  isSaved?: boolean;
  quote: string;
  duration: string;
}

export interface HabitItem {
  id: string;
  title: string;
  category: string;
  streak: number;
  completedDates: string[]; // YYYY-MM-DD
}

export interface Affirmation {
  id: string;
  text: string;
  category: string;
}

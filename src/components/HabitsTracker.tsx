import React, { useState } from 'react';
import { CheckCircle2, Circle, Flame, Trophy, Plus, Calendar } from 'lucide-react';
import { HabitItem } from '../types';

export const HabitsTracker: React.FC = () => {
  const [habits, setHabits] = useState<HabitItem[]>([
    { id: '1', title: 'Assistir 3 Shorts de Mentalidade', category: 'Educação', streak: 7, completedDates: [] },
    { id: '2', title: 'Praticar Visualização de Sucesso (10 min)', category: 'Mente', streak: 5, completedDates: [] },
    { id: '3', title: 'Leitura de Filosofia / Negócios (15 min)', category: 'Sabedoria', streak: 12, completedDates: [] },
    { id: '4', title: 'Atividade Física Intensa', category: 'Corpo', streak: 4, completedDates: [] }
  ]);

  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Sucesso');

  const todayStr = new Date().toISOString().split('T')[0];

  const toggleHabitToday = (id: string) => {
    setHabits(habits.map(h => {
      const isCompleted = h.completedDates.includes(todayStr);
      let newDates = [...h.completedDates];
      let newStreak = h.streak;

      if (isCompleted) {
        newDates = newDates.filter(d => d !== todayStr);
        newStreak = Math.max(0, h.streak - 1);
      } else {
        newDates.push(todayStr);
        newStreak += 1;
      }
      return h.id === id ? { ...h, completedDates: newDates, streak: newStreak } : h;
    }));
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    const newItem: HabitItem = {
      id: Date.now().toString(),
      title: newHabitTitle.trim(),
      category: newHabitCategory,
      streak: 1,
      completedDates: [todayStr]
    };
    setHabits([...habits, newItem]);
    setNewHabitTitle('');
  };

  return (
    <div className="w-full h-[calc(100vh-120px)] overflow-y-auto px-4 py-6 bg-zinc-950 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Trophy className="w-3.5 h-3.5" /> Alta Performance
            </div>
            <h1 className="text-2xl font-black text-white">Hábitos de Sucesso</h1>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 font-extrabold text-sm">
            <Flame className="w-5 h-5 fill-amber-400" />
            <span>12 Dias</span>
          </div>
        </div>

        {/* Add Habit Form */}
        <form onSubmit={handleAddHabit} className="bg-zinc-900 p-4 rounded-3xl border border-zinc-800 space-y-3">
          <h2 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Adicionar Novo Hábito Diário</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={newHabitTitle}
              onChange={(e) => setNewHabitTitle(e.target.value)}
              placeholder="Ex: Acordar às 05:00 AM..."
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Adicionar
            </button>
          </div>
        </form>

        {/* Habits List */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-400" /> Metas de Hoje
          </h2>

          <div className="space-y-2.5">
            {habits.map((habit) => {
              const isDoneToday = habit.completedDates.includes(todayStr);
              return (
                <div
                  key={habit.id}
                  onClick={() => toggleHabitToday(habit.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isDoneToday
                      ? 'bg-amber-500/10 border-amber-500/40 shadow-lg shadow-amber-500/5'
                      : 'bg-zinc-900/70 border-zinc-800 hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button className="text-amber-400">
                      {isDoneToday ? (
                        <CheckCircle2 className="w-6 h-6 fill-amber-500 text-zinc-950" />
                      ) : (
                        <Circle className="w-6 h-6 text-zinc-600" />
                      )}
                    </button>
                    <div>
                      <h3 className={`text-sm font-bold ${isDoneToday ? 'text-amber-300 line-through' : 'text-white'}`}>
                        {habit.title}
                      </h3>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{habit.category}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-800/80 border border-zinc-700/50 text-amber-400 text-xs font-bold">
                    <Flame className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{habit.streak}d</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

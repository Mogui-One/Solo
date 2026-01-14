
import React, { useState } from 'react';
import { Calendar as CalendarIcon, FileText, CheckCircle, Clock, Plus } from 'lucide-react';
import type { LessonPlan } from '../types';

interface AcademyProps {
  lessons: LessonPlan[];
  setLessons: React.Dispatch<React.SetStateAction<LessonPlan[]>>;
  onGainXP: (amount: number) => void;
}

const Academy: React.FC<AcademyProps> = ({ lessons, setLessons, onGainXP }) => {
  const [newDiscipline, setNewDiscipline] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleAddLesson = () => {
    if (!newDiscipline || !newContent) return;
    const newLesson: LessonPlan = {
      id: Date.now().toString(),
      discipline: newDiscipline,
      content: newContent,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isCompleted: false,
    };
    setLessons(prev => [newLesson, ...prev]);
    onGainXP(15);
    setNewDiscipline('');
    setNewContent('');
  };

  const toggleComplete = (id: string) => {
    setLessons(prev => prev.map(p => {
      if (p.id === id && !p.isCompleted) {
        onGainXP(40);
        return { ...p, isCompleted: true };
      }
      return p;
    }));
  };

  return (
    <div className="grid grid-cols-12 gap-8 pb-10">
      <div className="col-span-12 lg:col-span-7 space-y-8">
         <div className="glass-card rounded-[2.5rem] p-10 border border-white/5">
            <h2 className="text-xl font-black tracking-[0.2em] italic flex items-center gap-4 text-zinc-300 mb-8">
               <CalendarIcon className="text-purple-500" /> TREINAMENTO_DIÁRIO
            </h2>
            <div className="grid grid-cols-7 gap-3">
               {[...Array(31)].map((_, i) => (
                  <div key={i} className={`aspect-square flex items-center justify-center rounded-2xl border text-xs font-black ${i === new Date().getDate() - 1 ? 'bg-purple-600 border-purple-500 text-white shadow-lg' : 'bg-zinc-900/40 border-white/5 text-zinc-500'}`}>
                     {i + 1}
                  </div>
               ))}
            </div>
         </div>
         <div className="glass-card rounded-[2.5rem] p-10 border border-white/5">
            <div className="flex items-center gap-4 mb-8">
               <FileText className="text-indigo-400" size={24} />
               <h3 className="text-sm font-black uppercase tracking-[0.3em] text-zinc-400">Nova Skill de Estudo</h3>
            </div>
            <div className="space-y-6">
               <input value={newDiscipline} onChange={e => setNewDiscipline(e.target.value)} className="w-full bg-zinc-950/50 border border-white/5 rounded-2xl p-4 text-sm focus:border-purple-500 outline-none" placeholder="Disciplina" />
               <textarea value={newContent} onChange={e => setNewContent(e.target.value)} className="w-full bg-zinc-950/50 border border-white/5 rounded-2xl p-4 text-sm h-28 resize-none focus:border-purple-500 outline-none" placeholder="Conteúdo" />
               <button onClick={handleAddLesson} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all">
                  <Plus size={20} /> ADICIONAR
               </button>
            </div>
         </div>
      </div>
      <div className="col-span-12 lg:col-span-5 space-y-8">
         <div className="glass-card rounded-[2.5rem] p-10 min-h-full">
            <h3 className="text-xs font-black tracking-[0.4em] text-zinc-500 uppercase mb-8 italic border-b border-white/5 pb-4">MISSÕES_ATIVAS</h3>
            <div className="space-y-6">
               {lessons.map((p) => (
                  <div key={p.id} onClick={() => toggleComplete(p.id)} className={`p-6 rounded-3xl border flex gap-5 cursor-pointer ${p.isCompleted ? 'bg-zinc-900/30 border-emerald-500/10 opacity-50' : 'bg-zinc-900 border-white/5 hover:border-purple-500/50'}`}>
                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${p.isCompleted ? 'bg-emerald-500/10 text-emerald-500' : 'bg-purple-600/10 text-purple-400'}`}>
                        {p.isCompleted ? <CheckCircle size={28} /> : <Clock size={28} />}
                     </div>
                     <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black uppercase text-purple-400 mb-1">{p.discipline}</p>
                        <h4 className={`text-sm font-bold truncate ${p.isCompleted ? 'text-zinc-500 line-through italic' : 'text-zinc-200'}`}>{p.content}</h4>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default Academy;

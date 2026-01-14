import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { MediaItem, MediaCondition, MediaStatus } from '../types';

interface ArchiveProps {
  items: MediaItem[];
  setItems: React.Dispatch<React.SetStateAction<MediaItem[]>>;
  onGainXP: (amount: number) => void;
}

const Archive: React.FC<ArchiveProps> = ({ items, setItems, onGainXP }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Livro');

  const handleAdd = () => {
    if (!title) return;
    const newItem: MediaItem = {
      id: Date.now().toString(),
      title: title,
      year: new Date().getFullYear().toString(),
      type: type,
      condition: 'Ótima' as MediaCondition,
      status: 'Em Prateleira' as MediaStatus,
      acquisitionDate: new Date().toLocaleDateString(),
      rating: 5,
      metadata: 'N/A',
      coverUrl: `https://picsum.photos/seed/${title}${type}/300/450`
    };
    setItems([newItem, ...items]);
    onGainXP(60);
    setTitle('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-wrap gap-6 glass-card p-8 rounded-[2.5rem] items-end border border-white/5">
        <div className="flex-1 min-w-[280px] space-y-2">
          <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-2">Identificar Objeto</label>
          <input value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-zinc-950/50 border border-white/5 p-4 rounded-2xl text-sm focus:border-purple-500 outline-none" placeholder="Ex: O Hobbit" />
        </div>
        <div className="w-48 space-y-2">
          <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-2">Tipo</label>
          <select value={type} onChange={e => setType(e.target.value)} className="w-full bg-zinc-950 border border-white/5 p-4 rounded-2xl text-sm h-[54px] focus:border-purple-500 outline-none appearance-none cursor-pointer">
            <option>Livro</option>
            <option>HQ / Mangá</option>
            <option>Filme</option>
            <option>Jogo</option>
          </select>
        </div>
        <button onClick={handleAdd} className="bg-purple-600 px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-purple-500 h-[54px] transition-all active:scale-95">
          REGISTRAR
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {items.map(item => (
          <div key={item.id} className="glass-card rounded-3xl overflow-hidden group border border-white/5 hover:border-purple-500 transition-all duration-300">
            <div className="aspect-[2/3] relative overflow-hidden">
              <img src={item.coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute top-3 left-3 bg-purple-600 px-2 py-1 rounded-[4px] text-[8px] font-black uppercase tracking-widest">
                {item.type}
              </div>
            </div>
            <div className="p-4 flex justify-between items-center">
              <p className="text-[10px] font-black truncate text-zinc-200 uppercase tracking-tighter">{item.title}</p>
              <button onClick={() => setItems(prev => prev.filter(x => x.id !== item.id))} className="text-zinc-700 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Archive;
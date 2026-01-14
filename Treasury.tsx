import React, { useState } from 'react';
import { Plus, Trash2, Wallet } from 'lucide-react';
import type { Transaction, UserStats, TransactionType } from '../types';

interface TreasuryProps {
  stats: UserStats;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  onGainXP: (amount: number) => void;
}

const Treasury: React.FC<TreasuryProps> = ({ transactions, setTransactions, onGainXP }) => {
  const [desc, setDesc] = useState('');
  const [val, setVal] = useState('');
  const [type, setType] = useState<TransactionType>('Saída');

  const handleAdd = () => {
    if (!desc || !val) return;
    const newEntry: Transaction = {
      id: Date.now().toString(),
      description: desc,
      value: parseFloat(val),
      type: type,
      category: 'Geral',
      date: new Date().toLocaleDateString('pt-BR'),
      xpImpact: type === 'Entrada' ? 25 : 10
    };
    setTransactions([newEntry, ...transactions]);
    onGainXP(newEntry.xpImpact);
    setDesc('');
    setVal('');
  };

  const balance = transactions.reduce((acc, t) => 
    t.type === 'Entrada' ? acc + t.value : acc - t.value, 0
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-10 rounded-[2.5rem] border-l-8 border-purple-600 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <Wallet className="text-purple-400" size={20} />
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Saldo de Mana</p>
          </div>
          <p className={`text-4xl font-black tracking-tighter ${balance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="md:col-span-2 glass-card p-10 rounded-[2.5rem] flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[200px] space-y-2">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Descrição</label>
            <input value={desc} onChange={e => setDesc(e.target.value)} className="w-full bg-zinc-950/50 border border-white/5 p-4 rounded-2xl text-sm focus:border-purple-500 outline-none" placeholder="Ex: Equipamento novo" />
          </div>
          <div className="w-40 space-y-2">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Valor</label>
            <input type="number" value={val} onChange={e => setVal(e.target.value)} className="w-full bg-zinc-950/50 border border-white/5 p-4 rounded-2xl text-sm focus:border-purple-500 outline-none" placeholder="0.00" />
          </div>
          <select value={type} onChange={e => setType(e.target.value as TransactionType)} className="bg-zinc-950 border border-white/5 p-4 rounded-2xl text-sm h-[54px] cursor-pointer outline-none focus:border-purple-500">
            <option value="Entrada">Entrada</option>
            <option value="Saída">Saída</option>
          </select>
          <button onClick={handleAdd} className="bg-purple-600 p-4 rounded-2xl hover:bg-purple-500 h-[54px] w-[54px] flex items-center justify-center shadow-lg active:scale-95 transition-all">
            <Plus size={24} />
          </button>
        </div>
      </div>

      <div className="glass-card rounded-[2.5rem] overflow-hidden border border-white/5">
        <div className="p-8 border-b border-white/5 bg-zinc-900/20">
          <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest italic">Histórico de Movimentações</h4>
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-950 text-[10px] uppercase text-zinc-600 font-black">
              <tr>
                <th className="p-6">Data</th>
                <th className="p-6">Descrição</th>
                <th className="p-6">Valor</th>
                <th className="p-6 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-white/[0.02]">
                  <td className="p-6 text-xs font-mono text-zinc-500">{t.date}</td>
                  <td className="p-6 font-bold text-zinc-200">{t.description}</td>
                  <td className={`p-6 font-black ${t.type === 'Entrada' ? 'text-emerald-400' : 'text-red-400'}`}>
                    R$ {t.value.toFixed(2)}
                  </td>
                  <td className="p-6 text-center">
                    <button onClick={() => setTransactions(prev => prev.filter(x => x.id !== t.id))} className="text-zinc-700 hover:text-red-500 p-2">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Treasury;
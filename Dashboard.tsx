
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis, RadarProps } from 'recharts';
import type { UserStats, Transaction } from '../types';
import { Shield, Zap, Target, Book, Coins } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  archiveCount: number;
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, archiveCount, transactions }) => {
  const radarData = [
    { subject: 'INTEL', A: stats.attributes.intel },
    { subject: 'VIGOR', A: stats.attributes.vigor },
    { subject: 'WISDOM', A: stats.attributes.wisdom },
    { subject: 'FINANCE', A: stats.attributes.finance },
    { subject: 'CORE', A: stats.attributes.core },
  ];

  const income = transactions.filter(t => t.type === 'Entrada').reduce((acc, t) => acc + t.value, 0);
  const expense = transactions.filter(t => t.type === 'Saída').reduce((acc, t) => acc + t.value, 0);

  return (
    <div className="grid grid-cols-12 gap-8 pb-10">
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <div className="glass-card p-8 rounded-[2.5rem] border-t-4 border-purple-500 shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em]">Status</h3>
            <span className="text-xs font-mono text-purple-400 font-bold">LVL {stats.level}</span>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-[11px] font-black mb-3 uppercase tracking-tighter">
                <span className="text-zinc-400">Progresso</span>
                <span className="text-purple-400">{Math.floor((stats.xp / stats.maxXP) * 100)}%</span>
              </div>
              <div className="h-4 bg-zinc-950 rounded-full border border-white/5 overflow-hidden p-1">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-400 rounded-full transition-all duration-1000"
                  style={{ width: `${(stats.xp / stats.maxXP) * 100}%` }} 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 p-4 rounded-3xl border border-white/5">
                <p className="text-red-500 text-[10px] font-black uppercase mb-1">HP</p>
                <p className="text-2xl font-black">{stats.hp}</p>
              </div>
              <div className="bg-zinc-900/50 p-4 rounded-3xl border border-white/5">
                <p className="text-blue-500 text-[10px] font-black uppercase mb-1">STM</p>
                <p className="text-2xl font-black">{stats.stamina}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
           <div className="glass-card p-6 rounded-3xl flex items-center gap-4">
              <Book className="text-purple-400" />
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-black">Acervo</p>
                <p className="text-2xl font-black">{archiveCount} Itens</p>
              </div>
           </div>
           <div className="glass-card p-6 rounded-3xl flex items-center gap-4">
              <Coins className="text-emerald-400" />
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-black">Mana</p>
                <p className="text-2xl font-black text-emerald-400">R$ {income - expense}</p>
              </div>
           </div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-8 glass-card p-10 rounded-[3rem] min-h-[500px]">
        <h3 className="text-sm font-black text-zinc-400 uppercase tracking-[0.3em] mb-12">Análise de Rank</h3>
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#27272a" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 12, fontWeight: '900' }} />
              <Radar name="Player" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} strokeWidth={3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

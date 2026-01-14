import React, { useState, useEffect } from 'react';
import Sidebar from './src/components/Sidebar';
import Dashboard from './src/components/Dashboard';
import Treasury from './src/components/Treasury';
import Archive from './src/components/Archive';
import Academy from './src/components/Academy';
import type { UserStats, Transaction, MediaItem, LessonPlan } from './src/types';

const INITIAL_STATS: UserStats = {
  level: 1,
  xp: 0,
  maxXP: 100,
  hp: 100,
  stamina: 100,
  attributes: { intel: 10, vigor: 10, wisdom: 10, finance: 10, core: 10 }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [stats, setStats] = useState<UserStats>(() => 
    JSON.parse(localStorage.getItem('solo_stats') || JSON.stringify(INITIAL_STATS))
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() => 
    JSON.parse(localStorage.getItem('solo_transactions') || '[]')
  );
  const [archive, setArchive] = useState<MediaItem[]>(() => 
    JSON.parse(localStorage.getItem('solo_archive') || '[]')
  );
  const [lessons, setLessons] = useState<LessonPlan[]>(() => 
    JSON.parse(localStorage.getItem('solo_lessons') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('solo_stats', JSON.stringify(stats));
    localStorage.setItem('solo_transactions', JSON.stringify(transactions));
    localStorage.setItem('solo_archive', JSON.stringify(archive));
    localStorage.setItem('solo_lessons', JSON.stringify(lessons));
  }, [stats, transactions, archive, lessons]);

  const addXP = (amount: number) => {
    setStats(prev => {
      let newXP = prev.xp + amount;
      let newLevel = prev.level;
      let newMaxXP = prev.maxXP;

      while (newXP >= newMaxXP) {
        newXP -= newMaxXP;
        newLevel += 1;
        newMaxXP = Math.floor(newMaxXP * 1.5);
        prev.attributes.core += 2;
        prev.attributes.intel += 1;
      }
      return { ...prev, level: newLevel, xp: newXP, maxXP: newMaxXP };
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard stats={stats} archiveCount={archive.length} transactions={transactions} />;
      case 'treasury': return <Treasury stats={stats} transactions={transactions} setTransactions={setTransactions} onGainXP={addXP} />;
      case 'archive': return <Archive items={archive} setItems={setArchive} onGainXP={addXP} />;
      case 'academy': return <Academy lessons={lessons} setLessons={setLessons} onGainXP={addXP} />;
      default: return <Dashboard stats={stats} archiveCount={archive.length} transactions={transactions} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#09090b] text-white overflow-hidden font-sans scanline relative">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto p-8 relative z-10">
        <header className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-600 uppercase italic">
              Solo Leveling <span className="text-[10px] font-mono text-zinc-600 ml-2 border border-zinc-800 px-2 py-1 rounded not-italic">SISTEMA_OFFLINE</span>
            </h1>
            <p className="text-zinc-500 text-[10px] mt-1 font-mono uppercase tracking-[0.4em]">Protocolo de Ascensão Individual</p>
          </div>
          
          <div className="flex items-center gap-6 bg-zinc-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-xl">
            <div className="text-right">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Player Rank</p>
              <p className="text-xl font-black text-purple-400">LVL {stats.level}</p>
            </div>
            <div className="w-14 h-14 rounded-full border-2 border-purple-500/50 p-1 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
               <img 
                 src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Solo${stats.level}`} 
                 className="rounded-full w-full h-full bg-zinc-800" 
                 alt="Player Avatar"
               />
            </div>
          </div>
        </header>
        
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
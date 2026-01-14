
import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  Library, 
  GraduationCap, 
  Settings,
  Sword
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: <LayoutDashboard size={18} /> },
    { id: 'treasury', label: 'TESOURARIA', icon: <Wallet size={18} /> },
    { id: 'archive', label: 'ARQUIVO', icon: <Library size={18} /> },
    { id: 'academy', label: 'ACADEMIA', icon: <GraduationCap size={18} /> },
  ];

  return (
    <aside className="w-64 min-w-64 border-r border-zinc-800 bg-[#0c0c0e] flex flex-col p-6 space-y-8 z-20">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-600 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          <Sword size={20} className="text-white" />
        </div>
        <span className="font-black text-lg tracking-widest text-white italic">SOLO</span>
      </div>

      <nav className="flex-1 space-y-1">
        <p className="text-[10px] font-black text-zinc-600 tracking-[0.2em] mb-4 uppercase">Módulos</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
              activeTab === item.id 
                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.05)]' 
                : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
            }`}
          >
            <span className={`${activeTab === item.id ? 'text-purple-400' : 'text-zinc-600 group-hover:text-zinc-400'}`}>
              {item.icon}
            </span>
            <span className="text-[11px] font-black tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-zinc-800">
        <button className="w-full flex items-center gap-4 px-4 py-3 text-zinc-600 hover:text-zinc-200 transition-colors group">
          <Settings size={18} className="group-hover:rotate-90 transition-transform" />
          <span className="text-[11px] font-black tracking-tight uppercase">Sistema</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

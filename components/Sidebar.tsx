
import React from 'react';
import { LayoutDashboard, BookOpen, Timer, Users, FlaskConical, Trophy } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'learn', label: 'Aprender', icon: BookOpen },
    { id: 'practice', label: 'Praticar', icon: Timer },
    { id: 'community', label: 'Comunidade', icon: Users },
    { id: 'lab', label: 'Laboratório', icon: FlaskConical },
    { id: 'achievements', label: 'Conquistas', icon: Trophy },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-800 p-2 flex justify-around md:relative md:w-64 md:h-full md:flex-col md:justify-start md:border-t-0 md:border-r md:p-4 z-50">
      <div className="hidden md:flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <span className="font-bold text-white">M</span>
        </div>
        <h1 className="text-xl font-bold font-display tracking-tight text-white">MusicGenius</h1>
      </div>

      <div className="flex w-full justify-around md:flex-col md:gap-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col md:flex-row items-center gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all ${
              activeTab === item.id
                ? 'bg-indigo-600/10 text-indigo-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <item.icon size={22} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Sidebar;

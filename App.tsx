
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AdaptiveLearning from './components/AdaptiveLearning';
import PracticeAssistant from './components/PracticeAssistant';
import MusicLab from './components/MusicLab';
import { UserProfile } from './types';
import { Search, Bell, User } from 'lucide-react';

const initialProfile: UserProfile = {
  name: "Eduardo",
  level: "Intermediário",
  instrument: "Guitarra",
  streak: 12,
  totalPracticeTime: 2840,
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile] = useState<UserProfile>(initialProfile);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard profile={profile} />;
      case 'learn':
        return <AdaptiveLearning />;
      case 'practice':
        return <PracticeAssistant />;
      case 'lab':
        return <MusicLab />;
      case 'community':
        return (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-slate-800/50 rounded-[40px] border border-slate-700 border-dashed">
            <h3 className="text-2xl font-bold text-white mb-2">Comunidade em Breve</h3>
            <p className="text-slate-400 max-w-md">Estamos construindo um ambiente seguro para colaboração, feedbacks entre pares e jam sessions virtuais.</p>
          </div>
        );
      default:
        return <Dashboard profile={profile} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          <header className="flex items-center justify-between mb-8">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar teoria, escalas ou técnicas..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-3 ml-auto">
              <button className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
              </button>
              <button className="flex items-center gap-3 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white">
                  E
                </div>
                <div className="hidden md:block pr-4 text-left">
                  <p className="text-xs font-bold text-white leading-none mb-1">{profile.name}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">{profile.level}</p>
                </div>
              </button>
            </div>
          </header>

          <div className="min-h-[80vh]">
            {renderContent()}
          </div>

          <footer className="mt-24 pt-8 border-t border-slate-800 text-center pb-8 md:pb-12">
            <p className="text-slate-500 text-sm">
              Music Genius Academy — Domine música com ciência, não com dinheiro.
            </p>
            <div className="flex justify-center gap-6 mt-4">
              <a href="#" className="text-xs text-slate-600 hover:text-indigo-400 uppercase tracking-widest font-bold">Open Source</a>
              <a href="#" className="text-xs text-slate-600 hover:text-indigo-400 uppercase tracking-widest font-bold">Ética</a>
              <a href="#" className="text-xs text-slate-600 hover:text-indigo-400 uppercase tracking-widest font-bold">Contribua</a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;

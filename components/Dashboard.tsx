
import React from 'react';
import { UserProfile } from '../types';
import { Flame, Clock, Target, Star } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Seg', min: 20 },
  { name: 'Ter', min: 45 },
  { name: 'Qua', min: 30 },
  { name: 'Qui', min: 60 },
  { name: 'Sex', min: 40 },
  { name: 'Sáb', min: 90 },
  { name: 'Dom', min: 50 },
];

const Dashboard: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Olá, {profile.name}! 👋</h2>
          <p className="text-slate-400">Pronto para sua prática deliberada de hoje?</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-3 border border-slate-700">
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <Flame className="text-orange-500" size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Streak</p>
              <p className="text-xl font-bold text-white">{profile.streak} Dias</p>
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-500/20">
          <Clock className="mb-4 opacity-80" />
          <h3 className="text-sm font-medium opacity-80 mb-1">Total de Prática</h3>
          <p className="text-3xl font-bold">{Math.floor(profile.totalPracticeTime / 60)}h {profile.totalPracticeTime % 60}m</p>
          <div className="mt-4 h-1.5 w-full bg-indigo-400/30 rounded-full overflow-hidden">
            <div className="h-full bg-white w-3/4 rounded-full"></div>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
          <Target className="mb-4 text-emerald-400" />
          <h3 className="text-sm font-medium text-slate-400 mb-1">Próxima Meta</h3>
          <p className="text-2xl font-bold text-white">Dominar Escala Pentatônica</p>
          <p className="text-xs text-slate-500 mt-2">75% concluído</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
          <Star className="mb-4 text-amber-400" />
          <h3 className="text-sm font-medium text-slate-400 mb-1">Nível Atual</h3>
          <p className="text-2xl font-bold text-white">{profile.level}</p>
          <p className="text-xs text-slate-500 mt-2">Instrumento: {profile.instrument}</p>
        </div>
      </section>

      <section className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700">
        <h3 className="text-xl font-bold mb-6 text-white">Atividade da Semana</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
              <Tooltip 
                contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff'}}
                itemStyle={{color: '#818cf8'}}
              />
              <Area type="monotone" dataKey="min" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorMin)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

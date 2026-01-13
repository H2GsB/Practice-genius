
import React from 'react';
import { FlaskConical, Brain, Activity, Zap } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const cognitiveData = [
  { subject: 'Memória Muscular', A: 120, full: 150 },
  { subject: 'Audição Relativa', A: 98, full: 150 },
  { subject: 'Sincronia Rítmica', A: 86, full: 150 },
  { subject: 'Teoria Musical', A: 99, full: 150 },
  { subject: 'Improvisação', A: 85, full: 150 },
  { subject: 'Leitura', A: 65, full: 150 },
];

const MusicLab: React.FC = () => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="p-4 bg-violet-600 rounded-3xl text-white">
          <FlaskConical size={32} />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Laboratório de Ciência</h2>
          <p className="text-slate-400">Entenda como seu cérebro processa a música através de dados reais.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 p-8 rounded-[40px] border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Brain className="text-indigo-400" />
            Perfil Cognitivo Musical
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={cognitiveData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 12}} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="Domínio"
                  dataKey="A"
                  stroke="#818cf8"
                  fill="#818cf8"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-slate-500 mt-4 leading-relaxed text-center">
            Este gráfico mostra seu desenvolvimento baseado em análise de performance em tempo real.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 flex items-center gap-6">
            <div className="p-4 bg-orange-500/10 rounded-2xl">
              <Activity className="text-orange-500" />
            </div>
            <div>
              <h4 className="text-white font-bold">Plasticidade Neural</h4>
              <p className="text-slate-400 text-sm">Seu cérebro está criando novas conexões no córtex motor.</p>
              <div className="mt-2 text-orange-500 font-bold text-xs uppercase tracking-widest">+15% este mês</div>
            </div>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 flex items-center gap-6">
            <div className="p-4 bg-cyan-500/10 rounded-2xl">
              <Zap className="text-cyan-500" />
            </div>
            <div>
              <h4 className="text-white font-bold">Foco & Flow</h4>
              <p className="text-slate-400 text-sm">Tempo médio em estado de concentração profunda.</p>
              <div className="mt-2 text-cyan-500 font-bold text-xs uppercase tracking-widest">42 min / sessão</div>
            </div>
          </div>

          <div className="bg-indigo-600/10 p-8 rounded-[40px] border border-indigo-500/20">
            <h4 className="text-white font-bold mb-3 italic">"A prática não faz a perfeição, a prática faz a permanência."</h4>
            <p className="text-indigo-200/60 text-sm leading-relaxed">
              Estudos recentes em neurociência mostram que períodos curtos de prática intensa (Micro-learning) são 40% mais eficazes para a memória muscular do que maratonas de estudo exaustivas.
            </p>
            <button className="mt-4 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest">
              Ler artigo completo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicLab;

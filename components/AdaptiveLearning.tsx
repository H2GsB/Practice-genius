
import React, { useState, useEffect } from 'react';
import { getLearningRecommendation } from '../services/geminiService';
import { Loader2, CheckCircle2, Circle, BrainCircuit, ChevronRight } from 'lucide-react';

const AdaptiveLearning: React.FC = () => {
  const [recommendation, setRecommendation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPath = async () => {
      const data = await getLearningRecommendation('Violão/Guitarra', 'Intermediário', 'Jazz e Improvisação');
      setRecommendation(data);
      setLoading(false);
    };
    fetchPath();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-indigo-500 mb-4" size={48} />
        <p className="text-slate-400 animate-pulse">Consultando neurociência aplicada...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 md:p-12 rounded-[40px] text-white">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit size={20} />
            <span className="text-sm font-bold uppercase tracking-widest opacity-80">Plano IA Personalizado</span>
          </div>
          <h2 className="text-4xl font-black mb-4 leading-tight">{recommendation?.planName || "Caminho de Aprendizagem"}</h2>
          <p className="text-indigo-100 text-lg">Seu plano foi gerado com base em princípios de repetição espaçada e carga cognitiva otimizada.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-white mb-6">Módulos Sugeridos</h3>
          {recommendation?.modules?.map((module: any, idx: number) => (
            <div 
              key={idx}
              className="group bg-slate-800 p-6 rounded-3xl border border-slate-700 hover:border-indigo-500/50 transition-all cursor-pointer flex items-start gap-5"
            >
              <div className="mt-1">
                {idx === 0 ? (
                  <Circle className="text-indigo-500 animate-pulse" size={24} />
                ) : (
                  <Circle className="text-slate-600" size={24} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{module.title}</h4>
                  <span className="text-xs font-bold text-slate-500 bg-slate-900 px-3 py-1 rounded-full">{module.duration}</span>
                </div>
                <p className="text-slate-400 text-sm mb-4">{module.description}</p>
                <div className="bg-indigo-500/10 p-4 rounded-2xl border border-indigo-500/20">
                  <p className="text-xs italic text-indigo-300">
                    <span className="font-bold uppercase not-italic mr-2">Fato Científico:</span>
                    {module.scienceFact}
                  </p>
                </div>
              </div>
              <ChevronRight className="text-slate-600 group-hover:translate-x-1 transition-transform" />
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">Seu Progresso de IA</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between text-xs">
                <div className="text-slate-400 font-bold uppercase">Nível de Domínio</div>
                <div className="text-indigo-400 font-bold">12%</div>
              </div>
              <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-slate-700">
                <div style={{ width: "12%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-1000"></div>
              </div>
            </div>
            <p className="text-sm text-slate-500">Mantenha a consistência para que o algoritmo ajuste a dificuldade automaticamente.</p>
          </div>

          <div className="bg-emerald-500/10 p-6 rounded-3xl border border-emerald-500/20">
            <h4 className="font-bold text-emerald-400 mb-2 flex items-center gap-2">
              <CheckCircle2 size={18} />
              Recomendação do Dia
            </h4>
            <p className="text-emerald-100/70 text-sm">Aqueça por 5 minutos com exercícios de independência de dedos antes de iniciar o Módulo 1.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdaptiveLearning;

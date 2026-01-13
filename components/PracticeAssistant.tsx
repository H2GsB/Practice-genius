
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Music, Timer as TimerIcon } from 'lucide-react';

const PracticeAssistant: React.FC = () => {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(25 * 60); // 25 minutes
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Metronome Sound Logic
  const playClick = () => {
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtxRef.current.currentTime);
    gain.gain.setValueAtTime(0.1, audioCtxRef.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(audioCtxRef.current.destination);
    osc.start();
    osc.stop(audioCtxRef.current.currentTime + 0.1);
  };

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(playClick, (60 / bpm) * 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, bpm]);

  // Timer Logic
  useEffect(() => {
    let interval: any;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
      alert("Tempo de prática concluído! Hora de uma pausa.");
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-800 p-8 rounded-[40px] border border-slate-700 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-indigo-500/20 rounded-2xl">
            <TimerIcon className="text-indigo-400" size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white">Metrônomo Inteligente</h3>
        </div>

        <div className="flex flex-col items-center justify-center space-y-12">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className={`absolute inset-0 rounded-full border-4 border-indigo-500/20 transition-all duration-300 ${isPlaying ? 'scale-110 opacity-0 animate-ping' : ''}`}></div>
            <div className="text-6xl font-black text-white">{bpm}</div>
            <div className="absolute -bottom-4 text-xs font-bold text-indigo-400 uppercase tracking-widest">BPM</div>
          </div>

          <div className="w-full space-y-4">
            <input 
              type="range" 
              min="40" 
              max="240" 
              value={bpm} 
              onChange={(e) => setBpm(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-xs text-slate-500 font-bold">
              <span>Lento</span>
              <span>Moderato</span>
              <span>Presto</span>
            </div>
          </div>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg ${
              isPlaying ? 'bg-red-500 shadow-red-500/40' : 'bg-indigo-600 shadow-indigo-500/40'
            }`}
          >
            {isPlaying ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-slate-800 p-8 rounded-[40px] border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-rose-500/20 rounded-2xl">
              <TimerIcon className="text-rose-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Pomodoro Musical</h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-7xl font-mono text-white mb-6 tracking-tighter">{formatTime(timer)}</div>
            <div className="flex gap-4">
              <button 
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="px-8 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl transition-all"
              >
                {isTimerRunning ? 'Pausar' : 'Começar'}
              </button>
              <button 
                onClick={() => {setTimer(25*60); setIsTimerRunning(false)}}
                className="p-3 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl transition-all"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-indigo-900/40 p-8 rounded-[40px] border border-indigo-500/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
            <Music size={120} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Backing Track Gerada</h3>
          <p className="text-indigo-200/70 text-sm mb-6 leading-relaxed">Nossa IA está criando uma trilha de Blues em A Menor para sua sessão de improviso...</p>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-indigo-900 font-bold rounded-2xl hover:scale-105 transition-transform">
            <Play size={20} fill="currentColor" />
            Ouvir Agora
          </button>
        </div>
      </div>
    </div>
  );
};

export default PracticeAssistant;

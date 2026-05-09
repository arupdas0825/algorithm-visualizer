import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Activity, Zap } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { bubbleSort } from '../algorithms/sorting/bubble';
import { quickSort } from '../algorithms/sorting/quick';
import { mergeSort } from '../algorithms/sorting/merge';
import { insertionSort } from '../algorithms/sorting/insertion';
import { selectionSort } from '../algorithms/sorting/selection';
import clsx from 'clsx';

const ALGORITHMS = {
  bubble: bubbleSort,
  quick: quickSort,
  merge: mergeSort,
  insertion: insertionSort,
  selection: selectionSort,
};

export default function ComparisonMode() {
  const [algo1, setAlgo1] = useState('quick');
  const [algo2, setAlgo2] = useState('bubble');
  const [array1, setArray1] = useState([]);
  const [array2, setArray2] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stats1, setStats1] = useState({ swaps: 0, compares: 0 });
  const [stats2, setStats2] = useState({ swaps: 0, compares: 0 });
  
  const arraySize = 30;

  const resetArrays = () => {
    const newArr = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) + 1);
    setArray1([...newArr]);
    setArray2([...newArr]);
    setStats1({ swaps: 0, compares: 0 });
    setStats2({ swaps: 0, compares: 0 });
    setIsPlaying(false);
  };

  useEffect(() => {
    resetArrays();
  }, []);

  const runComparison = async () => {
    if (isPlaying) return;
    setIsPlaying(true);

    const gen1 = ALGORITHMS[algo1]([...array1]);
    const gen2 = ALGORITHMS[algo2]([...array2]);

    let done1 = false;
    let done2 = false;

    while (!done1 || !done2) {
      if (!done1) {
        const res1 = gen1.next();
        if (res1.done) {
          done1 = true;
        } else {
          setArray1(res1.value.array);
          if (res1.value.type === 'swap') setStats1(s => ({ ...s, swaps: s.swaps + 1 }));
          if (res1.value.type === 'compare') setStats1(s => ({ ...s, compares: s.compares + 1 }));
        }
      }

      if (!done2) {
        const res2 = gen2.next();
        if (res2.done) {
          done2 = true;
        } else {
          setArray2(res2.value.array);
          if (res2.value.type === 'swap') setStats2(s => ({ ...s, swaps: s.swaps + 1 }));
          if (res2.value.type === 'compare') setStats2(s => ({ ...s, compares: s.compares + 1 }));
        }
      }

      await new Promise(r => setTimeout(r, 20));
    }

    setIsPlaying(false);
  };

  const Visualizer = ({ array, algo, stats, color, title }) => (
    <div className="flex-1 glass-panel p-8 rounded-[2.5rem] flex flex-col gap-6 border border-white/5 relative overflow-hidden bg-white/[0.02]">
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${color} opacity-[0.03] blur-[100px] rounded-full`} />
      
      <div className="flex flex-col gap-1 relative z-10">
        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">{title}</span>
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-display font-black capitalize text-white">{algo} Engine</h3>
          <div className="flex gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black text-white/20 uppercase tracking-tighter">Comparisons</span>
              <span className="text-sm font-mono font-bold text-primary">{stats.compares}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black text-white/20 uppercase tracking-tighter">Mutations</span>
              <span className="text-sm font-mono font-bold text-secondary">{stats.swaps}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-end justify-center gap-1.5 min-h-[300px] px-4 relative z-10">
        {array.map((val, i) => (
          <motion.div 
            layout
            key={i} 
            className={clsx(
              "flex-1 rounded-full transition-all duration-300 shadow-lg",
              color.includes('primary') ? "bg-gradient-to-t from-primary/40 to-primary" : "bg-gradient-to-t from-secondary/40 to-secondary"
            )}
            style={{ height: `${val}%` }}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-7xl mx-auto w-full min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-secondary">
            <Zap size={18} className="fill-secondary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Execution Battleground</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            Algorithm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Comparison</span>
          </h1>
        </div>
      </header>

      <div className="flex-1 flex gap-8 flex-col lg:flex-row px-6 mb-48">
        <Visualizer array={array1} algo={algo1} stats={stats1} color="from-primary to-indigo-600" title="Primary Core" />
        <div className="hidden lg:flex items-center justify-center">
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          <div className="px-4 font-display font-black text-white/10 text-4xl">VS</div>
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </div>
        <Visualizer array={array2} algo={algo2} stats={stats2} color="from-secondary to-pink-600" title="Secondary Core" />
      </div>

      {/* Battle Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Algo 1 Selection */}
            <div className="flex-1 w-full flex flex-col gap-2">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest pl-2">Subject Alpha</span>
              <select 
                value={algo1} 
                onChange={e => setAlgo1(e.target.value)} 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary/50 font-bold text-sm appearance-none cursor-pointer"
              >
                {Object.keys(ALGORITHMS).map(a => <option key={a} value={a} className="bg-surface">{a.toUpperCase()} SORT</option>)}
              </select>
            </div>

            <div className="font-display font-black text-primary text-xl">X</div>

            {/* Algo 2 Selection */}
            <div className="flex-1 w-full flex flex-col gap-2">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest pl-2">Subject Omega</span>
              <select 
                value={algo2} 
                onChange={e => setAlgo2(e.target.value)} 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-secondary/50 font-bold text-sm appearance-none cursor-pointer"
              >
                {Object.keys(ALGORITHMS).map(a => <option key={a} value={a} className="bg-surface">{a.toUpperCase()} SORT</option>)}
              </select>
            </div>

            {/* Battle Actions */}
            <div className="flex items-center gap-4 pl-0 lg:pl-8 lg:border-l border-white/10">
              <NeonButton 
                onClick={runComparison} 
                disabled={isPlaying} 
                className="!px-10 h-16 rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-3 font-black text-[11px] uppercase tracking-[0.2em]"
              >
                <Play size={18} fill="currentColor" /> Initiate Battle
              </NeonButton>
              <NeonButton 
                onClick={resetArrays} 
                variant="outline" 
                className="!w-16 !h-16 rounded-2xl border-white/5 hover:text-primary transition-all"
              >
                <RotateCcw size={22} />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

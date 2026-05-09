import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Cpu, Zap, Activity, Info, BarChart3, Database } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import clsx from 'clsx';

export default function DPVisualizer() {
  const [dpType, setDpType] = useState('knapsack');
  const [capacity, setCapacity] = useState(5);
  const [fibN, setFibN] = useState(6);
  
  const items = [
    { w: 2, v: 3 },
    { w: 3, v: 4 },
    { w: 4, v: 5 },
    { w: 5, v: 8 }
  ];

  const generateKnapsackTable = () => {
    const table = Array(items.length + 1).fill(0).map(() => Array(capacity + 1).fill(0));
    for (let i = 1; i <= items.length; i++) {
      for (let w = 1; w <= capacity; w++) {
        if (items[i-1].w <= w) {
          table[i][w] = Math.max(items[i-1].v + table[i-1][w-items[i-1].w], table[i-1][w]);
        } else {
          table[i][w] = table[i-1][w];
        }
      }
    }
    return table;
  };

  const fib = (n) => {
    const res = [0, 1];
    for (let i = 2; i <= n; i++) res[i] = res[i - 1] + res[i - 2];
    return res;
  };

  const knapsackTable = generateKnapsackTable();
  const fibSequence = fib(fibN);

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-7xl mx-auto w-full min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_hsl(var(--primary))]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Optimization Core</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            Dynamic <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Programming</span>
          </h1>
        </div>

        <GlassCard className="!p-4 py-3 flex items-center gap-6 border-white/5 bg-white/[0.02]">
          <div className="flex flex-col">
            <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Methodology</span>
            <span className="text-base text-primary font-mono font-bold">{dpType === 'knapsack' ? 'Tabulation' : 'Memoization'}</span>
          </div>
          <div className="w-[1px] h-10 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">State Space</span>
            <span className="text-base text-secondary font-mono font-bold">O({dpType === 'knapsack' ? 'N*W' : 'N'})</span>
          </div>
        </GlassCard>
      </header>

      <div className="flex-1 flex flex-col gap-8 px-6 mb-48">
        <div className="flex-1 min-h-[500px] relative glass-panel border-white/10 rounded-[3rem] overflow-hidden bg-black/40 p-8 flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 blur-3xl opacity-20 pointer-events-none" />
          
          {dpType === 'knapsack' ? (
            <div className="w-full h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-black text-white flex items-center gap-3">
                  <Database size={20} className="text-primary" />
                  Optimal State Matrix
                </h3>
              </div>
              <div className="flex-1 flex items-center justify-center overflow-auto scrollbar-hide">
                <div className="grid gap-2 p-4 bg-white/[0.02] border border-white/5 rounded-[2rem] shadow-2xl">
                  <div className="flex gap-2">
                    <div className="w-12 h-12 flex items-center justify-center text-[10px] font-black text-white/20 bg-white/5 rounded-xl uppercase">W/i</div>
                    {Array.from({length: capacity + 1}).map((_, w) => (
                      <div key={w} className="w-12 h-12 flex items-center justify-center text-xs font-black text-primary bg-primary/10 rounded-xl">{w}</div>
                    ))}
                  </div>
                  {knapsackTable.map((row, i) => (
                    <div key={i} className="flex gap-2">
                      <div className="w-12 h-12 flex items-center justify-center text-xs font-black text-secondary bg-secondary/10 rounded-xl">{i}</div>
                      {row.map((val, w) => (
                        <motion.div 
                          key={w}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (i * capacity + w) * 0.01 }}
                          className={clsx(
                            "w-12 h-12 flex items-center justify-center text-sm font-bold rounded-xl border transition-all duration-500 shadow-lg",
                            i === items.length && w === capacity ? "bg-primary border-primary text-white shadow-primary/20 scale-105" : "bg-white/5 border-white/5 text-white/70"
                          )}
                        >
                          {val}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-black text-white flex items-center gap-3">
                  <BarChart3 size={20} className="text-secondary" />
                  Sequence Reconstitution
                </h3>
              </div>
              <div className="flex-1 flex items-center justify-center gap-4 flex-wrap max-w-4xl mx-auto">
                <AnimatePresence>
                  {fibSequence.map((val, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="flex flex-col items-center gap-4 p-4 bg-white/[0.02] border border-white/10 rounded-3xl min-w-[100px] group hover:border-secondary/50 transition-all duration-500 shadow-xl"
                    >
                      <div className="text-[10px] font-black text-white/30 uppercase tracking-widest">Index {i}</div>
                      <div className="text-3xl font-display font-black text-white group-hover:text-secondary transition-colors">
                        {val}
                      </div>
                      {i > 1 && (
                        <div className="text-[9px] text-secondary/40 font-black uppercase bg-secondary/5 px-2 py-1 rounded-lg">
                           {fibSequence[i-2]} + {fibSequence[i-1]}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* Insight Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard className="bg-primary/5 border-primary/10 p-6 rounded-[2.5rem]">
            <h4 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <Cpu size={16} /> Sub-problem Integrity
            </h4>
            <p className="text-white/60 text-sm leading-relaxed font-medium">
              DP algorithms break down complex problems into overlapping sub-problems. Each state in the matrix represents the optimal solution to a smaller instance of the global objective.
            </p>
          </GlassCard>
          <GlassCard className="bg-secondary/5 border-secondary/10 p-6 rounded-[2.5rem]">
            <h4 className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <Zap size={16} /> Computational Gain
            </h4>
            <p className="text-white/60 text-sm leading-relaxed font-medium">
              By utilizing {dpType === 'knapsack' ? 'Tabulation' : 'Memoization'}, we reduce exponential time complexities to polynomial, drastically improving execution efficiency in high-dimensional spaces.
            </p>
          </GlassCard>
        </div>
      </div>

      {/* Premium Floating Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Logic Type Toggle */}
            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 w-full lg:w-auto">
              {[
                { id: 'knapsack', label: '0/1 Knapsack', icon: Database },
                { id: 'fibonacci', label: 'Fibonacci Sequence', icon: BarChart3 }
              ].map(t => (
                <button 
                  key={t.id}
                  onClick={() => setDpType(t.id)}
                  className={clsx(
                    "flex-1 px-6 h-14 flex items-center justify-center gap-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest",
                    dpType === t.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-white/40 hover:bg-white/10"
                  )}
                >
                  <t.icon size={18} />
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Config Area */}
            <div className="flex-1 w-full flex flex-col gap-3">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">
                  {dpType === 'knapsack' ? 'Storage Capacity' : 'Target Recurrence'}
                </label>
                <span className="text-xs font-black text-primary">
                  {dpType === 'knapsack' ? capacity : fibN} Units
                </span>
              </div>
              <div className="relative pt-2">
                <input 
                  type="range" 
                  min={dpType === 'knapsack' ? "3" : "2"} 
                  max={dpType === 'knapsack' ? "8" : "12"} 
                  value={dpType === 'knapsack' ? capacity : fibN} 
                  onChange={(e) => dpType === 'knapsack' ? setCapacity(Number(e.target.value)) : setFibN(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>

            {/* Global Reset */}
            <div className="flex items-center gap-4 pl-0 lg:pl-8 lg:border-l border-white/10">
              <NeonButton 
                onClick={() => { setCapacity(5); setFibN(6); }} 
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

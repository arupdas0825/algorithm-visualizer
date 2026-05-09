import { motion } from 'framer-motion';
import { useSortingVisualizer } from '../hooks/useSortingVisualizer';
import { Play, Pause, RotateCcw, FastForward, Info, Zap, Activity } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import clsx from 'clsx';

export default function SortingVisualizer() {
  const {
    array, size, speed, algorithm, isPlaying,
    setSize, setSpeed, setAlgorithm,
    generateArray, play, pause, step,
    activeIndices, lockedIndices, pivotIndex, type
  } = useSortingVisualizer();

  const maxVal = Math.max(...array, 1);

  const algorithmInfo = {
    quick: { title: 'Quick Sort', complexity: 'O(n log n)', space: 'O(log n)' },
    merge: { title: 'Merge Sort', complexity: 'O(n log n)', space: 'O(n)' },
    heap: { title: 'Heap Sort', complexity: 'O(n log n)', space: 'O(1)' },
    insertion: { title: 'Insertion Sort', complexity: 'O(n²)', space: 'O(1)' },
    selection: { title: 'Selection Sort', complexity: 'O(n²)', space: 'O(1)' },
    bubble: { title: 'Bubble Sort', complexity: 'O(n²)', space: 'O(1)' },
  };

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-7xl mx-auto w-full min-h-screen">
      {/* Premium Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_hsl(var(--primary))]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Visualization Engine</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            {algorithmInfo[algorithm].title}
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <GlassCard className="!p-4 py-3 flex items-center gap-6 border-white/5 bg-white/[0.02]">
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Complexity</span>
              <span className="text-base text-primary font-mono font-bold">{algorithmInfo[algorithm].complexity}</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Space</span>
              <span className="text-base text-secondary font-mono font-bold">{algorithmInfo[algorithm].space}</span>
            </div>
          </GlassCard>
        </div>
      </header>      {/* Visualization Canvas */}
      <div className="flex-1 flex flex-col gap-6 px-4 min-h-[500px]">
        <GlassCard className="flex-1 relative flex items-end justify-center p-8 bg-black/20 border-white/5 overflow-hidden">
          {/* Subtler background glow for performance */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none" />
          
          <div className="w-full h-[400px] flex items-end justify-center gap-[1px] sm:gap-1 lg:gap-2 relative z-10">
            {array.map((value, index) => {
              let barColor = "from-primary/40 to-primary";
              let glowColor = "shadow-[0_0_15px_rgba(var(--primary),0.3)]";
              let isSpecial = false;
              
              if (lockedIndices.has(index)) {
                barColor = "from-success/60 to-success";
                glowColor = "shadow-[0_0_20px_rgba(var(--success),0.4)]";
                isSpecial = true;
              } else if (index === pivotIndex) {
                barColor = "from-warning/60 to-warning";
                glowColor = "shadow-[0_0_20px_rgba(var(--warning),0.4)]";
                isSpecial = true;
              } else if (activeIndices.includes(index)) {
                const isSwap = type === 'swap';
                barColor = isSwap ? "from-error/60 to-error" : "from-secondary/60 to-secondary";
                glowColor = isSwap ? "shadow-[0_0_20px_rgba(var(--error),0.4)]" : "shadow-[0_0_20px_rgba(var(--secondary),0.4)]";
                isSpecial = true;
              }

              return (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className={clsx(
                    "rounded-full relative transition-all duration-300",
                    "bg-gradient-to-t",
                    barColor
                  )}
                  style={{
                    height: `${(value / maxVal) * 100}%`,
                    width: `${Math.max(100 / size, 0.5)}%`,
                    minWidth: size > 100 ? '1px' : size > 50 ? '3px' : '6px',
                    boxShadow: isSpecial ? glowColor : 'none'
                  }}
                >
                  {isSpecial && (
                    <div className="absolute inset-x-0 -top-1.5 h-1.5 bg-white/40 rounded-full blur-[2px] z-20" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
>

        {/* AI Insight Dock */}
        <div className="max-w-3xl mx-auto w-full">
          <GlassCard className="border-primary/10 bg-primary/5 py-4 px-6 rounded-[2rem]">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 animate-pulse shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                <Activity size={24} />
              </div>
              <div className="flex-1">
                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Neural Insight</h4>
                <p className="text-white/70 text-sm leading-relaxed font-medium">
                  {type === '' && 'Engine initialized. Configure parameters and execute visualization.'}
                  {type === 'compare' && `Evaluating structural order: Comparing index ${activeIndices[0]} and ${activeIndices[1]}.`}
                  {type === 'swap' && `Inversion detected. Reorganizing sub-array to maintain sorting invariant.`}
                  {type === 'pivot' && `Pivot point selected at index ${pivotIndex}. Partitioning the workspace.`}
                  {type === 'lock' && `Structural integrity confirmed. Sub-array is now mathematically sorted.`}
                  {type === 'done' && 'Sequence is now strictly monotonic. Sorting process completed.'}
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Clean Floating Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Algorithm & Sliders Group */}
            <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-1">Algorithm</label>
                <select 
                  value={algorithm} 
                  onChange={(e) => setAlgorithm(e.target.value)}
                  disabled={isPlaying}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none font-bold text-sm cursor-pointer disabled:opacity-50 appearance-none hover:bg-white/10 transition-colors"
                >
                  <option value="quick">Quick Sort</option>
                  <option value="merge">Merge Sort</option>
                  <option value="heap">Heap Sort</option>
                  <option value="insertion">Insertion Sort</option>
                  <option value="selection">Selection Sort</option>
                  <option value="bubble">Bubble Sort</option>
                </select>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">Density</label>
                  <span className="text-xs font-black text-primary">{size} Elements</span>
                </div>
                <div className="relative pt-2">
                  <input 
                    type="range" min="10" max="200" 
                    value={size} onChange={(e) => setSize(Number(e.target.value))}
                    disabled={isPlaying}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">Temporal Scale</label>
                  <span className="text-xs font-black text-secondary">{speed}% Speed</span>
                </div>
                <div className="relative pt-2">
                  <input 
                    type="range" min="1" max="100" 
                    value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary"
                  />
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-4 w-full lg:w-auto pl-0 lg:pl-8 lg:border-l border-white/10">
              <NeonButton 
                onClick={generateArray} 
                variant="outline" 
                className="flex-1 lg:flex-none !w-16 !h-16 rounded-2xl border-white/5 hover:border-white/20 transition-all"
              >
                <RotateCcw size={22} />
              </NeonButton>
              <NeonButton 
                onClick={isPlaying ? pause : play} 
                className="flex-[2] lg:flex-none min-w-[180px] !h-16 rounded-2xl shadow-xl shadow-primary/20"
              >
                {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
                <span className="font-black text-sm uppercase tracking-widest ml-2">{isPlaying ? 'Halt Engine' : 'Initialize'}</span>
              </NeonButton>
              <NeonButton 
                onClick={step} 
                variant="outline" 
                disabled={isPlaying}
                className="flex-1 lg:flex-none !w-16 !h-16 rounded-2xl border-white/5 disabled:opacity-20"
              >
                <FastForward size={22} />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}


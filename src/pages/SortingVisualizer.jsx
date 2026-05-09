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
    <div className="flex flex-col h-full gap-8 pb-32 lg:pb-0">
      {/* Header with Algorithm Info */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Activity size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Real-time Visualization</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
            {algorithmInfo[algorithm].title}
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <GlassCard className="!p-3 flex items-center gap-4 border-primary/20">
            <div className="flex flex-col">
              <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Complexity</span>
              <span className="text-sm text-primary font-mono font-bold">{algorithmInfo[algorithm].complexity}</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Space</span>
              <span className="text-sm text-secondary font-mono font-bold">{algorithmInfo[algorithm].space}</span>
            </div>
          </GlassCard>
        </div>
      </header>

      {/* Main Visualizer Area */}
      <div className="flex-1 min-h-[400px] flex flex-col gap-6">
        <GlassCard className="flex-1 flex flex-col justify-end !p-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10 w-full h-full flex items-end justify-center gap-[2px] sm:gap-1 lg:gap-2">
            {array.map((value, index) => {
              let barColor = "from-primary/20 to-primary/60";
              let isSpecial = false;
              
              if (lockedIndices.has(index)) {
                barColor = "from-success/40 to-success";
                isSpecial = true;
              } else if (index === pivotIndex) {
                barColor = "from-warning/40 to-warning";
                isSpecial = true;
              } else if (activeIndices.includes(index)) {
                barColor = type === 'swap' ? "from-error/40 to-error" : "from-secondary/40 to-secondary";
                isSpecial = true;
              }

              return (
                <motion.div
                  key={index}
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className={clsx(
                    "rounded-full relative flex items-start justify-center transition-all duration-300",
                    "bg-gradient-to-t shadow-2xl",
                    barColor
                  )}
                  style={{
                    height: `${(value / maxVal) * 100}%`,
                    width: `${100 / size}%`,
                    minWidth: size > 50 ? '2px' : '4px'
                  }}
                >
                  {isSpecial && (
                    <div className="absolute inset-x-0 -top-1 h-1 bg-white rounded-full blur-sm shadow-[0_0_10px_white]" />
                  )}
                  {size <= 25 && (
                    <span className="absolute -top-7 text-[10px] font-mono font-bold text-muted">{value}</span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        {/* AI Insight Panel - Horizontal for Mobile */}
        <GlassCard className="border-secondary/20 bg-secondary/5 overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center flex-shrink-0 animate-pulse">
              <Zap size={24} fill="currentColor" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h4 className="font-display font-bold text-white text-lg">AI Assistant</h4>
              <p className="text-muted text-sm leading-relaxed">
                {type === '' && 'Ready to visualize. Configure the parameters below and hit play.'}
                {type === 'compare' && `Evaluating structural order: Comparing index ${activeIndices[0]} and ${activeIndices[1]}.`}
                {type === 'swap' && `Inversion detected. Swapping elements to maintain sorting invariant.`}
                {type === 'pivot' && `Pivot point selected at index ${pivotIndex}. Partitioning the workspace.`}
                {type === 'lock' && `Structural integrity confirmed. Sub-array is now mathematically sorted.`}
                {type === 'done' && 'Sequence is now strictly monotonic. Sorting process completed successfully.'}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Control Panel - Sticky for Mobile */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl lg:relative lg:bottom-0 lg:left-0 lg:translate-x-0 lg:w-full">
        <GlassCard className="!p-4 lg:!p-6 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {/* Algorithm Selector */}
            <div className="flex-1 w-full lg:w-auto">
              <div className="flex items-center gap-2 mb-2 px-1 text-muted">
                <Info size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Algorithm</span>
              </div>
              <select 
                value={algorithm} 
                onChange={(e) => setAlgorithm(e.target.value)}
                disabled={isPlaying}
                className="w-full bg-surface/40 backdrop-blur-md border border-white/5 rounded-xl px-4 py-3 text-white outline-none font-display font-medium cursor-pointer disabled:opacity-50 appearance-none"
              >
                <option value="quick">Quick Sort</option>
                <option value="merge">Merge Sort</option>
                <option value="heap">Heap Sort</option>
                <option value="insertion">Insertion Sort</option>
                <option value="selection">Selection Sort</option>
                <option value="bubble">Bubble Sort</option>
              </select>
            </div>

            {/* Sliders */}
            <div className="flex-[2] w-full flex flex-col sm:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2 px-1 text-muted">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Array Size: {size}</span>
                </div>
                <input 
                  type="range" min="10" max="200" 
                  value={size} onChange={(e) => setSize(Number(e.target.value))}
                  disabled={isPlaying}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2 px-1 text-muted">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Speed: {speed}%</span>
                </div>
                <input 
                  type="range" min="1" max="100" 
                  value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary"
                />
              </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <NeonButton 
                onClick={generateArray} 
                variant="outline" 
                className="flex-1 lg:flex-none !p-4 !px-4"
              >
                <RotateCcw size={20} />
              </NeonButton>
              <NeonButton 
                onClick={isPlaying ? pause : play} 
                className="flex-[2] lg:flex-none min-w-[140px] !py-4"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                <span className="font-bold">{isPlaying ? 'Pause' : 'Visualize'}</span>
              </NeonButton>
              <NeonButton 
                onClick={step} 
                variant="outline" 
                disabled={isPlaying}
                className="flex-1 lg:flex-none !p-4 !px-4 disabled:opacity-30"
              >
                <FastForward size={20} />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}


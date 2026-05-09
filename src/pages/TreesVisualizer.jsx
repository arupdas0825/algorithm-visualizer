import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RotateCcw, Activity, Zap, Info, ChevronRight } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import clsx from 'clsx';

class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

export default function TreesVisualizer() {
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [traversingNode, setTraversingNode] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const immutableInsert = (node, val) => {
    if (!node) return new Node(val);
    const newNode = { ...node };
    if (val < node.val) newNode.left = immutableInsert(node.left, val);
    else if (val > node.val) newNode.right = immutableInsert(node.right, val);
    else return node;
    return newNode;
  };

  const handleInsert = () => {
    if (!inputValue) return;
    const val = parseInt(inputValue);
    setRoot(prev => immutableInsert(prev, val));
    setInputValue('');
  };

  const handleReset = () => {
    setRoot(null);
    setTraversingNode(null);
  };

  const traverse = async (node, order) => {
    if (!node) return;
    if (order === 'pre') {
      setTraversingNode(node.val);
      await new Promise(r => setTimeout(r, 600));
      await traverse(node.left, order);
      await traverse(node.right, order);
    } else if (order === 'in') {
      await traverse(node.left, order);
      setTraversingNode(node.val);
      await new Promise(r => setTimeout(r, 600));
      await traverse(node.right, order);
    } else if (order === 'post') {
      await traverse(node.left, order);
      await traverse(node.right, order);
      setTraversingNode(node.val);
      await new Promise(r => setTimeout(r, 600));
    }
  };

  const handleTraverse = async (order) => {
    if (isPlaying || !root) return;
    setIsPlaying(true);
    await traverse(root, order);
    setTraversingNode(null);
    setIsPlaying(false);
  };

  const TreeNodeComponent = ({ node, level = 0, x = 50, dx = 20 }) => {
    if (!node) return null;
    const isTraversing = traversingNode === node.val;
    const yPos = level * 80 + 80;

    return (
      <div className="contents">
        {node.left && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <motion.line 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              x1={`${x}%`} y1={`${yPos}px`} 
              x2={`${x - dx}%`} y2={`${yPos + 80}px`} 
              stroke="url(#lineGradient)" strokeWidth="2" 
              strokeDasharray="4 4"
            />
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        )}
        {node.right && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <motion.line 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              x1={`${x}%`} y1={`${yPos}px`} 
              x2={`${x + dx}%`} y2={`${yPos + 80}px`} 
              stroke="url(#lineGradient)" strokeWidth="2" 
              strokeDasharray="4 4"
            />
          </svg>
        )}
        
        <motion.div 
          layout
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: isTraversing ? 1.15 : 1,
            y: isTraversing ? -4 : 0
          }}
          className={clsx(
            "absolute w-14 h-14 -ml-7 -mt-7 rounded-full border border-white/10 flex items-center justify-center font-display font-bold text-white z-10 transition-all duration-500 shadow-2xl backdrop-blur-xl",
            isTraversing ? "bg-primary shadow-primary/40 border-primary" : "bg-surface/60"
          )}
          style={{ left: `${x}%`, top: `${yPos}px` }}
        >
          {isTraversing && (
            <motion.div 
              layoutId="glow"
              className="absolute inset-0 rounded-full bg-primary/40 blur-md -z-10"
            />
          )}
          {node.val}
        </motion.div>
        
        <TreeNodeComponent node={node.left} level={level + 1} x={x - dx} dx={dx / 1.8} />
        <TreeNodeComponent node={node.right} level={level + 1} x={x + dx} dx={dx / 1.8} />
      </div>
    );
  };

  return (
    <div className="flex flex-col flex-1 gap-8 pb-32 lg:pb-0">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Activity size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Structural Dynamics</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
            Binary Search <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Tree</span>
          </h1>
        </div>
        
        <GlassCard className="!p-3 flex items-center gap-4 border-primary/20">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Insertion</span>
            <span className="text-sm text-primary font-mono font-bold">O(log n)</span>
          </div>
          <div className="w-[1px] h-8 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Search</span>
            <span className="text-sm text-secondary font-mono font-bold">O(log n)</span>
          </div>
        </GlassCard>
      </header>

      <div className="flex-1 flex flex-col gap-6">
        <GlassCard className="flex-1 min-h-[500px] !p-0 relative overflow-hidden flex justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.03)_0%,transparent_70%)] pointer-events-none" />
          <div className="relative w-full h-full overflow-auto scrollbar-hide">
            {root ? (
              <TreeNodeComponent node={root} />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted gap-6">
                <div className="w-24 h-24 rounded-3xl border border-dashed border-white/10 flex items-center justify-center bg-white/5">
                  <Plus size={40} className="opacity-20" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-display font-bold text-white mb-1">Tree is Empty</h3>
                  <p className="text-sm max-w-[240px]">Insert a numerical value below to initialize the structure.</p>
                </div>
              </div>
            )}
          </div>
        </GlassCard>

        {/* Floating Controls */}
        <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl lg:relative lg:bottom-0 lg:left-0 lg:translate-x-0 lg:w-full">
          <GlassCard className="!p-4 lg:!p-6 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              {/* Input Area */}
              <div className="flex-1 w-full flex items-center gap-3">
                <div className="flex-1 relative">
                  <input 
                    type="number" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter value..."
                    className="w-full bg-surface/40 border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-primary/50 font-display transition-all"
                    onKeyDown={(e) => e.key === 'Enter' && handleInsert()}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    <Info size={16} />
                  </div>
                </div>
                <NeonButton onClick={handleInsert} className="!py-3.5 !px-6">
                  <Plus size={20} />
                </NeonButton>
              </div>

              {/* Traversal Buttons */}
              <div className="flex items-center gap-2 bg-surface/40 p-1.5 rounded-2xl border border-white/5 w-full lg:w-auto">
                <button onClick={() => handleTraverse('in')} disabled={isPlaying || !root} className="flex-1 lg:px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white disabled:opacity-20 transition-all">In-Order</button>
                <button onClick={() => handleTraverse('pre')} disabled={isPlaying || !root} className="flex-1 lg:px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white disabled:opacity-20 transition-all">Pre-Order</button>
                <button onClick={() => handleTraverse('post')} disabled={isPlaying || !root} className="flex-1 lg:px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white disabled:opacity-20 transition-all">Post-Order</button>
              </div>

              {/* Reset */}
              <NeonButton onClick={handleReset} variant="outline" className="w-full lg:w-auto !p-4">
                <RotateCcw size={20} className="text-error" />
              </NeonButton>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}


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

  const TreeEdges = ({ node, level = 0, x = 50, dx = 20 }) => {
    if (!node) return null;
    const yPos = level * 100 + 100;
    return (
      <>
        {node.left && (
          <>
            <motion.line 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              x1={`${x}%`} y1={`${yPos}px`} 
              x2={`${x - dx}%`} y2={`${yPos + 100}px`} 
              stroke="url(#treeGradient)" strokeWidth="2" 
              strokeDasharray="4 4"
            />
            <TreeEdges node={node.left} level={level + 1} x={x - dx} dx={dx / 1.8} />
          </>
        )}
        {node.right && (
          <>
            <motion.line 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              x1={`${x}%`} y1={`${yPos}px`} 
              x2={`${x + dx}%`} y2={`${yPos + 100}px`} 
              stroke="url(#treeGradient)" strokeWidth="2" 
              strokeDasharray="4 4"
            />
            <TreeEdges node={node.right} level={level + 1} x={x + dx} dx={dx / 1.8} />
          </>
        )}
      </>
    );
  };

  const TreeNodes = ({ node, level = 0, x = 50, dx = 20 }) => {
    if (!node) return null;
    const isTraversing = traversingNode === node.val;
    const yPos = level * 100 + 100;

    return (
      <>
        <motion.div 
          layout
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: isTraversing ? 1.2 : 1,
            y: isTraversing ? -10 : 0
          }}
          className={clsx(
            "absolute w-14 h-14 -ml-7 -mt-7 rounded-2xl border flex items-center justify-center font-display font-black text-white z-10 transition-all duration-500 shadow-xl backdrop-blur-xl",
            isTraversing 
              ? "bg-primary border-primary shadow-[0_0_30px_rgba(var(--primary),0.5)]" 
              : "bg-surface/60 border-white/10 hover:border-white/20"
          )}
          style={{ left: `${x}%`, top: `${yPos}px` }}
        >
          <span className="text-lg">{node.val}</span>
        </motion.div>
        
        <TreeNodes node={node.left} level={level + 1} x={x - dx} dx={dx / 1.8} />
        <TreeNodes node={node.right} level={level + 1} x={x + dx} dx={dx / 1.8} />
      </>
    );
  };

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-7xl mx-auto w-full min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-accent">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_hsl(var(--accent))]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] font-mono">Hierarchical Engine</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            Binary Search <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-secondary">Tree</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <GlassCard className="!p-4 py-3 flex items-center gap-6 border-white/5 bg-white/[0.02]">
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Time</span>
              <span className="text-base text-accent font-mono font-bold">O(log n)</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Space</span>
              <span className="text-base text-primary font-mono font-bold">O(h)</span>
            </div>
          </GlassCard>
        </div>
      </header>

      <div className="flex-1 flex flex-col gap-6 px-6 mb-48">
        <div className="flex-1 min-h-[600px] relative glass-panel border-white/5 rounded-[3rem] overflow-hidden bg-black/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.03)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative w-full h-full overflow-auto scrollbar-hide">
            {root ? (
              <div className="min-w-[1000px] h-[800px] relative">
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="treeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" />
                    </linearGradient>
                  </defs>
                  <TreeEdges node={root} />
                </svg>
                
                <TreeNodes node={root} />
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted gap-8">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 rounded-[2.5rem] border-2 border-dashed border-white/10 flex items-center justify-center bg-white/5"
                >
                  <Plus size={48} className="opacity-10" />
                </motion.div>
                <div className="text-center">
                  <h3 className="text-2xl font-display font-bold text-white mb-2 tracking-tight">Initialize Neural Structure</h3>
                  <p className="text-white/40 text-sm max-w-[280px] font-medium leading-relaxed">Execute node insertion to begin hierarchical mapping of numerical datasets.</p>
                </div>
              </div>
            )}
          </div>
          {/* Educational Info Overlay */}
          <AnimatePresence>
            {!root && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-8 right-8 w-64 hidden lg:block"
              >
                <GlassCard className="bg-accent/10 border-accent/20 p-5">
                  <h4 className="text-xs font-black text-accent uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Info size={14} /> Core Concept
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed font-medium">
                    A Binary Search Tree is a node-based data structure where the left subtree contains values less than the parent, and the right subtree contains values greater.
                  </p>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Premium Floating Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Insertion Logic */}
            <div className="flex-1 w-full flex items-center gap-4">
              <div className="flex-1 relative">
                <input 
                  type="number" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter Node Value..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 text-white outline-none focus:border-accent/50 font-bold text-sm transition-all placeholder:text-white/20"
                  onKeyDown={(e) => e.key === 'Enter' && handleInsert()}
                />
              </div>
              <NeonButton onClick={handleInsert} className="!w-16 !h-16 rounded-2xl bg-accent shadow-xl shadow-accent/20">
                <Plus size={24} />
              </NeonButton>
            </div>

            {/* Traversal Modes */}
            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 w-full lg:w-auto">
              {[
                { id: 'in', label: 'In-Order' },
                { id: 'pre', label: 'Pre-Order' },
                { id: 'post', label: 'Post-Order' }
              ].map(t => (
                <button 
                  key={t.id}
                  onClick={() => handleTraverse(t.id)}
                  disabled={isPlaying || !root}
                  className="flex-1 lg:px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-white hover:bg-white/10 disabled:opacity-20 transition-all rounded-xl"
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Reset Action */}
            <div className="flex items-center gap-4 pl-0 lg:pl-8 lg:border-l border-white/10">
              <NeonButton onClick={handleReset} variant="outline" className="!w-16 !h-16 rounded-2xl border-white/5 hover:border-error/20 hover:text-error transition-all">
                <RotateCcw size={22} />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}


import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ListPlus, ListMinus, ArrowRight, Database, Hash, GitBranch, Binary, Trash2, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import clsx from 'clsx';

export default function DataStructures() {
  const [dsType, setDsType] = useState('stack');
  const [items, setItems] = useState([10, 24, 31]);
  const [inputValue, setInputValue] = useState('');

  const handlePush = () => {
    if (!inputValue) return;
    const val = parseInt(inputValue);
    setItems(prev => [...prev, val]);
    setInputValue('');
  };

  const handlePop = () => {
    if (items.length === 0) return;
    if (dsType === 'stack') {
      setItems(prev => prev.slice(0, -1));
    } else {
      setItems(prev => prev.slice(1));
    }
  };

  const clearData = () => setItems([]);

  const getDSIcon = (type) => {
    switch (type) {
      case 'stack': return Layers;
      case 'queue': return Database;
      case 'linkedlist': return GitBranch;
      case 'hash': return Hash;
      case 'heap': return Binary;
      default: return Database;
    }
  };

  const ActiveIcon = getDSIcon(dsType);

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-7xl mx-auto w-full min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_hsl(var(--primary))]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Memory Architecture</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            Abstract <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Data Types</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <GlassCard className="!p-4 py-3 flex items-center gap-6 border-white/5 bg-white/[0.02]">
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Complexity</span>
              <span className="text-base text-primary font-mono font-bold">O(1)</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">State</span>
              <span className="text-base text-secondary font-mono font-bold">{items.length} Nodes</span>
            </div>
          </GlassCard>
        </div>
      </header>

      <div className="flex-1 flex flex-col gap-6 px-6 mb-48">
        <div className="flex-1 min-h-[550px] relative glass-panel border-white/10 rounded-[3rem] overflow-hidden bg-black/40 p-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.03)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center overflow-auto scrollbar-hide">
            {dsType === 'stack' && (
              <div className="flex flex-col-reverse items-center justify-end w-72 h-[450px] border-b-8 border-x-8 border-white/5 rounded-b-[3rem] p-6 gap-3 bg-white/[0.02] shadow-2xl relative">
                <AnimatePresence>
                  {items.map((item, idx) => (
                    <motion.div
                      key={`${idx}-${item}`}
                      initial={{ opacity: 0, y: -100, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 200, scale: 0.8 }}
                      className={clsx(
                        "w-full h-16 flex items-center justify-center font-display font-black text-xl rounded-2xl shadow-xl border transition-all duration-500",
                        idx === items.length - 1 
                          ? "bg-primary border-primary/50 text-white shadow-primary/20 scale-105 z-20" 
                          : "bg-surface/60 border-white/10 text-white/40"
                      )}
                    >
                      {item}
                      {idx === items.length - 1 && (
                        <motion.div 
                          layoutId="top-indicator"
                          className="absolute -right-24 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-xl text-[10px] text-primary font-black uppercase tracking-widest"
                        >
                          Top Pointer
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {items.length === 0 && <span className="text-white/20 font-black uppercase tracking-[0.2em] text-xs my-auto">Stack Terminated</span>}
              </div>
            )}

            {dsType === 'queue' && (
              <div className="flex items-center justify-start w-full max-w-5xl h-64 border-y-8 border-white/5 p-8 gap-6 bg-white/[0.02] rounded-[2.5rem] overflow-x-auto scrollbar-hide">
                <AnimatePresence>
                  {items.map((item, idx) => (
                    <motion.div
                      key={`${idx}-${item}`}
                      initial={{ opacity: 0, x: 100, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 100, scale: 0.8 }}
                      className={clsx(
                        "w-24 h-24 flex-shrink-0 flex flex-col items-center justify-center font-display font-black text-2xl rounded-3xl shadow-xl border relative transition-all duration-500",
                        idx === 0 
                          ? "bg-secondary border-secondary/50 text-white shadow-secondary/20 scale-110 z-20" 
                          : idx === items.length - 1 
                            ? "bg-primary border-primary/50 text-white shadow-primary/20" 
                            : "bg-surface/60 border-white/10 text-white/40"
                      )}
                    >
                      {item}
                      {idx === 0 && <span className="absolute -top-12 text-[9px] text-secondary font-black bg-secondary/10 px-3 py-1.5 rounded-xl uppercase tracking-widest">Front</span>}
                      {idx === items.length - 1 && items.length > 1 && <span className="absolute -top-12 text-[9px] text-primary font-black bg-primary/10 px-3 py-1.5 rounded-xl uppercase tracking-widest">Rear</span>}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {items.length === 0 && <span className="text-white/20 font-black uppercase tracking-[0.2em] text-xs w-full text-center">Queue Depleted</span>}
              </div>
            )}

            {dsType === 'linkedlist' && (
              <div className="flex items-center justify-center w-full h-64 p-8 gap-4 overflow-x-auto scrollbar-hide">
                <AnimatePresence>
                  {items.map((item, idx) => (
                    <div key={`${idx}-${item}`} className="flex items-center gap-4">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-32 h-20 flex rounded-2xl shadow-2xl border border-primary/30 overflow-hidden bg-white/5 backdrop-blur-3xl group hover:border-primary transition-all duration-500"
                      >
                        <div className="flex-1 flex items-center justify-center font-display font-black text-white text-xl">{item}</div>
                        <div className="w-10 bg-primary/10 border-l border-primary/20 flex items-center justify-center text-primary/40 group-hover:text-primary transition-colors">
                          <GitBranch size={16} />
                        </div>
                      </motion.div>
                      {idx < items.length - 1 && (
                        <motion.div initial={{ width: 0 }} animate={{ width: 48 }} className="flex items-center">
                          <div className="h-[2px] flex-1 bg-gradient-to-r from-primary to-transparent" />
                          <ArrowRight className="text-primary -ml-2" size={24} />
                        </motion.div>
                      )}
                    </div>
                  ))}
                </AnimatePresence>
                {items.length === 0 && <span className="text-white/20 font-black uppercase tracking-[0.2em] text-xs">No Pointer References</span>}
              </div>
            )}

            {dsType === 'hash' && (
              <div className="flex flex-col gap-4 w-full max-w-2xl h-[450px] overflow-y-auto pr-6 scrollbar-hide">
                {Array.from({length: 8}).map((_, bucketIdx) => (
                  <div key={bucketIdx} className="flex gap-6 w-full items-center group">
                    <div className="w-16 h-16 flex-shrink-0 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-display font-black text-white/20 group-hover:text-primary group-hover:border-primary/30 transition-all duration-500 text-lg">
                      {bucketIdx}
                    </div>
                    <div className="flex-1 flex gap-3 overflow-x-auto scrollbar-hide p-2">
                      {items.filter(item => item % 8 === bucketIdx).map((item, idx) => (
                         <motion.div 
                          key={idx} 
                          initial={{scale:0}} 
                          animate={{scale:1}} 
                          className="w-14 h-14 bg-secondary/10 border border-secondary/30 text-secondary font-black flex items-center justify-center rounded-2xl shadow-xl group-hover:scale-105 transition-all"
                         >
                           {item}
                         </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Premium Floating Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* DS Type Selector */}
            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 w-full lg:w-auto overflow-x-auto scrollbar-hide">
              {[
                { id: 'stack', label: 'Stack' },
                { id: 'queue', label: 'Queue' },
                { id: 'linkedlist', label: 'Linked List' },
                { id: 'hash', label: 'Hash Table' }
              ].map(t => (
                <button 
                  key={t.id}
                  onClick={() => { setDsType(t.id); clearData(); }}
                  className={clsx(
                    "flex-1 px-6 h-14 whitespace-nowrap rounded-xl transition-all font-black text-[10px] uppercase tracking-widest",
                    dsType === t.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-white/40 hover:bg-white/10"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Input Interface */}
            <div className="flex-1 w-full flex items-center gap-4">
              <div className="flex-1 relative">
                <input 
                  type="number" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Insert Node Value..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 text-white outline-none focus:border-primary/50 font-black text-sm transition-all placeholder:text-white/20"
                  onKeyDown={(e) => e.key === 'Enter' && handlePush()}
                />
              </div>
              <NeonButton onClick={handlePush} className="!w-16 !h-16 rounded-2xl bg-primary shadow-xl shadow-primary/20">
                <Plus size={24} />
              </NeonButton>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 pl-0 lg:pl-8 lg:border-l border-white/10">
              <NeonButton 
                onClick={handlePop} 
                variant="outline" 
                className="!px-8 h-16 rounded-2xl border-white/5 hover:text-error hover:border-error/20 transition-all font-black text-[10px] uppercase tracking-widest"
              >
                {dsType === 'stack' ? 'Pop Node' : 'Dequeue Node'}
              </NeonButton>
              <NeonButton 
                onClick={clearData} 
                variant="outline" 
                className="!w-16 !h-16 rounded-2xl border-white/5 hover:text-error transition-all"
              >
                <Trash2 size={22} />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

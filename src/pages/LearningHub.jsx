import { motion } from 'framer-motion';
import { BookOpen, Award, Terminal, Code, Cpu, Activity, Zap, Play, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { NeonButton } from '../components/ui/NeonButton';

export default function LearningHub() {
  const navigate = useNavigate();

  const roadmap = [
    { title: 'Foundations', items: ['Time Complexity', 'Space Complexity', 'Arrays', 'Strings'], status: 'completed' },
    { title: 'Basic Algorithms', items: ['Bubble Sort', 'Insertion Sort', 'Linear Search'], status: 'in-progress' },
    { title: 'Advanced Sorting', items: ['Quick Sort', 'Merge Sort', 'Heap Sort'], status: 'locked' },
    { title: 'Non-Linear DS', items: ['Trees', 'Graphs', 'Heaps'], status: 'locked' },
  ];

  const cheatsheets = [
    { name: 'Sorting O-Notation', color: 'bg-blue-500', tag: 'Core' },
    { name: 'Graph Cheat Sheet', color: 'bg-purple-500', tag: 'Expert' },
    { name: 'DP Master Table', color: 'bg-rose-500', tag: 'Advanced' },
  ];

  return (
    <div className="flex flex-col flex-1 gap-12 max-w-7xl mx-auto w-full min-h-screen px-6">
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-3 text-accent">
          <BookOpen size={20} className="fill-accent/20" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Academy Portal</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter text-white leading-[0.9]">
          The Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-secondary">Matrix.</span>
        </h1>
        <p className="text-white/40 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
          Embark on a structured journey through computational theory and practice. Master the logic that powers the modern web.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
        
        {/* Roadmap Section */}
        <div className="lg:col-span-8 space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold flex items-center gap-4 text-white">
              <div className="w-1.5 h-6 bg-accent rounded-full" />
              Mastery Roadmap
            </h2>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_hsl(var(--success))]" />
              <div className="w-2 h-2 rounded-full bg-primary/20" />
              <div className="w-2 h-2 rounded-full bg-primary/20" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {roadmap.map((stage, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group hover:border-accent/20 transition-all duration-700 bg-white/[0.02]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-[0.02] blur-[60px] group-hover:opacity-[0.05] transition-opacity" />
                
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={clsx(
                      "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500",
                      stage.status === 'completed' ? "bg-success/10 border-success/30 text-success" : "bg-white/5 border-white/10 text-white/20"
                    )}>
                      {stage.status === 'completed' ? <CheckCircle2 size={24} /> : <Terminal size={22} />}
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-black text-white tracking-tight">{stage.title}</h3>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{stage.items.length} Modules Integrated</p>
                    </div>
                  </div>
                  <span className={clsx(
                    "text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-xl border",
                    stage.status === 'completed' ? "bg-success/10 border-success/20 text-success" : stage.status === 'in-progress' ? "bg-accent/10 border-accent/20 text-accent animate-pulse" : "bg-white/5 border-white/10 text-white/20"
                  )}>
                    {stage.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 relative z-10">
                  {stage.items.map((item, j) => (
                    <div key={j} className="bg-white/5 p-4 rounded-2xl text-[11px] font-black text-white/40 uppercase tracking-widest border border-white/5 group-hover:border-accent/10 hover:text-accent transition-all cursor-default">
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar/Quick Info */}
        <div className="lg:col-span-4 space-y-10">
          
          <div className="glass-panel p-8 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
            <h3 className="text-xl font-display font-bold mb-8 flex items-center gap-3 text-white">
              <Sparkles className="text-accent" size={20}/> Quick References
            </h3>
            <div className="space-y-4">
              {cheatsheets.map((cs, i) => (
                <button key={i} className="w-full flex items-center justify-between p-5 rounded-[1.5rem] bg-white/5 hover:bg-accent/10 border border-white/5 hover:border-accent/30 transition-all group overflow-hidden relative">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={clsx("w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]", cs.color.replace('bg-', 'text-'))} />
                    <span className="text-xs font-black uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">{cs.name}</span>
                  </div>
                  <div className="flex items-center gap-3 relative z-10">
                    <span className="text-[8px] font-black uppercase px-2 py-1 bg-white/5 rounded-lg text-white/20 group-hover:text-accent/60">{cs.tag}</span>
                    <ChevronRight size={16} className="text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel p-8 rounded-[2.5rem] border border-accent/20 bg-accent/[0.03] relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent opacity-[0.05] blur-[40px] group-hover:scale-150 transition-transform duration-1000" />
            
             <div className="flex items-center gap-3 text-accent font-black text-[10px] mb-6 uppercase tracking-[0.3em]">
               <Zap size={16} className="fill-accent animate-pulse"/> Professional Prep
             </div>
             <h4 className="text-2xl font-display font-black text-white mb-3 tracking-tighter">FAANG Blueprints</h4>
             <p className="text-white/40 text-sm mb-8 font-medium leading-relaxed">
               Master the top 14 patterns used in tier-1 tech interviews. From Sliding Window to Advanced Graph Traversal.
             </p>
             <NeonButton 
               onClick={() => navigate('/sorting')}
               className="w-full h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-accent/20"
             >
               Access Blueprints
             </NeonButton>
          </div>

        </div>

      </div>
    </div>
  );
}

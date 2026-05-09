import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/useUserStore';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { 
  Activity, 
  Cpu, 
  Network, 
  Zap, 
  Layers, 
  BookOpen, 
  ArrowRight,
  TrendingUp,
  Star,
  Compass,
  Sparkles
} from 'lucide-react';
import clsx from 'clsx';

export default function Dashboard() {
  const navigate = useNavigate();

  const categories = [
    { title: 'Sorting', desc: 'Bubble, Merge, Quick, Heap', path: '/sorting', icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Pathfinding', desc: 'Dijkstra, A*, BFS, DFS', path: '/pathfinding', icon: Compass, color: 'text-secondary', bg: 'bg-secondary/10' },
    { title: 'Trees', desc: 'BST, AVL, Traversals', path: '/trees', icon: Network, color: 'text-accent', bg: 'bg-accent/10' },
    { title: 'Dynamic Programming', desc: 'Knapsack, LCS, Fibonacci', path: '/dp', icon: Cpu, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Playground', desc: 'Custom Algorithm Lab', path: '/datastructs', icon: Zap, color: 'text-secondary', bg: 'bg-secondary/10' },
    { title: 'Academy', desc: 'Interactive DSA Course', path: '/learning', icon: BookOpen, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div className="flex flex-col flex-1 gap-12 max-w-7xl mx-auto w-full min-h-screen px-6 pb-32">
      {/* Cinematic Header */}
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-accent">
            <Sparkles size={20} className="fill-accent/20" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Neural Interface v4.0</span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-white leading-[0.85]"
          >
            Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-secondary">Back.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-lg md:text-2xl max-w-2xl font-medium tracking-tight leading-relaxed"
          >
            Your computational matrix is synchronized. Select a node below to begin the next simulation.
          </motion.p>
        </div>
      </header>

      {/* Primary Action / Challenge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard 
          onClick={() => navigate('/dp')}
          className="relative overflow-hidden group cursor-pointer border-white/10 bg-white/[0.02] rounded-[3rem] p-10"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700">
            <TrendingUp size={240} className="text-primary -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-primary mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                  <Star size={16} fill="currentColor" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Priority Protocol</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter">Optimize Traveling Salesman</h2>
              <p className="text-white/40 text-lg font-medium leading-relaxed">Level up your Dynamic Programming skills by implementing the held-karp optimization in our new interactive battleground.</p>
            </div>
            <div className="flex shrink-0">
              <NeonButton 
                onClick={(e) => { e.stopPropagation(); navigate('/dp'); }}
                className="h-16 px-12 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20"
              >
                Execute Mission <ArrowRight size={18} className="ml-2" />
              </NeonButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Module Grid */}
      <section className="space-y-10">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-2xl font-display font-black text-white flex items-center gap-4 tracking-tight">
            <div className="w-1.5 h-6 bg-primary rounded-full" />
            Neural Nodes
          </h2>
          <div className="flex gap-4">
             <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
             <div className="w-2 h-2 rounded-full bg-primary/20" />
             <div className="w-2 h-2 rounded-full bg-primary/20" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(category.path)}
              className="cursor-pointer group"
            >
              <GlassCard className="h-full rounded-[2.5rem] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-700 p-8">
                <div className="flex flex-col gap-8">
                  <div className={clsx(
                    "w-16 h-16 rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl shadow-black/20",
                    category.bg, category.color
                  )}>
                    <category.icon size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-black text-white group-hover:text-primary transition-colors tracking-tighter">{category.title}</h3>
                    <p className="text-white/30 text-sm font-medium leading-relaxed">{category.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-primary transition-all">
                    Initialize Module
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}


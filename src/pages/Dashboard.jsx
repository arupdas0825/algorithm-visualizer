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
  Compass
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useUserStore();

  const categories = [
    { title: 'Sorting', desc: 'Bubble, Merge, Quick, Heap', path: '/sorting', icon: Activity, color: 'primary' },
    { title: 'Pathfinding', desc: 'Dijkstra, A*, BFS, DFS', path: '/pathfinding', icon: Compass, color: 'secondary' },
    { title: 'Trees', desc: 'BST, AVL, Traversals', path: '/trees', icon: Network, color: 'accent' },
    { title: 'Dynamic Programming', desc: 'Knapsack, LCS, Fibonacci', path: '/dp', icon: Cpu, color: 'primary' },
    { title: 'Playground', desc: 'Custom Algorithm Lab', path: '/datastructs', icon: Zap, color: 'secondary' },
    { title: 'Academy', desc: 'Interactive DSA Course', path: '/learning', icon: BookOpen, color: 'accent' },
  ];

  return (
    <div className="flex flex-col gap-10 pb-20">
      {/* Header with User Profile Preview */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold uppercase tracking-widest mb-1"
          >
            Welcome Back
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white"
          >
            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{user?.name || 'Explorer'}</span>
          </motion.h1>
        </div>
        
        <GlassCard className="!p-3 hidden md:block">
          <div className="flex items-center gap-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
              {user?.name?.[0] || 'E'}
            </div>
            <div>
              <p className="text-xs text-muted font-medium">Current Goal</p>
              <p className="text-sm text-white font-bold">{user?.learningGoal || 'Mastering DSA'}</p>
            </div>
          </div>
        </GlassCard>
      </header>

      {/* Featured Insight / Progress */}
      <GlassCard className="relative overflow-hidden group cursor-pointer border-primary/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <TrendingUp size={120} className="text-primary" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Star size={16} fill="currentColor" />
              <span className="text-xs font-bold uppercase tracking-tighter">Daily Challenge</span>
            </div>
            <h2 className="text-2xl font-display font-bold text-white mb-2">Optimize the Traveling Salesman</h2>
            <p className="text-muted leading-relaxed">Level up your DP skills by solving the classic TSP visualization. Earn 500 XP.</p>
          </div>
          <NeonButton className="w-full md:w-auto">
            Resume Challenge <ArrowRight size={18} />
          </NeonButton>
        </div>
      </GlassCard>

      {/* Grid of Categories */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
            <Layers className="text-primary" size={24} />
            Learning Modules
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <GlassCard className="h-full hover:border-primary/40 transition-all duration-500">
                <div className="flex flex-col gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-${category.color}/10 text-${category.color} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <category.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{category.title}</h3>
                    <p className="text-muted text-sm mt-1">{category.desc}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                    Open Visualizer <ArrowRight size={14} />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Actions / Mobile Optimized */}
      <section className="lg:hidden">
        <GlassCard className="bg-primary/5 border-primary/20">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-display font-bold text-white">Quick Shortcuts</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface/40 border border-white/5">
                <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                  <Zap size={20} />
                </div>
                <span className="text-xs font-bold text-white">Quick Sort</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface/40 border border-white/5">
                <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                  <Network size={20} />
                </div>
                <span className="text-xs font-bold text-white">Dijkstra</span>
              </button>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}


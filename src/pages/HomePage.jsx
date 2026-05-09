import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, Sparkles, ChevronRight, Activity, Cpu, Globe } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';

export default function HomePage() {
  const navigate = useNavigate();

  const stats = [
    { icon: Activity, label: 'Real-time', value: 'Visuals' },
    { icon: Cpu, label: 'Optimized', value: 'Algorithms' },
    { icon: Globe, label: 'Global', value: 'Standards' },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden flex flex-col font-sans selection:bg-accent/30">
      {/* Cinematic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-10%,hsl(var(--accent)/0.15),transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.02)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-10 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 cursor-pointer group"
          onClick={() => navigate('/dashboard')}
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent via-primary to-secondary p-[1px] shadow-2xl shadow-accent/20 group-hover:rotate-6 transition-all duration-700">
            <div className="w-full h-full rounded-2xl bg-black flex items-center justify-center overflow-hidden">
              <div className="w-8 h-8 bg-accent rounded-full blur-md animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-3xl tracking-tighter text-white leading-none">ALGOMATE</span>
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-accent mt-1 pl-0.5">Neural Visualizer</span>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-12"
        >
          <a href="#features" className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Architecture</a>
          <a href="#docs" className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Nodes</a>
          <NeonButton onClick={() => navigate('/dashboard')} variant="outline" className="h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest border-white/5 hover:border-accent/30 transition-all">
            Initialize App
          </NeonButton>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-7xl mx-auto w-full pt-16 pb-40">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-12 backdrop-blur-3xl shadow-xl shadow-accent/5"
        >
          <Sparkles size={16} className="animate-pulse" />
          <span>Next Gen Cognitive Simulation</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-7xl md:text-[9.5rem] font-display font-black tracking-tighter leading-[0.85] mb-12 text-white"
        >
          Visualize <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-secondary">Intelligence.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-3xl text-white/40 max-w-4xl mb-20 leading-relaxed font-medium tracking-tight"
        >
          Experience complex logic through cinematic, real-time neural simulations designed for the modern architect.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-8 mb-32"
        >
          <NeonButton onClick={() => navigate('/dashboard')} className="w-full sm:w-auto h-20 px-14 text-sm font-black uppercase tracking-[0.2em] shadow-2xl shadow-accent/20 rounded-[2rem]">
            Deploy Interface <ChevronRight size={20} />
          </NeonButton>
          <NeonButton onClick={() => navigate('/sorting')} variant="outline" className="w-full sm:w-auto h-20 px-14 text-sm font-black uppercase tracking-[0.2em] backdrop-blur-3xl rounded-[2rem] border-white/5 hover:border-accent/20">
            View Analytics
          </NeonButton>
        </motion.div>

        {/* Floating Stats / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          {stats.map((stat, i) => (
            <GlassCard key={i} className="text-left group cursor-default p-8 border-white/5 hover:border-accent/20 transition-all duration-700 bg-white/[0.02]">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-[1.5rem] bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-xl shadow-accent/5">
                  <stat.icon size={32} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 mb-1">{stat.label}</p>
                  <p className="text-2xl font-display font-black text-white">{stat.value}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Abstract Visualization Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 100 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-48 w-full max-w-6xl relative aspect-[21/9]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <div className="absolute inset-0 border border-white/5 rounded-[4rem] pointer-events-none z-30" />
          
          <GlassCard className="h-full !p-0 overflow-hidden border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] bg-black/40">
            <div className="w-full h-full bg-white/[0.01] flex items-end justify-between px-20 pb-20 gap-4">
              {[80, 50, 100, 40, 120, 70, 90, 60, 110, 30, 85, 65, 95, 45, 120, 55, 100, 75, 115, 40].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h * 0.6}%` }}
                  transition={{ duration: 2, delay: 0.8 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 min-w-[6px] rounded-full bg-gradient-to-t from-accent/5 via-accent/40 to-accent relative group"
                >
                  <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_30px_white]" />
                </motion.div>
              ))}
            </div>
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px] z-20 group">
              <motion.button
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate('/dashboard')}
                className="w-28 h-28 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:shadow-[0_0_80px_rgba(255,255,255,0.5)] transition-all duration-500"
              >
                <Play size={40} fill="currentColor" className="ml-2" />
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  );
}


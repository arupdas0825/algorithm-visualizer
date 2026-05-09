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
    <div className="min-h-screen bg-background relative overflow-x-hidden flex flex-col font-sans selection:bg-primary/30">
      {/* Cinematic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,hsl(var(--primary)/0.15),transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 blur-[150px] rounded-full animate-pulse-slow" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => navigate('/dashboard')}
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary p-[1px] shadow-2xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
            <div className="w-full h-full rounded-2xl bg-surface flex items-center justify-center overflow-hidden">
              <div className="w-6 h-6 bg-primary rounded-full blur-sm animate-pulse" />
            </div>
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter text-white">ALGOMATE</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-8"
        >
          <a href="#features" className="text-sm font-medium text-muted hover:text-white transition-colors">Features</a>
          <a href="#docs" className="text-sm font-medium text-muted hover:text-white transition-colors">Documentation</a>
          <NeonButton onClick={() => navigate('/dashboard')} variant="outline" className="px-6 py-2.5 rounded-xl text-sm">
            Launch App
          </NeonButton>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-6xl mx-auto w-full pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest mb-10 backdrop-blur-md"
        >
          <Sparkles size={14} className="animate-pulse" />
          <span>Next Gen Visualization</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-[7rem] font-display font-bold tracking-tight leading-[0.9] mb-8 text-white"
        >
          Visualize Algorithms <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Like Never Before.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-muted max-w-3xl mb-14 leading-relaxed font-light"
        >
          Experience data structures and algorithms through immersive, real-time visual simulations designed for the next generation of developers.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-24"
        >
          <NeonButton onClick={() => navigate('/dashboard')} className="w-full sm:w-auto px-10 py-5 text-lg">
            Get Started <ChevronRight size={20} />
          </NeonButton>
          <NeonButton onClick={() => navigate('/sorting')} variant="outline" className="w-full sm:w-auto px-10 py-5 text-lg backdrop-blur-md">
            Explore Demo
          </NeonButton>
        </motion.div>

        {/* Floating Stats / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          {stats.map((stat, i) => (
            <GlassCard key={i} className="text-left group cursor-default">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-1">{stat.label}</p>
                  <p className="text-xl font-display font-bold text-white">{stat.value}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Abstract Visualization Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-32 w-full max-w-5xl relative aspect-video"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          <GlassCard className="h-full !p-0 overflow-hidden border-primary/20 shadow-primary/5 shadow-2xl">
            <div className="w-full h-full bg-surface/20 flex items-end justify-between px-12 pb-12 gap-2">
              {[60, 40, 85, 30, 95, 50, 75, 45, 90, 25, 70, 55, 80, 35, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1.5, delay: 0.8 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 min-w-[4px] rounded-full bg-gradient-to-t from-primary/20 via-primary/60 to-primary relative group"
                >
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_15px_white]" />
                </motion.div>
              ))}
            </div>
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] z-20">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate('/sorting')}
                className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center shadow-2xl shadow-white/50"
              >
                <Play size={32} fill="currentColor" />
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  );
}


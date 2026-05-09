import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { BottomNav } from './BottomNav';
import { Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const [isCinematic, setIsCinematic] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsCinematic(prev => !prev);
    window.addEventListener('toggle-cinematic', handleToggle);
    return () => window.removeEventListener('toggle-cinematic', handleToggle);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-500 relative isolate">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      </div>

      <AnimatePresence mode="wait">
        {!isCinematic && (
          <motion.div
            key="sidebar"
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="hidden lg:block h-full z-40"
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col min-w-0 min-h-screen relative z-10">
        {!isCinematic && <Navbar />}

        {/* Cinematic Toggle */}
        <button 
          onClick={() => setIsCinematic(!isCinematic)}
          className="fixed bottom-24 right-8 lg:bottom-8 lg:right-8 z-50 w-12 h-12 rounded-2xl bg-surface/80 backdrop-blur-xl border border-white/10 flex items-center justify-center text-primary hover:bg-primary/10 transition-all shadow-2xl group"
        >
          <div className="absolute inset-0 bg-primary/5 rounded-2xl group-hover:opacity-100 transition-opacity" />
          {isCinematic ? <Minimize2 size={20} className="relative z-10" /> : <Maximize2 size={20} className="relative z-10" />}
        </button>

        <div className="flex-1 p-4 lg:p-12 pb-[calc(10rem+env(safe-area-inset-bottom))] lg:pb-12 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </div>

        {/* Mobile Flagship Navigation */}
        <BottomNav />
      </main>
    </div>
  );
}


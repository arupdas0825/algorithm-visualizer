import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Activity, Compass, Network, Cpu, Zap, BookOpen } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Home', icon: Home },
  { path: '/sorting', label: 'Sorting', icon: Activity },
  { path: '/pathfinding', label: 'Path', icon: Compass },
  { path: '/trees', label: 'Trees', icon: Network },
  { path: '/dp', label: 'DP', icon: Cpu },
  { path: '/datastructs', label: 'DS', icon: Zap },
  { path: '/learning', label: 'Academy', icon: BookOpen },
];

export const BottomNav = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl lg:hidden">
      <div className="bg-surface/60 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center justify-between overflow-x-auto scrollbar-hide px-2 gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="relative group flex flex-col items-center justify-center py-2 px-3 min-w-[64px] transition-all duration-300"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/10 rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive ? 'text-primary' : 'text-white/40 group-hover:text-white'
                  }`}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  
                  {isActive && (
                    <motion.div
                      layoutId="dot"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]"
                    />
                  )}
                </motion.div>
                
                <span className={`text-[8px] mt-2.5 font-black uppercase tracking-tighter transition-all duration-300 ${
                  isActive ? 'opacity-100 text-primary scale-110' : 'opacity-40 text-white'
                }`}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

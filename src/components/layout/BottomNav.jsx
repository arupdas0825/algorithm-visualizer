import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Layers, PlayCircle, Code2, Settings } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Home', icon: Home },
  { path: '/learning', label: 'Docs', icon: Layers },
  { path: '/sorting', label: 'Visual', icon: PlayCircle },
  { path: '/datastructs', label: 'Play', icon: Code2 },
  { path: '/settings', label: 'Config', icon: Settings },
];

export const BottomNav = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-lg lg:hidden">
      <div className="bg-surface/60 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-3 shadow-2xl flex items-center justify-between relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
        
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative group flex flex-col items-center justify-center py-2 px-4 transition-all duration-300"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/10 rounded-2xl blur-sm"
                  transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                />
              )}
              
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                }}
                className={`relative z-10 transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-muted group-hover:text-foreground'
                }`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                
                {isActive && (
                  <motion.div
                    layoutId="dot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                  />
                )}
              </motion.div>
              
              <span className={`text-[10px] mt-1 font-medium transition-opacity duration-300 ${
                isActive ? 'opacity-100 text-primary' : 'opacity-60 text-muted'
              }`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

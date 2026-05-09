import { motion } from 'framer-motion';

export const NeonButton = ({ children, className = '', variant = 'primary', ...props }) => {
  const variants = {
    primary: 'from-primary/80 to-primary text-white shadow-primary/20',
    secondary: 'from-secondary/80 to-secondary text-white shadow-secondary/20',
    accent: 'from-accent/80 to-accent text-black shadow-accent/20',
    outline: 'border border-white/10 hover:border-primary/50 text-foreground shadow-none',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative px-8 py-4 rounded-2xl font-display font-medium transition-all duration-300
        flex items-center justify-center gap-3 overflow-hidden group
        ${variant !== 'outline' ? `bg-gradient-to-br ${variants[variant]} shadow-lg` : variants[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Glossy Overlay */}
      {variant !== 'outline' && (
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}
      
      {/* Magnetic Shine */}
      <motion.div
        className="absolute inset-0 bg-white/20 blur-xl rounded-full pointer-events-none"
        initial={{ x: '-100%', opacity: 0 }}
        whileHover={{ x: '100%', opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

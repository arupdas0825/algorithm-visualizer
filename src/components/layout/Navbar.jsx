import { useNavigate, Link } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';
import { 
  Bell,
  Sparkles
} from 'lucide-react';
import { NeonButton } from '../ui/NeonButton';

export default function Navbar() {
  const { user } = useUserStore();
  const navigate = useNavigate();

  return (
    <nav className="h-20 border-b border-foreground/5 bg-background/40 backdrop-blur-2xl flex items-center justify-between px-8 z-[60] transition-colors duration-500">
      <div className="flex items-center gap-8">
        {/* LOGO SECTION */}
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary p-0.5 shadow-lg group-hover:scale-110 transition-transform">
            <div className="w-full h-full rounded-[10px] bg-background flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="Algomate Logo" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black text-foreground tracking-tighter group-hover:text-primary transition-colors">ALGOMATE</span>
            <span className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em]">Neural Interface</span>
          </div>
        </Link>

        <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-2xl hidden lg:flex">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_hsl(var(--primary))]" />
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Neural Core Active</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <NeonButton 
          variant="outline" 
          className="hidden sm:flex h-11 px-6 rounded-xl border-white/5 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest"
          onClick={() => navigate('/learning')}
        >
          Academy
        </NeonButton>
      </div>
    </nav>
  );
}

import React, { memo } from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  isActive: boolean;
  isDimmed: boolean;
  onHover: (id: number | null) => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  id, 
  title, 
  description, 
  icon: Icon, 
  isActive, 
  isDimmed,
  onHover 
}) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-xl p-8 cursor-pointer
        flex flex-col items-center text-center
        border transition-all duration-[400ms] cubic-bezier(0.4, 0, 0.2, 1)
        transform-gpu will-change-[transform,height,background-color]
        
        ${isActive 
          ? 'bg-neon border-neon shadow-[0_10px_40px_-10px_rgba(226,246,78,0.3)] h-[340px] md:h-[360px] scale-105 z-10' 
          : 'bg-card border-border hover:border-neon/50 h-[280px] z-0'
        }
        ${isDimmed ? 'opacity-40 blur-[0.5px]' : 'opacity-100'}
      `}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onHover(isActive ? null : id)}
    >
      {/* Icon Container - Removed blur for performance */}
      <div 
        className={`
          transition-all duration-[400ms] cubic-bezier(0.4, 0, 0.2, 1) z-10
          ${isActive ? '-translate-y-2 scale-90' : 'translate-y-6 scale-110'}
        `}
      >
        <div className={`
          p-4 rounded-full transition-colors duration-[400ms]
          ${isActive 
            ? 'bg-black/10 text-black' 
            : 'bg-secondary text-primary'
          }
        `}>
          <Icon size={48} strokeWidth={1.5} />
        </div>
      </div>

      {/* Title */}
      <h3 
        className={`
          font-bold text-2xl mt-6 z-10
          transition-all duration-[400ms] cubic-bezier(0.4, 0, 0.2, 1)
          ${isActive ? 'text-black translate-y-0' : 'text-foreground translate-y-6'}
        `}
      >
        {title}
      </h3>

      {/* Description */}
      <div 
        className={`
          mt-4 z-10 max-w-[90%]
          transition-all duration-[400ms] cubic-bezier(0.4, 0, 0.2, 1)
          ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
        style={{ 
          transitionDelay: isActive ? `${100 + (id * 50)}ms` : '0ms' 
        }}
      >
        <p className="text-black/80 font-medium leading-relaxed">
          {description}
        </p>
      </div>

      {/* Active State: Tech Grid & Scan Effect */}
      <div 
        className={`
          absolute inset-0 pointer-events-none z-0 
          transition-opacity duration-700 ease-in-out
          ${isActive ? 'opacity-100' : 'opacity-0'}
        `}
      >
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />
        {/* Optimized scan animation layer */}
        <div className="absolute inset-x-0 h-[50%] bg-gradient-to-b from-transparent via-black/5 to-transparent animate-feature-scan will-change-transform" />
      </div>

      <style>{`
        @keyframes featureScan {
          0% { transform: translate3d(0, -150%, 0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translate3d(0, 350%, 0); opacity: 0; }
        }
        .animate-feature-scan {
          animation: featureScan 3s linear infinite;
        }
      `}</style>
      
      {/* Gradient Overlay for Card Depth */}
      <div 
        className={`
            absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none transition-opacity duration-[400ms]
            ${isActive ? 'opacity-0' : 'opacity-100 dark:to-black/40'}
        `}
      />
    </div>
  );
};

export default memo(FeatureCard);
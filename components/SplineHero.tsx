import React, { useState, memo } from 'react';
import Spline from '@splinetool/react-spline';
import { Activity } from 'lucide-react';

const SplineHero: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="w-full flex flex-col items-center justify-center pt-8 pb-0 relative z-10 bg-background overflow-hidden contain-paint">
      
      {/* Background Text Layer */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-foreground tracking-tighter drop-shadow-sm opacity-90">
          Hi, Welcome to <br className="md:hidden" /> Aura Bot
        </h1>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon"></div>
        </div>
      )}

      {/* Spline Container - Optimized with contain:content and transform-gpu */}
      <div className="w-full max-w-5xl h-[450px] md:h-[600px] relative transition-opacity duration-700 group z-10 transform-gpu" style={{ opacity: loading ? 0 : 1 }}>
        <Spline 
          scene="https://prod.spline.design/KjnADkCWHnf60S6q/scene.splinecode"
          onLoad={() => setLoading(false)}
          className="w-full h-full"
        />

        {/* Status Badge */}
        <div className="absolute bottom-0 right-0 z-20 pointer-events-none">
           <div className="bg-background pl-6 pt-6 rounded-tl-[2rem]">
              <div className="flex items-center gap-3 px-5 py-3 bg-card/95 border border-border rounded-tl-2xl shadow-sm">
                <Activity size={14} className="text-neon animate-pulse" />
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-muted-foreground">
                  SYSTEM ACTIVE
                </span>
              </div>
           </div>
           
           {/* Decorative Curve Fillers - dynamically colored to background */}
           <div className="absolute -top-6 right-0 w-6 h-6 bg-transparent shadow-[5px_5px_0_0_hsl(var(--background))] rounded-br-xl pointer-events-none"></div>
           <div className="absolute bottom-0 -left-6 w-6 h-6 bg-transparent shadow-[5px_5px_0_0_hsl(var(--background))] rounded-br-xl pointer-events-none"></div>
        </div>
      </div>

      {/* Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none z-10"></div>
    </div>
  );
};

// Memoize to prevent re-renders from parent state changes
export default memo(SplineHero);
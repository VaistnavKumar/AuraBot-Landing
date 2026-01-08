import React, { useEffect, useRef, useState } from 'react';

const AboutSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 } // Trigger when 15% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="vision" 
      ref={sectionRef}
      className="w-full px-6 py-24 md:py-32 relative z-20 bg-background scroll-mt-32 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center perspective-1000">
        
        {/* Animated Title Group */}
        <div className="mb-10 relative">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.1] tracking-tighter">
              {/* Line 1 */}
              <span 
                className={`
                  block transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] transform 
                  ${isVisible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-16 opacity-0 blur-lg'}
                `}
              >
                Meet <span className="text-neon inline-block drop-shadow-[0_0_15px_rgba(226,246,78,0.5)]">Aura</span>.
              </span>
              
              {/* Line 2 */}
              <span 
                className={`
                  block mt-2 md:mt-4 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.25,1,0.5,1)] transform 
                  ${isVisible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-16 opacity-0 blur-lg'}
                `}
              >
                Your Future Companion.
              </span>
            </h1>
        </div>
        
        {/* Animated Description */}
        <p 
          className={`
            text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mb-12 max-w-3xl mx-auto 
            transition-all duration-1000 delay-500 ease-[cubic-bezier(0.25,1,0.5,1)] transform 
            ${isVisible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-12 opacity-0 blur-md'}
          `}
        >
          Aura isn't just a robot; it's a <span className="text-foreground font-medium">sentient presence</span> designed to seamlessly integrate into your life. 
          Built with adaptive synthetic muscle fibers and a cognitive core that learns from your habits, 
          Aura represents the pinnacle of personal robotics.
        </p>

        {/* Animated Buttons */}
        <div 
          className={`
            flex flex-col sm:flex-row gap-5 justify-center items-center 
            transition-all duration-1000 delay-700 ease-[cubic-bezier(0.25,1,0.5,1)] transform 
            ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
          `}
        >
          <button className="group relative px-8 py-4 bg-foreground text-background font-semibold rounded-full text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] active:scale-95 min-w-[200px]">
            <span className="relative z-10">Pre-order Aura</span>
          </button>
          
          <button className="px-8 py-4 bg-transparent border border-border text-foreground font-semibold rounded-full text-lg hover:bg-secondary/50 hover:border-foreground/50 transition-all hover:scale-105 active:scale-95 min-w-[200px]">
            View Specs
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
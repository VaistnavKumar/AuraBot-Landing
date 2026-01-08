import React, { useState, useEffect, useRef } from 'react';
import { Bot, CheckCircle2 } from 'lucide-react';

const ModelsSection: React.FC = () => {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="models" className="w-full px-6 py-24 relative z-20 bg-muted/30 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className={`mb-16 text-center transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-sm font-bold uppercase tracking-widest text-neon mb-2">The Series</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Choose Your Companion</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Model 1 */}
          <div 
            className={`group relative rounded-2xl bg-card border border-border p-8 md:p-12 transition-all duration-1000 delay-200 ease-[cubic-bezier(0.25,1,0.5,1)] hover:shadow-lg hover:border-neon/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="absolute top-8 right-8 bg-secondary px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-foreground">
              Domestic
            </div>
            <div className="mb-6 inline-block p-4 rounded-xl bg-primary/5 text-foreground">
               <Bot size={32} />
            </div>
            <h4 className="text-3xl font-bold text-foreground mb-2">Aura S1</h4>
            <p className="text-muted-foreground mb-8">Perfect for home assistance, education, and companionship.</p>
            
            <div className="space-y-4 mb-10">
              {['Natural Language Processing', 'Household Object Recognition', 'Child-Safe Protocols', '8-Hour Battery Life'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 size={18} className="text-neon" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <button className="w-full py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-neon hover:text-neon-foreground transition-all duration-300">
              Configure S1
            </button>
          </div>

          {/* Model 2 */}
          <div 
             className={`group relative rounded-2xl bg-card border border-border p-8 md:p-12 transition-all duration-1000 delay-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:shadow-lg hover:border-neon/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="absolute top-8 right-8 bg-neon px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-neon-foreground">
              Professional
            </div>
             <div className="mb-6 inline-block p-4 rounded-xl bg-primary/5 text-neon">
               <Bot size={32} />
            </div>
            <h4 className="text-3xl font-bold text-foreground mb-2">Aura Pro X</h4>
            <p className="text-muted-foreground mb-8">Engineered for security, medical assistance, and complex tasks.</p>
            
            <div className="space-y-4 mb-10">
              {['Advanced Neural Networking', 'Real-time Medical Diagnostics', 'Enhanced Structural Integrity', '72-Hour Battery Life'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 size={18} className="text-neon" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <button className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all duration-300">
              Configure Pro X
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelsSection;
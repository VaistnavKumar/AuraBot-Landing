import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, FileText, Settings } from 'lucide-react';

const SupportSection: React.FC = () => {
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
    <section ref={sectionRef} id="support" className="w-full px-6 py-24 relative z-20 bg-background scroll-mt-32 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className={`flex flex-col md:flex-row justify-between items-end mb-16 gap-6 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
             <h2 className="text-sm font-bold uppercase tracking-widest text-neon mb-2">Global Support</h2>
             <h3 className="text-3xl md:text-4xl font-bold text-foreground">We're Online 24/7</h3>
          </div>
          <p className="text-muted-foreground max-w-md text-sm md:text-base">
            Our neural network monitors Aura's performance globally. Need human assistance? Our engineers are standing by.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Settings,
              title: "Diagnostics",
              desc: "Run a remote system check on your unit."
            },
            {
              icon: FileText,
              title: "Documentation",
              desc: "Access user manuals and developer APIs."
            },
            {
              icon: MessageSquare,
              title: "Live Chat",
              desc: "Connect with our support team instantly."
            }
          ].map((item, i) => (
             <div 
               key={i} 
               className={`p-8 rounded-xl bg-card border border-border hover:border-neon/50 hover:shadow-sm transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
               style={{ transitionDelay: `${200 + i * 150}ms` }}
             >
               <item.icon className="text-muted-foreground mb-4 group-hover:text-neon transition-colors" size={28} />
               <h4 className="text-xl font-bold text-foreground mb-2">{item.title}</h4>
               <p className="text-sm text-muted-foreground">{item.desc}</p>
             </div>
          ))}
        </div>

        <div className={`mt-20 p-12 rounded-2xl bg-muted/30 border border-border flex flex-col items-center text-center transition-all duration-1000 delay-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
           <h4 className="text-2xl font-bold text-foreground mb-4">Stay Synchronized</h4>
           <p className="text-muted-foreground mb-8 max-w-lg">
             Subscribe to receive firmware update notifications and new model announcements.
           </p>
           <div className="flex w-full max-w-md gap-2">
             <input 
               type="email" 
               placeholder="Enter your email" 
               className="flex-1 bg-background border border-input rounded-md px-6 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
             />
             <button className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-md hover:opacity-90 transition-opacity">
               Join
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
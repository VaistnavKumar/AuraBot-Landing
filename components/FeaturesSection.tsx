import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Zap, ShieldCheck } from 'lucide-react';
import FeatureCard from './FeatureCard';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Neural Core",
    description: "Powered by a quantum-ready neural engine that processes 50 trillion operations per second, giving Aura human-like adaptability.",
    icon: Cpu
  },
  {
    id: 2,
    title: "Hyper-Motion",
    description: "Fluid hydraulic actuators allow for 360-degree joint rotation, enabling movements that are both precise and organically smooth.",
    icon: Zap
  },
  {
    id: 3,
    title: "Sentient Guard",
    description: "Advanced environmental awareness protocols ensure safety in complex environments, predicting hazards before they occur.",
    icon: ShieldCheck
  }
];

const FeaturesSection: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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
    <section ref={sectionRef} id="technology" className="w-full px-6 py-20 relative z-20 max-w-7xl mx-auto scroll-mt-32">
      <div className={`mb-12 text-center transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-sm font-bold uppercase tracking-widest text-neon mb-2">System Capabilities</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground">Next-Gen Robotics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
        {features.map((feature, index) => (
          <div 
            key={feature.id}
            className={`transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: `${200 + index * 150}ms` }}
          >
            <FeatureCard
              id={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              isActive={hoveredCard === feature.id}
              isDimmed={hoveredCard !== null && hoveredCard !== feature.id}
              onHover={setHoveredCard}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
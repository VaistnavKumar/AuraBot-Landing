import React, { useState, useEffect } from 'react';
import SplineHero from './components/SplineHero';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import ModelsSection from './components/ModelsSection';
import SupportSection from './components/SupportSection';
import { Menu, Search, X, Moon, Sun } from 'lucide-react';
import Lenis from 'lenis';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Initialize theme based on preference or default to dark
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-neon selection:text-neon-foreground overflow-x-hidden font-sans">
      
      {/* Navigation - Optimized: Reduced blur, higher opacity for better FPS over 3D content */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm will-change-transform">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tight text-foreground z-50">
            AURA<span className="text-neon">.BOT</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-muted-foreground">
            <a href="#vision" onClick={(e) => handleNavClick(e, 'vision')} className="hover:text-foreground transition-colors">Vision</a>
            <a href="#technology" onClick={(e) => handleNavClick(e, 'technology')} className="hover:text-foreground transition-colors">Technology</a>
            <a href="#models" onClick={(e) => handleNavClick(e, 'models')} className="hover:text-foreground transition-colors">Models</a>
            <a href="#support" onClick={(e) => handleNavClick(e, 'support')} className="hover:text-foreground transition-colors">Support</a>
          </div>

          <div className="flex items-center gap-3 z-50">
             {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            
            <button 
              onClick={toggleMenu}
              className="p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors md:hidden" 
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay - Optimized: Removed heavy backdrop-blur for smoother open animation */}
        <div 
          className={`
            fixed inset-0 bg-background z-40 md:hidden flex flex-col items-center justify-center gap-8
            transition-all duration-300 ease-out
            ${isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'}
          `}
        >
          <a href="#vision" onClick={(e) => handleNavClick(e, 'vision')} className="text-3xl font-bold text-foreground hover:text-neon transition-colors">Vision</a>
          <a href="#technology" onClick={(e) => handleNavClick(e, 'technology')} className="text-3xl font-bold text-foreground hover:text-neon transition-colors">Technology</a>
          <a href="#models" onClick={(e) => handleNavClick(e, 'models')} className="text-3xl font-bold text-foreground hover:text-neon transition-colors">Models</a>
          <a href="#support" onClick={(e) => handleNavClick(e, 'support')} className="text-3xl font-bold text-foreground hover:text-neon transition-colors">Support</a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 transform-gpu">
        
        {/* Hero Section */}
        <SplineHero />
        
        {/* Vision Section */}
        <AboutSection />
        
        {/* Technology Section */}
        <FeaturesSection />

        {/* Models Section */}
        <ModelsSection />

        {/* Support Section */}
        <SupportSection />

      </main>

      {/* Footer */}
      <footer className="w-full py-10 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-muted-foreground text-sm">
            © 2024 Aura Robotics Industries. All rights reserved.
          </div>
          <div className="flex gap-6 text-muted-foreground text-sm">
            <a href="#" className="hover:text-foreground transition-colors" onClick={(e) => e.preventDefault()}>Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors" onClick={(e) => e.preventDefault()}>Terms</a>
            <a href="#" className="hover:text-foreground transition-colors" onClick={(e) => e.preventDefault()}>Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
import React, { useState, useEffect } from 'react';

export default function DynamicIslandNav({ content }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Nav items: Home, About, What I Do, Experience, Projects, Design, FAQ, Contact
  const navItems = [
    { key: 'home', label: 'Home', href: '#top' },
    { key: 'about', label: 'About', href: '#about' },
    { key: 'services', label: 'What I Do', href: '#services' },
    { key: 'experience', label: 'Experience', href: '#experience' },
    { key: 'projects', label: 'Projects', href: '#works' },
    { key: 'designs', label: 'Design', href: '#designs' },
    { key: 'faq', label: 'FAQ', href: '#faq' },
    { key: 'contact', label: 'Contact', href: '#contact' },
  ];

  // Scroll listener: Only show when reaching the second section (#about)
  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        // Visible once About section is within viewport or scrolled past
        const reachedSecondSection = rect.top <= window.innerHeight * 0.75;
        setIsVisible(reachedSecondSection);
      } else {
        // Fallback if about section is not present
        setIsVisible(window.scrollY > 400);
      }

      // Track active section for highlight
      const sectionTargets = [
        { id: 'top', key: 'home' },
        { id: 'about', key: 'about' },
        { id: 'services', key: 'services' },
        { id: 'skills', key: 'services' },
        { id: 'experience', key: 'experience' },
        { id: 'works', key: 'projects' },
        { id: 'designs', key: 'designs' },
        { id: 'faq', key: 'faq' },
        { id: 'contact', key: 'contact' },
      ];

      for (let i = sectionTargets.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionTargets[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(sectionTargets[i].key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -20, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar Floating Indicators (Coordinates and Frame Count) - Fades in together */}
      <div
        className={`fixed top-6 left-6 right-6 z-40 flex justify-between pointer-events-none select-none font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/50 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <span className="hidden sm:inline-block backdrop-blur-sm px-2.5 py-1 rounded bg-black/30 border border-white/5">
          {content?.coords || "N 06°53' · E 109°40'"}
        </span>
        <span className="hidden sm:inline-block backdrop-blur-sm px-2.5 py-1 rounded bg-black/30 border border-white/5">
          FRAMES · {content?.frames_count || '240'}
        </span>
      </div>

      {/* Dynamic Island Floating Pill Header */}
      {/* Hidden during opening, appears when reaching second scene (#about) */}
      <header
        className={`fixed top-4 md:top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
          isVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
            : 'opacity-0 -translate-y-8 pointer-events-none scale-95'
        }`}
      >
        <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-dark-900/90 backdrop-blur-xl border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-white/20 transition-all duration-300 max-w-[95vw] overflow-x-auto no-scrollbar">
          {/* Navigation Items: Home, About, What I Do, Skills, Projects, Design, Contact */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => handleLinkClick(item.href)}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-neon/15 text-neon font-bold border border-neon/30 shadow-[0_0_12px_oklch(0.92_0.23_128_/_0.25)]'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}

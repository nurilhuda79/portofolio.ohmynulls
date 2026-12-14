import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, ArrowDown, MessageSquare, ArrowRight, FileDown, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ content }) {
  const containerRef = useRef(null);
  const heroContentRef = useRef(null);
  const bgTextRef = useRef(null);
  const photoRef = useRef(null);
  const promptCardRef = useRef(null);

  // Dynamic values with fallbacks
  const accentColor = content?.hero_accent_color || '#E50914';
  const bgText = content?.hero_bg_text || 'PORTFOLIO';
  const heroPhoto = content?.hero_photo || '/fotocard.png';
  const name = content?.hero_headline_name || content?.name || 'NURIL';
  const role = content?.hero_tagline || content?.role || 'WEB DESIGNER & UI/UX CREATOR';
  const bio = content?.hero_bio || 'I design and build stylish, user-focused web experiences with strategy. Passionate about clean design, smooth interactions, and solid performance.';
  const availability = content?.hero_availability || 'AVAILABLE FOR FREELANCE';
  const location = content?.hero_location || 'AVAILABLE WORLDWIDE';

  // Stats
  const statYears = content?.stat_years || '3+';
  const statYearsLabel = content?.stat_years_label || 'YEARS EXPERIENCE';
  const statProjects = content?.stat_projects || '40+';
  const statProjectsLabel = content?.stat_projects_label || 'PROJECTS COMPLETED';
  const statClients = content?.stat_clients || '20+';
  const statClientsLabel = content?.stat_clients_label || 'HAPPY CLIENTS';

  // Floating quote badge
  const quoteBadge = content?.hero_quote_badge || 'Turning ideas into powerful digital experiences.';

  // Scroll reveal prompt
  const scrollPrompt = content?.scroll_prompt_question || 'Apakah Anda butuh bantuan desain & development website?';
  const scrollPromptSub = content?.scroll_prompt_sub || 'Mari diskusikan ide Anda bersama Nuril untuk menciptakan produk digital yang berkesan dan berkinerja tinggi.';

  // CV preview handler
  const [showCvNotice, setShowCvNotice] = useState(false);
  const handleOpenCv = () => {
    if (content?.cv_url && content.cv_url.trim()) {
      window.open(content.cv_url.trim(), '_blank');
    } else {
      setShowCvNotice(true);
      setTimeout(() => setShowCvNotice(false), 5000);
    }
  };

  // GSAP Scroll Animations
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Intro timeline on initial page load
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        bgTextRef.current,
        { opacity: 0, scale: 0.92, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2 }
      )
        .fromTo(
          photoRef.current,
          { opacity: 0, y: 60, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2 },
          '-=0.8'
        )
        .fromTo(
          heroContentRef.current?.querySelectorAll('.stagger-item'),
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          '-=0.6'
        );

      // ScrollTrigger: When scrolling down, reveal the prompt card emerging from below
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=120%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          // Parallax and fade hero out slightly as user scrolls
          if (bgTextRef.current) {
            gsap.set(bgTextRef.current, {
              y: progress * -80,
              opacity: Math.max(0.15, 1 - progress * 1.2)
            });
          }

          if (photoRef.current) {
            gsap.set(photoRef.current, {
              scale: 1 + progress * 0.08,
              y: progress * -40,
              opacity: Math.max(0.2, 1 - progress * 1.1)
            });
          }

          if (heroContentRef.current) {
            gsap.set(heroContentRef.current, {
              opacity: Math.max(0, 1 - progress * 1.8),
              y: progress * -50
            });
          }

          // Bring Prompt Card from bottom into view
          if (promptCardRef.current) {
            // Card starts below screen, enters around progress > 0.35
            const cardProgress = Math.max(0, Math.min(1, (progress - 0.25) / 0.55));
            gsap.set(promptCardRef.current, {
              y: (1 - cardProgress) * 120,
              opacity: Math.min(1, cardProgress * 1.5),
              scale: 0.92 + cardProgress * 0.08,
              pointerEvents: cardProgress > 0.4 ? 'auto' : 'none'
            });
          }
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col justify-between selection:bg-rose-600 selection:text-white"
    >
      {/* Ambient background glow matching accent color */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] rounded-full blur-[160px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: accentColor }}
      />

      {/* ================= LAYER 1: GIANT "PORTFOLIO" BACKGROUND TEXT ================= */}
      <div
        ref={bgTextRef}
        className="absolute inset-x-0 top-12 md:top-8 flex items-center justify-center pointer-events-none select-none z-0 px-4"
      >
        <span
          className="font-display font-black text-[13vw] sm:text-[13.5vw] md:text-[14vw] lg:text-[14.2vw] tracking-tighter leading-none uppercase text-center block max-w-full transition-colors duration-500"
          style={{
            color: accentColor,
            textShadow: `0 0 80px ${accentColor}40`
          }}
        >
          {bgText}
        </span>
      </div>

      {/* ================= LAYER 2: CUTOUT CHARACTER IMAGE (CENTERED IN FRONT OF TEXT) ================= */}
      <div
        ref={photoRef}
        className="absolute inset-x-0 bottom-0 top-16 md:top-10 flex items-end justify-center pointer-events-none z-10 overflow-hidden"
      >
        <img
          src={heroPhoto}
          alt={name}
          className="h-[82vh] md:h-[88vh] lg:h-[94vh] max-w-none object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)] transition-transform duration-300"
          style={{
            maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'destination-in'
          }}
        />
      </div>

      {/* ================= LAYER 3: FOREGROUND METADATA & SIDE INFORMATION ================= */}
      <div
        ref={heroContentRef}
        className="relative z-20 w-full px-6 sm:px-10 md:px-14 lg:px-20 pt-16 pb-8 flex-1 flex flex-col justify-between pointer-events-none"
      >
        {/* Middle Two-Column Grid: Left Profile + Right Stats pushed to the edges */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end my-auto pt-10">
          {/* Left Column: Name & Bio pushed to the far left */}
          <div className="md:col-span-5 lg:col-span-5 space-y-4 pointer-events-auto">
            <div className="stagger-item">
              <span className="font-serif italic text-3xl sm:text-4xl text-white/90 block mb-1">
                Hello, I'm
              </span>
              <h1 className="font-display font-black text-7xl sm:text-8xl md:text-9xl lg:text-[7rem] tracking-tighter leading-[0.82] text-white uppercase">
                {name}
              </h1>
            </div>

            <div className="stagger-item pt-1">
              <div
                className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                {role}
              </div>
              <p className="text-white/75 text-xs sm:text-sm md:text-base font-sans mt-3 leading-relaxed max-w-sm">
                {bio}
              </p>
            </div>

            {/* Availability Pill */}
            <div className="stagger-item pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[11px] font-mono text-white/90">
                <Globe className="w-3.5 h-3.5" style={{ color: accentColor }} />
                <span>{location}</span>
              </div>
            </div>
          </div>

          {/* Spacer Center (Where Nuril's cutout photo stands) */}
          <div className="hidden md:block md:col-span-2 lg:col-span-2" />

          {/* Right Column: Quotes & Stat Counters pushed to the far right */}
          <div className="md:col-span-5 lg:col-span-5 space-y-8 text-right pointer-events-auto">
            {/* Stat Counters Stack (Enlarged) */}
            <div className="space-y-6 pt-2">
              <div className="stagger-item">
                <div className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-none text-white flex items-center justify-end">
                  <span style={{ color: accentColor }}>{statYears}</span>
                </div>
                <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-white/50 mt-1.5">
                  {statYearsLabel}
                </div>
              </div>

              <div className="stagger-item">
                <div className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-none text-white flex items-center justify-end">
                  <span style={{ color: accentColor }}>{statProjects}</span>
                </div>
                <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-white/50 mt-1.5">
                  {statProjectsLabel}
                </div>
              </div>

              <div className="stagger-item">
                <div className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-none text-white flex items-center justify-end">
                  <span style={{ color: accentColor }}>{statClients}</span>
                </div>
                <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-white/50 mt-1.5">
                  {statClientsLabel}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="flex items-center justify-center gap-2 text-white/40 font-mono text-[11px] uppercase tracking-widest stagger-item pt-4">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ color: accentColor }} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>

      {/* ================= SCROLL REVEAL CARD: "APAKAH ANDA BUTUH BANTUAN DESAIN?" ================= */}
      <div
        ref={promptCardRef}
        className="absolute inset-x-4 sm:inset-x-8 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 bottom-12 md:bottom-16 z-30 max-w-2xl w-full p-6 sm:p-8 rounded-[32px] bg-dark-900/90 border border-white/10 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] opacity-0 pointer-events-none text-center transition-all"
        style={{
          boxShadow: `0 20px 70px ${accentColor}18`
        }}
      >
        <div className="flex flex-col items-center">
          {/* Understated intentional label (no AI sparkle badge) */}
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-3">
            COLLABORATION & INQUIRY
          </span>

          {/* Main Question Heading */}
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight">
            {scrollPrompt}
          </h2>

          {/* Subtitle */}
          <p className="text-white/70 text-xs sm:text-sm font-sans mt-2.5 max-w-lg leading-relaxed">
            {scrollPromptSub}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="px-7 py-3 rounded-full font-semibold text-xs text-white flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg"
              style={{
                backgroundColor: content?.btn_primary_color || accentColor,
                boxShadow: `0 10px 30px ${(content?.btn_primary_color || accentColor)}40`
              }}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Hubungi Sekarang</span>
            </a>

            <button
              onClick={handleOpenCv}
              type="button"
              className="px-6 py-3 rounded-full font-semibold text-xs text-white border border-white/15 flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-md"
              style={{
                backgroundColor: content?.btn_cv_color || '#1e293b'
              }}
            >
              <FileDown className="w-4 h-4" />
              <span>{content?.cv_button_text || 'Lihat CV'}</span>
            </button>
          </div>

          {/* CV Notification Toast */}
          {showCvNotice && (
            <div className="mt-4 p-3 px-5 rounded-2xl bg-black/95 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2 shadow-2xl animate-fadeIn max-w-md mx-auto">
              <span>📄 Dokumen CV sedang dalam proses penyusunan. Silakan langsung hubungi via WhatsApp atau Email!</span>
              <button
                onClick={() => setShowCvNotice(false)}
                className="text-white/60 hover:text-white ml-auto p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

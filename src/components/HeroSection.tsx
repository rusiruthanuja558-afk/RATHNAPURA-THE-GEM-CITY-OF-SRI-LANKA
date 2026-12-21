import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Compass, Gem, MapPin, Mountain, Waves } from 'lucide-react';
import { Language } from '../types/content';
import { HERO_SLIDES } from '../data/guide';
import { UI_COPY, t } from '../data/translations';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 900));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle animated gemstone particles on canvas (respects prefers-reduced-motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 2.2 + (i % 4) * 1.4,
      speedY: 0.14 + Math.random() * 0.25,
      speedX: (Math.random() - 0.5) * 0.14,
      alpha: 0.18 + Math.random() * 0.42,
      color: i % 3 === 0 ? '#E4C77B' : i % 3 === 1 ? '#34D399' : '#F8F6F1',
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.008,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.rot += p.rotSpeed;
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.72, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const quickCategories = [
    { id: 'gem-city', icon: Gem, label: UI_COPY.nav.gemCity },
    { id: 'waterfalls', icon: Waves, label: UI_COPY.nav.waterfalls },
    { id: 'nature', icon: Mountain, label: UI_COPY.nav.nature },
    { id: 'map', icon: MapPin, label: UI_COPY.nav.map },
    { id: 'travel-guide', icon: Compass, label: UI_COPY.nav.travelGuide },
  ];

  return (
    <section
      id="home"
      aria-label={t(UI_COPY.heroTitle, lang)}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#041511]"
    >
      {/* Parallax Real Photography Slideshow */}
      <div
        className="absolute inset-0"
        style={{ transform: `translate3d(0, ${scrollY * 0.25}px, 0)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={t(slide.caption, lang)}
              className={`w-full h-full object-cover ${idx === slideIdx ? 'animate-hero-zoom' : ''}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
        {/* Measured luxury contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#041511]/80 via-[#041511]/45 to-[#08120F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041511]/70 via-transparent to-[#041511]/55" />
      </div>

      {/* Animated Gemstone Facet Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
      />

      {/* Spacer for fixed header */}
      <div className="h-24 shrink-0" />

      {/* Center Hero Statement */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center my-auto py-8">
        <p className="text-[13px] sm:text-[15px] tracking-[0.14em] text-[#E4C77B] mb-4 font-medium">
          {t(UI_COPY.heroDualLine, lang)}
        </p>

        <h1 className="font-display font-semibold text-[#F8F6F1] text-balance leading-[1.06] tracking-[0.08em] text-[clamp(2.6rem,6.4vw,5.4rem)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          {t(UI_COPY.heroTitle, lang)}
        </h1>

        <p className="mt-4 font-editorial italic text-[clamp(1.35rem,2.8vw,2.2rem)] text-[#E4C77B] tracking-wide">
          {t(UI_COPY.heroSubtitle, lang)}
        </p>

        <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-[#F8F6F1]/88">
          {t(UI_COPY.heroLead, lang)}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo('tourism')}
            className="px-7 py-3.5 rounded-md bg-[#C9A24B] hover:bg-[#E4C77B] text-[#051410] text-sm font-semibold tracking-wide transition-colors cursor-pointer shadow-[0_12px_28px_-8px_rgba(201,162,75,0.5)] whitespace-nowrap"
          >
            {t(UI_COPY.exploreBtn, lang)}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('gem-city')}
            className="px-7 py-3.5 rounded-md glass-emerald text-[#F8F6F1] hover:text-[#E4C77B] text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
          >
            {t(UI_COPY.discoverGemsBtn, lang)}
          </button>
        </div>

        {/* Slideshow indicators + active caption */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="text-xs text-[#F8F6F1]/75 tracking-wide">
            {t(HERO_SLIDES[slideIdx].caption, lang)}
          </p>
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slideshow">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.image}
                type="button"
                role="tab"
                aria-selected={idx === slideIdx}
                aria-label={`Slide ${idx + 1}: ${s.caption.en}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-9 bg-[#C9A24B]' : 'w-2.5 bg-[#F8F6F1]/35 hover:bg-[#F8F6F1]/65'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Quick Category Navigation + Scroll Indicator */}
      <div className="relative z-10 pb-8 pt-4 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 glass-emerald rounded-xl p-2">
            {quickCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollTo(cat.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-[#F8F6F1]/90 hover:text-[#E4C77B] hover:bg-[#C9A24B]/12 transition-colors cursor-pointer whitespace-nowrap ${
                    idx === quickCategories.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" aria-hidden="true" />
                  <span>{t(cat.label, lang)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => scrollTo('about')}
              aria-label={t(UI_COPY.scrollHint, lang)}
              className="flex flex-col items-center gap-1 text-[11px] tracking-[0.2em] text-[#E4C77B]/85 hover:text-[#E4C77B] cursor-pointer"
            >
              <span>{t(UI_COPY.scrollHint, lang)}</span>
              <ChevronDown className="w-4 h-4 animate-scroll-indicator" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

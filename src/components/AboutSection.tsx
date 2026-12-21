import { useEffect, useRef, useState } from 'react';
import { Language } from '../types/content';
import { ABOUT_PILLARS, ABOUT_STATS } from '../data/heritage';
import { UI_COPY, t } from '../data/translations';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  lang: Language;
}

function AnimatedStat({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const duration = 1200;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutSection({ lang }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
              {t(UI_COPY.sections.aboutEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
              {t(UI_COPY.sections.aboutTitle, lang)}
            </h2>
            <div className="h-px w-20 bg-[#C9A24B] my-6" />

            <div className="space-y-6">
              {ABOUT_PILLARS.map((p) => (
                <div key={p.title.en} className="border-b border-[#064E3B]/12 pb-5 last:border-b-0">
                  <h3 className="text-base font-semibold text-[#064E3B] mb-1.5">
                    {t(p.title, lang)}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2C3A35]">
                    {t(p.body, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl flex-1 min-h-[340px] border border-[#C9A24B]/30">
              <SmartImage
                src="/images/ratnapura_town.jpg"
                alt="Ratnapura city historic clock tower and lush hills"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#041511]/90 via-[#041511]/45 to-transparent text-[#F8F6F1]">
                <p className="text-xs text-[#E4C77B] tracking-wide">6.6828° N · 80.3992° E</p>
                <p className="text-sm font-medium mt-0.5">
                  {lang === 'en'
                    ? 'Capital of Sabaragamuwa Province, southwestern Sri Lanka'
                    : 'සබරගමුව පළාතේ අගනගරය, නිරිතදිග ශ්‍රී ලංකාව'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width verified animated statistics strip */}
        <div className="mt-14 pt-10 border-t border-[#064E3B]/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label.en} className="text-center lg:text-left">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#064E3B]">
                <AnimatedStat
                  target={stat.numericTarget}
                  suffix={stat.suffix}
                  start={visible}
                />
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#3F4E48]">
                {t(stat.label, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { Language } from '../types/content';
import { UI_COPY, t } from '../data/translations';

interface LoadingScreenProps {
  lang: Language;
  visible: boolean;
  onFinish: () => void;
}

export function LoadingScreen({ lang, visible, onFinish }: LoadingScreenProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onFinish, 950);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#041511] text-[#F8F6F1]"
    >
      <div className="relative mb-6">
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          aria-hidden="true"
          className="animate-facet-shimmer"
        >
          <polygon
            points="44,6 76,28 64,78 24,78 12,28"
            stroke="#C9A24B"
            strokeWidth="1.5"
            fill="rgba(6, 78, 59, 0.35)"
          />
          <polygon
            points="44,6 60,28 44,78 28,28"
            stroke="#E4C77B"
            strokeWidth="1"
            fill="rgba(201, 162, 75, 0.14)"
          />
          <line x1="12" y1="28" x2="76" y2="28" stroke="#C9A24B" strokeWidth="1" />
          <line x1="44" y1="6" x2="44" y2="78" stroke="#E4C77B" strokeWidth="0.75" opacity="0.6" />
        </svg>
      </div>
      <p className="font-display text-2xl tracking-[0.28em] text-[#E4C77B]">
        {t(UI_COPY.brand, lang)}
      </p>
      <p className="mt-2 text-xs tracking-[0.2em] text-[#F8F6F1]/70">
        {t(UI_COPY.heroSubtitle, lang)}
      </p>
      <button
        type="button"
        onClick={onFinish}
        className="mt-8 text-xs tracking-widest text-[#C9A24B]/80 hover:text-[#E4C77B] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
      >
        {t(UI_COPY.actions.skipIntro, lang)}
      </button>
    </div>
  );
}

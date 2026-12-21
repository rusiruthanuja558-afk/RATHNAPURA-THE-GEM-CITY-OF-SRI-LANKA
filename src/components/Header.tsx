import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Language } from '../types/content';
import { UI_COPY, t } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: string;
}

const ALL_NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'gem-city', key: 'gemCity' },
  { id: 'history', key: 'history' },
  { id: 'tourism', key: 'tourism' },
  { id: 'waterfalls', key: 'waterfalls' },
  { id: 'nature', key: 'nature' },
  { id: 'religious', key: 'religious' },
  { id: 'culture', key: 'culture' },
  { id: 'food', key: 'food' },
  { id: 'travel-guide', key: 'travelGuide' },
  { id: 'gallery', key: 'gallery' },
  { id: 'map', key: 'map' },
  { id: 'contact', key: 'contact' },
] as const;

const PRIMARY_DESKTOP = [
  { id: 'about', key: 'about' },
  { id: 'gem-city', key: 'gemCity' },
  { id: 'tourism', key: 'tourism' },
  { id: 'waterfalls', key: 'waterfalls' },
  { id: 'map', key: 'map' },
] as const;

const MORE_DESKTOP = [
  { id: 'history', key: 'history' },
  { id: 'nature', key: 'nature' },
  { id: 'religious', key: 'religious' },
  { id: 'culture', key: 'culture' },
  { id: 'food', key: 'food' },
  { id: 'gallery', key: 'gallery' },
  { id: 'travel-guide', key: 'travelGuide' },
  { id: 'contact', key: 'contact' },
] as const;

export function Header({ lang, onChangeLang, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const navTo = (id: string) => {
    setMenuOpen(false);
    setMoreOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#061410]/92 backdrop-blur-md border-b border-[#C9A24B]/25 py-3 shadow-lg'
            : 'bg-gradient-to-b from-[#04120E]/85 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navTo('home');
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#E4C77B] hover:text-[#F8F6F1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
          >
            {t(UI_COPY.brand, lang)}
          </a>

          {/* Zone 2: Concise single-line desktop nav + More dropdown covering all sections */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#F8F6F1]/85"
          >
            {PRIMARY_DESKTOP.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navTo(item.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#E4C77B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded ${
                    isActive ? 'text-[#E4C77B]' : ''
                  }`}
                >
                  {t(UI_COPY.nav[item.key], lang)}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A24B]" />
                  )}
                </a>
              );
            })}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1 py-1 whitespace-nowrap shrink-0 hover:text-[#E4C77B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
              >
                <span>{t(UI_COPY.nav.more, lang)}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-56 rounded-xl glass-emerald py-2 shadow-2xl"
                >
                  {MORE_DESKTOP.map((item) => (
                    <a
                      key={item.id}
                      role="menuitem"
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navTo(item.id);
                      }}
                      className={`block px-4 py-2 text-sm transition-colors hover:bg-[#C9A24B]/15 hover:text-[#E4C77B] ${
                        activeSection === item.id ? 'text-[#E4C77B]' : 'text-[#F8F6F1]/90'
                      }`}
                    >
                      {t(UI_COPY.nav[item.key], lang)}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language Switch + Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-md border border-[#C9A24B]/35 bg-[#081511]/80 p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#C9A24B] text-[#061410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('si')}
                aria-pressed={lang === 'si'}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'si'
                    ? 'bg-[#C9A24B] text-[#061410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                සිං
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t(UI_COPY.actions.menuOpen, lang)}
              className="lg:hidden p-2 rounded-md border border-[#C9A24B]/35 text-[#E4C77B] hover:bg-[#C9A24B]/15 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Full-Index Drawer covering ALL 13+ sections */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[90] bg-[#04120E]/96 backdrop-blur-lg flex flex-col animate-modal-in overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Full navigation menu"
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#C9A24B]/20">
            <span className="font-display text-lg tracking-[0.22em] text-[#E4C77B]">
              {t(UI_COPY.brand, lang)}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t(UI_COPY.actions.menuClose, lang)}
              className="p-2 rounded-md border border-[#C9A24B]/35 text-[#E4C77B] hover:bg-[#C9A24B]/15 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="max-w-md w-full mx-auto px-6 py-8 grid grid-cols-1 gap-1.5">
            {ALL_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navTo(item.id);
                }}
                className={`px-4 py-3 text-base rounded-lg border border-transparent transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#C9A24B]/15 border-[#C9A24B]/40 text-[#E4C77B]'
                    : 'text-[#F8F6F1]/90 hover:bg-[#0E1B17] hover:text-[#E4C77B]'
                }`}
              >
                {t(UI_COPY.nav[item.key], lang)}
              </a>
            ))}
          </nav>

          <div className="mt-auto px-6 py-6 border-t border-[#C9A24B]/20 text-center text-xs text-[#F8F6F1]/60">
            {UI_COPY.footer.credit}
          </div>
        </div>
      )}
    </>
  );
}

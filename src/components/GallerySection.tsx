import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryCategory, Language } from '../types/content';
import { GALLERY_ITEMS } from '../data/guide';
import { UI_COPY, t } from '../data/translations';
import { filterGallery } from '../utils/filters';
import { SmartImage } from './SmartImage';

interface GallerySectionProps {
  lang: Language;
}

const CATEGORIES: { key: GalleryCategory; label: { en: string; si: string } }[] = [
  { key: 'all', label: { en: 'All', si: 'සියල්ල' } },
  { key: 'gems', label: { en: 'Gems', si: 'මැණික්' } },
  { key: 'waterfalls', label: { en: 'Waterfalls', si: 'දිය ඇලි' } },
  { key: 'nature', label: { en: 'Nature', si: 'ස්වභාවධර්මය' } },
  { key: 'heritage', label: { en: 'Heritage', si: 'උරුමය' } },
  { key: 'culture', label: { en: 'Culture', si: 'සංස්කෘතිය' } },
  { key: 'food', label: { en: 'Food', si: 'ආහාර' } },
];

export function GallerySection({ lang }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(() => filterGallery(GALLERY_ITEMS, category), [category]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="bg-[#08120F] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
              {t(UI_COPY.sections.galleryEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
              {t(UI_COPY.sections.galleryTitle, lang)}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Filter gallery category' : 'ගැලරි වර්ගය තෝරන්න'}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#0E1E19] border border-[#C9A24B]/25"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                aria-pressed={category === cat.key}
                onClick={() => {
                  setCategory(cat.key);
                  setLightboxIdx(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat.key
                    ? 'bg-[#C9A24B] text-[#051410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Clean CSS columns masonry gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {items.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative block w-full break-inside-avoid rounded-xl overflow-hidden bg-[#0E1E19] border border-[#C9A24B]/22 hover:border-[#E4C77B]/65 transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C77B]"
            >
              <SmartImage
                src={photo.image}
                alt={t(photo.title, lang)}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  photo.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : photo.aspect === 'square'
                      ? 'aspect-square'
                      : 'aspect-[16/10]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04120E]/90 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-sm font-medium text-[#F8F6F1]">{t(photo.title, lang)}</p>
                <p className="text-[11px] text-[#E4C77B] mt-0.5">{t(photo.location, lang)}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#F8F6F1]/55">
          {t(UI_COPY.footer.photoNote, lang)}
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title, lang)}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[110] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={t(UI_COPY.actions.close, lang)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-[#0E1E19] border border-[#C9A24B]/45 text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#04120E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0E1E19]/90 border border-[#C9A24B]/40 text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#04120E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % items.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0E1E19]/90 border border-[#C9A24B]/40 text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#04120E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center animate-modal-in"
          >
            <img
              src={activePhoto.image}
              alt={t(activePhoto.title, lang)}
              className="max-h-[74vh] w-auto rounded-lg border border-[#C9A24B]/30 object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 text-center max-w-2xl">
              <h3 className="font-display text-lg sm:text-xl text-[#F8F6F1]">
                {t(activePhoto.title, lang)}
              </h3>
              <p className="text-xs text-[#E4C77B] mt-1">
                {t(activePhoto.location, lang)} · {activePhoto.credit} ({activePhoto.license})
              </p>
              <p className="text-[11px] text-[#F8F6F1]/55 mt-1 tabular-nums">
                {lightboxIdx + 1} / {items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

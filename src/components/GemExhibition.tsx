import { useEffect, useState } from 'react';
import { ArrowUpRight, Gem, X } from 'lucide-react';
import { GemstoneItem, Language } from '../types/content';
import { GEMSTONES, GEM_HERITAGE_PILLARS } from '../data/gems';
import { UI_COPY, t } from '../data/translations';
import { SmartImage } from './SmartImage';

interface GemExhibitionProps {
  lang: Language;
}

export function GemExhibition({ lang }: GemExhibitionProps) {
  const [selected, setSelected] = useState<GemstoneItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="gem-city"
      className="relative bg-[#071410] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
              {t(UI_COPY.sections.gemsEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
              {t(UI_COPY.sections.gemsTitle, lang)}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F8F6F1]/78 leading-relaxed">
              {t(UI_COPY.sections.gemsSub, lang)}
            </p>
          </div>
          <p className="text-xs text-[#C9A24B]/90 tracking-wide shrink-0">
            8 {lang === 'en' ? 'Exhibition Specimens · Click to inspect' : 'ප්‍රදර්ශන නිදර්ශක · පරීක්ෂාවට ක්ලික් කරන්න'}
          </p>
        </div>

        {/* 8 Interactive Gemstone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GEMSTONES.map((gem) => (
            <button
              key={gem.id}
              type="button"
              onClick={() => setSelected(gem)}
              className="group text-left rounded-xl overflow-hidden bg-[#0E1E19] gold-border-glow flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C77B]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#050C0A]">
                <SmartImage
                  src={gem.image}
                  alt={`${gem.name.en} (${gem.name.si})`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E19] via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#E4C77B]/85 tracking-wide">
                  <span>{t(gem.mineralFamily, lang)}</span>
                  <span className="tabular-nums">Mohs {gem.mohsHardness}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F8F6F1] group-hover:text-[#E4C77B] transition-colors">
                  {t(gem.name, lang)}
                </h3>
                {lang === 'en' && (
                  <p className="text-[13px] leading-snug text-[#C9A24B]/90 mt-1">{gem.sinhalaSubtitle}</p>
                )}
                <p className="mt-3 text-xs sm:text-[13px] text-[#F8F6F1]/72 line-clamp-3 leading-relaxed">
                  {t(gem.description, lang)}
                </p>
                <div className="mt-auto pt-4 flex items-center justify-between text-xs font-medium text-[#E4C77B]">
                  <span>{t(UI_COPY.actions.exploreMore, lang)}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mining, Cutting & Heritage Split Feature */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-12 border-t border-[#C9A24B]/20">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#C9A24B]/30 min-h-[320px] relative">
            <SmartImage
              src="/images/gem_mining_pelmadulla.jpg"
              alt="Hand-sorting washed gem gravel in Pelmadulla, Ratnapura District"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#04120E]/92 via-[#04120E]/50 to-transparent">
              <p className="text-xs text-[#E4C77B]">
                {lang === 'en'
                  ? 'Pelmadulla, Ratnapura District · Wikimedia Commons (2026)'
                  : 'පැල්මඩුල්ල, රත්නපුර දිස්ත්‍රික්කය · Wikimedia Commons (2026)'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            {GEM_HERITAGE_PILLARS.map((pillar, i) => (
              <div
                key={pillar.id}
                className="pb-6 border-b border-[#C9A24B]/15 last:border-b-0 last:pb-0"
              >
                <p className="text-xs text-[#C9A24B] font-medium mb-1">
                  0{i + 1}.
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8F6F1]">
                  {t(pillar.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F6F1]/78">
                  {t(pillar.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Gemstone Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(selected.name, lang)}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in w-full max-w-4xl rounded-2xl bg-[#0D1B16] border border-[#C9A24B]/45 overflow-hidden shadow-2xl my-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative bg-[#050B09] min-h-[260px]">
                <SmartImage
                  src={selected.image}
                  alt={t(selected.name, lang)}
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent">
                  <p className="text-[11px] text-[#F8F6F1]/75">{selected.imageCredit}</p>
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col max-h-[85vh] overflow-y-auto">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#E4C77B]">
                      <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(selected.mineralFamily, lang)}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#F8F6F1]">
                      {t(selected.name, lang)}
                    </h3>
                    <p className="text-sm text-[#C9A24B] mt-0.5">
                      {lang === 'en' ? selected.sinhalaSubtitle : selected.name.en}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label={t(UI_COPY.actions.close, lang)}
                    className="p-2 rounded-md border border-[#C9A24B]/30 text-[#E4C77B] hover:bg-[#C9A24B]/15 cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 py-4 border-y border-[#C9A24B]/20 text-xs">
                  <div>
                    <dt className="text-[#F8F6F1]/55">
                      {lang === 'en' ? 'Mohs Hardness' : 'මෝස් දෘඪතාව'}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#E4C77B] tabular-nums">
                      {selected.mohsHardness}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#F8F6F1]/55">
                      {lang === 'en' ? 'Crystal System' : 'ස්ඵටික පද්ධතිය'}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#F8F6F1]">
                      {t(selected.crystalSystem, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#F8F6F1]/82">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#E4C77B] mb-1">
                      {lang === 'en' ? 'Overview' : 'හැඳින්වීම'}
                    </h4>
                    <p>{t(selected.description, lang)}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#E4C77B] mb-1">
                      {lang === 'en' ? 'Natural Characteristics' : 'ස්වභාවික ලක්ෂණ'}
                    </h4>
                    <p>{t(selected.characteristics, lang)}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#E4C77B] mb-1">
                      {lang === 'en' ? 'Colour Variations' : 'වර්ණ විචලනයන්'}
                    </h4>
                    <p>{t(selected.colourVariations, lang)}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#E4C77B] mb-1">
                      {lang === 'en' ? 'Historical Importance' : 'ඓතිහාසික වැදගත්කම'}
                    </h4>
                    <p>{t(selected.historicalImportance, lang)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

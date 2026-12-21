import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, MapPin, Search, X } from 'lucide-react';
import { AttractionItem, AttractionScope, Language } from '../types/content';
import { ATTRACTIONS } from '../data/attractions';
import { UI_COPY, t } from '../data/translations';
import { buildDirectionsUrl, filterAttractions } from '../utils/filters';
import { SmartImage } from './SmartImage';

interface AttractionsSectionProps {
  lang: Language;
  externalSelected?: AttractionItem | null;
  onClearExternalSelected?: () => void;
}

export function AttractionsSection({
  lang,
  externalSelected,
  onClearExternalSelected,
}: AttractionsSectionProps) {
  const [scope, setScope] = useState<'all' | AttractionScope>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AttractionItem | null>(null);

  useEffect(() => {
    if (externalSelected) {
      setSelected(externalSelected);
      onClearExternalSelected?.();
    }
  }, [externalSelected, onClearExternalSelected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered = useMemo(
    () => filterAttractions(ATTRACTIONS, scope, query),
    [scope, query]
  );

  const cityCount = ATTRACTIONS.filter((a) => a.scope === 'city').length;
  const districtCount = ATTRACTIONS.filter((a) => a.scope === 'district').length;

  return (
    <section
      id="tourism"
      className="bg-[#08120F] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
              {t(UI_COPY.sections.attractionsEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
              {t(UI_COPY.sections.attractionsTitle, lang)}
            </h2>
          </div>

          {/* Search & Scope Tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#C9A24B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={lang === 'en' ? 'Search attractions' : 'ආකර්ෂණ සොයන්න'}
                placeholder={lang === 'en' ? 'Search places...' : 'ස්ථාන සොයන්න...'}
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm rounded-md bg-[#0E1E19] border border-[#C9A24B]/30 text-[#F8F6F1] placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#E4C77B]"
              />
            </div>

            <div
              role="group"
              aria-label={lang === 'en' ? 'Filter by location scope' : 'ප්‍රදේශය අනුව පෙරහන'}
              className="flex items-center p-1 rounded-md bg-[#0E1E19] border border-[#C9A24B]/25"
            >
              {[
                { key: 'all' as const, label: `${t(UI_COPY.actions.viewAll, lang)} (${ATTRACTIONS.length})` },
                { key: 'city' as const, label: `${t(UI_COPY.actions.cityFilter, lang)} (${cityCount})` },
                { key: 'district' as const, label: `${t(UI_COPY.actions.districtFilter, lang)} (${districtCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={scope === tab.key}
                  onClick={() => setScope(tab.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    scope === tab.key
                      ? 'bg-[#C9A24B] text-[#051410]'
                      : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center rounded-xl border border-[#C9A24B]/20 bg-[#0E1B17]">
            <p className="text-sm text-[#F8F6F1]/75">
              {lang === 'en'
                ? 'No matching attractions found. Try clearing your search filter.'
                : 'ගැළපෙන ස්ථාන හමු නොවීය. සෙවුම වෙනස් කර බලන්න.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScope('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#051410] bg-[#C9A24B] rounded-md cursor-pointer"
            >
              {lang === 'en' ? 'Reset Filters' : 'පෙරහන් ඉවත් කරන්න'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-xl overflow-hidden bg-[#0E1B17] gold-border-glow flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#050C0A]">
                  <SmartImage
                    src={item.image}
                    alt={t(item.name, lang)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B17]/90 via-transparent to-transparent" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[11px] font-medium text-[#E4C77B] tracking-wide">
                    {item.scope === 'city'
                      ? lang === 'en'
                        ? 'Ratnapura City'
                        : 'රත්නපුර නගරය'
                      : lang === 'en'
                        ? 'Ratnapura District'
                        : 'රත්නපුර දිස්ත්‍රික්කය'}
                    <span aria-hidden="true"> · </span>
                    <span className="capitalize">{item.category}</span>
                  </p>

                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F8F6F1]">
                    {t(item.name, lang)}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#F8F6F1]/65">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" aria-hidden="true" />
                    <span className="truncate">{t(item.location, lang)}</span>
                  </p>

                  <p className="mt-3 text-sm text-[#F8F6F1]/78 leading-relaxed line-clamp-3">
                    {t(item.summary, lang)}
                  </p>

                  <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="flex-1 min-w-[120px] px-4 py-2 rounded-md bg-[#C9A24B] hover:bg-[#E4C77B] text-[#051410] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t(UI_COPY.actions.exploreMore, lang)}
                    </button>
                    <a
                      href={buildDirectionsUrl(item.coordinates[0], item.coordinates[1])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-md border border-[#C9A24B]/35 text-[#E4C77B] hover:bg-[#C9A24B]/12 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <span>{lang === 'en' ? 'Directions' : 'මාර්ගය'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Detailed Attraction View Modal */}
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
            className="animate-modal-in w-full max-w-4xl rounded-2xl bg-[#0D1B16] border border-[#C9A24B]/45 overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
          >
            <div className="relative h-60 sm:h-72 shrink-0 bg-[#050C0A]">
              <SmartImage
                src={selected.image}
                alt={t(selected.name, lang)}
                className="w-full h-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B16] via-[#0D1B16]/35 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t(UI_COPY.actions.close, lang)}
                className="absolute top-4 right-4 p-2 rounded-md bg-[#04120E]/80 border border-[#C9A24B]/40 text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#04120E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-xs text-[#E4C77B] tracking-wide">
                  {selected.scope === 'city'
                    ? t(UI_COPY.actions.cityFilter, lang)
                    : t(UI_COPY.actions.districtFilter, lang)}
                  {' · '}
                  {t(selected.distanceFromCity, lang)}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F8F6F1]">
                  {t(selected.name, lang)}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#C9A24B]/20 text-xs text-[#F8F6F1]/75">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C9A24B]" aria-hidden="true" />
                  {t(selected.location, lang)}
                </span>
                <span className="tabular-nums">
                  {selected.coordinates[0].toFixed(4)}° N, {selected.coordinates[1].toFixed(4)}° E
                </span>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#F8F6F1]/85">
                {t(selected.details, lang)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#E4C77B] mb-2">
                    {lang === 'en' ? 'Highlights' : 'විශේෂාංග'}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#F8F6F1]/80 list-disc pl-5">
                    {selected.highlights.map((h) => (
                      <li key={h.en}>{t(h, lang)}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 text-sm">
                  {selected.elevationOrSize && (
                    <div>
                      <p className="text-xs text-[#E4C77B] font-semibold">
                        {lang === 'en' ? 'Scale / Elevation' : 'උස / විශාලත්වය'}
                      </p>
                      <p className="text-[#F8F6F1]/80 mt-0.5">{t(selected.elevationOrSize, lang)}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-[#E4C77B] font-semibold">
                      {lang === 'en' ? 'Best Time to Visit' : 'සංචාරයට සුදුසුම කාලය'}
                    </p>
                    <p className="text-[#F8F6F1]/80 mt-0.5">{t(selected.bestTime, lang)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#E4C77B] font-semibold">
                      {lang === 'en' ? 'Visitor Tips' : 'සංචාරක උපදෙස්'}
                    </p>
                    <p className="text-[#F8F6F1]/80 mt-0.5">{t(selected.tips, lang)}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C9A24B]/20 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] text-[#F8F6F1]/55">{selected.imageCredit}</p>
                <a
                  href={buildDirectionsUrl(selected.coordinates[0], selected.coordinates[1])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-md bg-[#C9A24B] hover:bg-[#E4C77B] text-[#051410] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>{t(UI_COPY.actions.directions, lang)}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

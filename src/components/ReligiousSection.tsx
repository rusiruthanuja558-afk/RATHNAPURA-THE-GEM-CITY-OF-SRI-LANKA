import { ExternalLink, MapPin } from 'lucide-react';
import { Language } from '../types/content';
import { RELIGIOUS_SITES } from '../data/heritage';
import { UI_COPY, t } from '../data/translations';
import { buildMapsSearchUrl } from '../utils/filters';
import { SmartImage } from './SmartImage';

interface ReligiousSectionProps {
  lang: Language;
}

export function ReligiousSection({ lang }: ReligiousSectionProps) {
  return (
    <section
      id="religious"
      className="bg-[#08120F] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
            {t(UI_COPY.sections.religiousEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
            {t(UI_COPY.sections.religiousTitle, lang)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F8F6F1]/78 leading-relaxed">
            {lang === 'en'
              ? 'Ratnapura honours a centuries-old tradition of peaceful coexistence — Buddhist temples, Maha Saman Devalaya, Hindu kovils, mosques, churches, and the multi-faith pilgrimage of Sri Pada.'
              : 'බෞද්ධ විහාරස්ථාන, මහා සමන් දේවාලය, හින්දු කෝවිල්, මුස්ලිම් පල්ලි, කිතුනු දේවස්ථාන සහ සර්ව ආගමික ශ්‍රී පාද වන්දනාව හරහා රත්නපුරය සාමකාමී සහජීවනය සුරකී.'}
          </p>
        </div>

        {/* Highlighted sacred photo banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {RELIGIOUS_SITES.slice(0, 2).map((site) => (
            <article
              key={site.id}
              className="rounded-2xl overflow-hidden bg-[#0E1B17] gold-border-glow flex flex-col"
            >
              {site.image && (
                <div className="aspect-[16/10] overflow-hidden bg-[#050C0A]">
                  <SmartImage
                    src={site.image}
                    alt={t(site.name, lang)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#E4C77B] font-medium">
                  {t(site.traditionLabel, lang)}
                </p>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#F8F6F1]">
                  {t(site.name, lang)}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#F8F6F1]/65">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A24B]" aria-hidden="true" />
                  {t(site.location, lang)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#F8F6F1]/80">
                  {t(site.description, lang)}
                </p>
                <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A24B]/18">
                  <span className="text-xs text-[#E4C77B]/90">{t(site.festival, lang)}</span>
                  <a
                    href={buildMapsSearchUrl(site.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E4C77B] hover:text-[#F8F6F1]"
                  >
                    <span>{t(UI_COPY.actions.searchMaps, lang)}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Remaining Multi-Faith Traditions in balanced clean hairline grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {RELIGIOUS_SITES.slice(2).map((site) => (
            <article
              key={site.id}
              className="rounded-xl p-6 bg-[#0E1B17] border border-[#C9A24B]/22 flex flex-col"
            >
              <p className="text-xs text-[#E4C77B] font-medium">
                {t(site.traditionLabel, lang)}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#F8F6F1]">
                {t(site.name, lang)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#F8F6F1]/75">
                {t(site.description, lang)}
              </p>
              <p className="mt-4 pt-3 border-t border-[#C9A24B]/15 text-[11px] text-[#C9A24B]">
                {t(site.festival, lang)}
              </p>
              <a
                href={buildMapsSearchUrl(site.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#E4C77B] hover:text-[#F8F6F1]"
              >
                <span>{t(UI_COPY.actions.searchMaps, lang)}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

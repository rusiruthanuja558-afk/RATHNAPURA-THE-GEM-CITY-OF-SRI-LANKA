import { ExternalLink } from 'lucide-react';
import { Language } from '../types/content';
import { BUSINESS_CATEGORIES } from '../data/guide';
import { UI_COPY, t } from '../data/translations';
import { buildMapsSearchUrl } from '../utils/filters';

interface BusinessesSectionProps {
  lang: Language;
}

export function BusinessesSection({ lang }: BusinessesSectionProps) {
  return (
    <section
      id="businesses"
      className="bg-[#051712] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
            {t(UI_COPY.sections.businessesEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
            {t(UI_COPY.sections.businessesTitle, lang)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F8F6F1]/78 leading-relaxed">
            {lang === 'en'
              ? 'To ensure accuracy and protect travellers, this guide avoids unverified listings, prices, or contact numbers. Use the verified Google Maps directory links below to browse live ratings, addresses, and opening hours.'
              : 'සංචාරකයන්ගේ ආරක්ෂාව සහ නිවැරදි තොරතුරු සඳහා සත්‍යාපනය නොකළ නම්, මිල ගණන් හෝ දුරකථන අංක මෙහි ඇතුළත් කර නොමැත. සජීවී සේවා, ලිපින සහ වේලාවන් සඳහා පහත Google Maps සබැඳි භාවිතා කරන්න.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_CATEGORIES.map((cat, idx) => (
            <article
              key={cat.id}
              className="rounded-xl p-6 bg-[#0E1E19] gold-border-glow flex flex-col"
            >
              <p className="text-xs text-[#C9A24B] font-medium tabular-nums">0{idx + 1}.</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F8F6F1]">
                {t(cat.name, lang)}
              </h3>
              <p className="mt-3 text-sm text-[#F8F6F1]/80 leading-relaxed">
                {t(cat.description, lang)}
              </p>
              <p className="mt-4 pt-3 border-t border-[#C9A24B]/15 text-xs text-[#E4C77B]/85 leading-relaxed">
                {t(cat.guidance, lang)}
              </p>
              <div className="mt-auto pt-5">
                <a
                  href={buildMapsSearchUrl(cat.mapsSearchQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#C9A24B]/40 text-xs font-medium text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#051410] transition-colors whitespace-nowrap"
                >
                  <span>{t(UI_COPY.actions.searchMaps, lang)}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ExternalLink, MapPin } from 'lucide-react';
import { Language } from '../types/content';
import { WATERFALLS } from '../data/attractions';
import { UI_COPY, t } from '../data/translations';
import { buildDirectionsUrl } from '../utils/filters';
import { SmartImage } from './SmartImage';

interface WaterfallsSectionProps {
  lang: Language;
}

export function WaterfallsSection({ lang }: WaterfallsSectionProps) {
  return (
    <section
      id="waterfalls"
      className="bg-[#051712] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
            {t(UI_COPY.sections.waterfallsEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
            {t(UI_COPY.sections.waterfallsTitle, lang)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F8F6F1]/75 leading-relaxed">
            {lang === 'en'
              ? 'Monsoon-fed cascades carving emerald gorges from Kuruwita to Belihuloya.'
              : 'කුරුවිට සිට බෙලිහුල්ඔය දක්වා හරිත නිම්න ඔස්සේ කඩා හැලෙන සුන්දර දිය ඇලි.'}
          </p>
        </div>

        <div className="space-y-8">
          {WATERFALLS.map((fall, idx) => (
            <article
              key={fall.id}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#0E1E19] gold-border-glow items-stretch"
            >
              <div
                className={`lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <SmartImage
                  src={fall.image}
                  alt={t(fall.name, lang)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-xs text-[#E4C77B] font-medium">
                  {fall.elevationOrSize ? t(fall.elevationOrSize, lang) : ''} · {t(fall.distanceFromCity, lang)}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F8F6F1]">
                  {t(fall.name, lang)}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F8F6F1]/65">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A24B]" aria-hidden="true" />
                  {t(fall.location, lang)}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#F8F6F1]/82">
                  {t(fall.details, lang)}
                </p>

                <div className="mt-5 pt-4 border-t border-[#C9A24B]/18 text-xs text-[#F8F6F1]/75 space-y-1.5">
                  <p>
                    <strong className="text-[#E4C77B]">
                      {lang === 'en' ? 'Travel Tip: ' : 'සංචාරක උපදෙස: '}
                    </strong>
                    {t(fall.tips, lang)}
                  </p>
                  <p>
                    <strong className="text-[#E4C77B]">
                      {lang === 'en' ? 'Best Season: ' : 'සුදුසුම කාලය: '}
                    </strong>
                    {t(fall.bestTime, lang)}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={buildDirectionsUrl(fall.coordinates[0], fall.coordinates[1])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A24B] hover:bg-[#E4C77B] text-[#051410] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.actions.directions, lang)}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

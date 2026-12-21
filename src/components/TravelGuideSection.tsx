import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Language } from '../types/content';
import {
  ITINERARY_ONE_DAY,
  ITINERARY_TWO_DAY,
  SAFETY_TIPS,
  TRANSPORT_MODES,
} from '../data/guide';
import { UI_COPY, t } from '../data/translations';
import { buildMapsSearchUrl } from '../utils/filters';

interface TravelGuideSectionProps {
  lang: Language;
}

export function TravelGuideSection({ lang }: TravelGuideSectionProps) {
  const [itineraryTab, setItineraryTab] = useState<'one' | 'two'>('one');
  const activeDays = itineraryTab === 'one' ? ITINERARY_ONE_DAY : ITINERARY_TWO_DAY;

  return (
    <section
      id="travel-guide"
      className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
            {t(UI_COPY.sections.guideEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
            {t(UI_COPY.sections.guideTitle, lang)}
          </h2>
        </div>

        {/* How to Reach & Transport */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {TRANSPORT_MODES.map((mode, idx) => (
            <div
              key={mode.id}
              className="rounded-xl p-6 bg-white border border-[#064E3B]/12 shadow-sm flex flex-col"
            >
              <p className="text-xs font-semibold text-[#8E6F24] tabular-nums">0{idx + 1}.</p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#064E3B]">
                {t(mode.title, lang)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2C3A35]">
                {t(mode.summary, lang)}
              </p>
              <p className="mt-auto pt-4 text-xs font-medium text-[#064E3B]">
                {t(mode.duration, lang)}
              </p>
            </div>
          ))}
        </div>

        {/* Suggested Itineraries Switcher */}
        <div className="rounded-2xl bg-[#071612] text-[#F8F6F1] p-6 sm:p-10 border border-[#C9A24B]/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C9A24B]/20">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F8F6F1]">
                {lang === 'en' ? 'Suggested Travel Itineraries' : 'යෝජිත සංචාරක කාලසටහන්'}
              </h3>
              <p className="text-xs text-[#E4C77B]/85 mt-1">
                {lang === 'en'
                  ? 'Practical routes connecting city heritage, waterfalls, rainforests, and safaris.'
                  : 'නගර උරුමය, දිය ඇලි, වැසි වනාන්තර සහ සෆාරි සම්බන්ධ කරන ප්‍රායෝගික මාර්ග.'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Itinerary duration"
              className="flex items-center p-1 rounded-md bg-[#0F231C] border border-[#C9A24B]/30 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={itineraryTab === 'one'}
                onClick={() => setItineraryTab('one')}
                className={`px-4 py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  itineraryTab === 'one'
                    ? 'bg-[#C9A24B] text-[#051410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                {lang === 'en' ? '1-Day Plan' : 'එක්දින සැලසුම'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={itineraryTab === 'two'}
                onClick={() => setItineraryTab('two')}
                className={`px-4 py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  itineraryTab === 'two'
                    ? 'bg-[#C9A24B] text-[#051410]'
                    : 'text-[#F8F6F1]/80 hover:text-[#E4C77B]'
                }`}
              >
                {lang === 'en' ? '2-Day Plan' : 'දෙදින සැලසුම'}
              </button>
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 ${
              activeDays.length > 1 ? 'lg:grid-cols-2' : ''
            } gap-8`}
          >
            {activeDays.map((day) => (
              <div key={day.id}>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#E4C77B]">
                  {t(day.dayLabel, lang)}
                </p>
                <h4 className="mt-1 font-display text-xl font-semibold text-[#F8F6F1]">
                  {t(day.title, lang)}
                </h4>

                <ol className="mt-5 space-y-4">
                  {day.stops.map((stop) => (
                    <li
                      key={`${day.id}-${stop.time}-${stop.title.en}`}
                      className="flex gap-4 pb-4 border-b border-[#C9A24B]/15 last:border-b-0"
                    >
                      <span className="font-mono text-xs font-semibold text-[#E4C77B] tabular-nums shrink-0 pt-0.5 w-12">
                        {stop.time}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#F8F6F1]">
                          {t(stop.title, lang)}
                        </p>
                        <p className="text-xs text-[#F8F6F1]/75 mt-0.5 leading-relaxed">
                          {t(stop.note, lang)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#C9A24B]/20 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#F8F6F1]/70">
              {lang === 'en'
                ? 'Route timings depend on weather, traffic, and seasonal pilgrimage dates.'
                : 'ගමන් වේලාවන් කාලගුණය, රථවාහන තදබදය සහ වන්දනා කාලය අනුව වෙනස් විය හැක.'}
            </p>
            <a
              href={buildMapsSearchUrl('Colombo to Ratnapura route A4 Sri Lanka')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#C9A24B]/40 text-xs font-medium text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#051410] transition-colors whitespace-nowrap"
            >
              <span>{lang === 'en' ? 'Open A4 Route on Google Maps' : 'A4 මාර්ගය Google Maps හි බලන්න'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Safety & Responsible Tourism */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SAFETY_TIPS.map((tip) => (
            <div
              key={tip.en}
              className="flex items-start gap-3 p-5 rounded-xl bg-white border border-[#064E3B]/12"
            >
              <ShieldCheck className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#2C3A35] leading-relaxed">{t(tip, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

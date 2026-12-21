import { Language } from '../types/content';
import { HISTORY_TIMELINE } from '../data/heritage';
import { UI_COPY, t } from '../data/translations';
import { SmartImage } from './SmartImage';

interface HistoryTimelineProps {
  lang: Language;
}

export function HistoryTimeline({ lang }: HistoryTimelineProps) {
  return (
    <section
      id="history"
      className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
            {t(UI_COPY.sections.historyEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
            {t(UI_COPY.sections.historyTitle, lang)}
          </h2>
          <div className="h-px w-20 bg-[#C9A24B] mt-5" />
        </div>

        <div className="relative">
          {/* Vertical gold spine on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#C9A24B]/45"
          />

          <div className="space-y-10 md:space-y-14">
            {HISTORY_TIMELINE.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <article
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative"
                >
                  {/* Node marker on spine */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-[#064E3B] border-2 border-[#C9A24B] z-10"
                  />

                  <div
                    className={
                      isLeft
                        ? 'md:pr-8 md:text-right order-2 md:order-1'
                        : 'md:pl-8 md:col-start-2 order-2'
                    }
                  >
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#8E6F24] tabular-nums">
                      {t(item.period, lang)} · {t(item.era, lang)}
                    </p>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#081C15]">
                      {t(item.title, lang)}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#2C3A35]">
                      {t(item.summary, lang)}
                    </p>
                  </div>

                  {item.image && (
                    <div
                      className={
                        isLeft
                          ? 'md:pl-8 md:col-start-2 order-1 md:order-2'
                          : 'md:pr-8 md:col-start-1 md:row-start-1 order-1'
                      }
                    >
                      <div className="rounded-xl overflow-hidden border border-[#C9A24B]/30 shadow-md aspect-[16/10] bg-[#E8E3D8]">
                        <SmartImage
                          src={item.image}
                          alt={t(item.title, lang)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

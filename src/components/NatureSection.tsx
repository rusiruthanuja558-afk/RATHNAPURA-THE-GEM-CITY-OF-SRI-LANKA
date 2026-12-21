import { Language } from '../types/content';
import { NATURE_PILLARS } from '../data/heritage';
import { UI_COPY, t } from '../data/translations';
import { SmartImage } from './SmartImage';

interface NatureSectionProps {
  lang: Language;
}

export function NatureSection({ lang }: NatureSectionProps) {
  return (
    <section
      id="nature"
      className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-28 border-t border-[#C9A24B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
            {t(UI_COPY.sections.natureEyebrow, lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
            {t(UI_COPY.sections.natureTitle, lang)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#2C3A35] leading-relaxed">
            {lang === 'en'
              ? 'Rarely does a single district unite UNESCO primary rainforest, sacred cloud forests, river catchments, and wild elephant plains.'
              : 'යුනෙස්කෝ වැසි වනාන්තර, පූජනීය වලාකුළු වනාන්තර, ගංගා පද්ධති සහ වන අලි නිම්න එකම දිස්ත්‍රික්කයක පිහිටි සුවිශේෂී පරිසර පද්ධතියකි.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {NATURE_PILLARS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl overflow-hidden bg-white border border-[#064E3B]/12 shadow-sm flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E5E0D5]">
                <SmartImage
                  src={item.image}
                  alt={t(item.title, lang)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold text-[#064E3B]">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2C3A35]">
                  {t(item.description, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Highlight Banner for Sinharaja & Udawalawe */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl overflow-hidden min-h-[260px] flex items-end">
            <SmartImage
              src="/images/sinharaja_forest.jpg"
              alt="Sinharaja Forest Reserve UNESCO World Heritage Site"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041511]/92 via-[#041511]/40 to-transparent" />
            <div className="relative z-10 p-6 text-[#F8F6F1]">
              <p className="text-xs text-[#E4C77B] font-medium">
                {lang === 'en' ? 'UNESCO World Heritage Site · 1988' : 'යුනෙස්කෝ ලෝක උරුමය · 1988'}
              </p>
              <h3 className="font-display text-2xl font-semibold mt-1">
                {lang === 'en' ? 'Sinharaja Forest Reserve' : 'සිංහරාජ වැසි වනාන්තරය'}
              </h3>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden min-h-[260px] flex items-end">
            <SmartImage
              src="/images/udawalawe_park.jpg"
              alt="Udawalawe National Park reservoir and savannah"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041511]/92 via-[#041511]/40 to-transparent" />
            <div className="relative z-10 p-6 text-[#F8F6F1]">
              <p className="text-xs text-[#E4C77B] font-medium">
                {lang === 'en' ? 'National Park · Established 1972 · 308 km²' : 'ජාතික වනෝද්‍යානය · 1972 · වර්ග කි.මී. 308'}
              </p>
              <h3 className="font-display text-2xl font-semibold mt-1">
                {lang === 'en' ? 'Udawalawe National Park' : 'උඩවලව ජාතික වනෝද්‍යානය'}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

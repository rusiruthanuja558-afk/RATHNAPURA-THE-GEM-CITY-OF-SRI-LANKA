import { Language } from '../types/content';
import { CULTURE_ITEMS, FOOD_ITEMS } from '../data/heritage';
import { UI_COPY, t } from '../data/translations';
import { SmartImage } from './SmartImage';

interface CultureFoodSectionProps {
  lang: Language;
}

export function CultureFoodSection({ lang }: CultureFoodSectionProps) {
  return (
    <>
      {/* SECTION 8 – CULTURE */}
      <section
        id="culture"
        className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-28 border-t border-[#C9A24B]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
              {t(UI_COPY.sections.cultureEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
              {t(UI_COPY.sections.cultureTitle, lang)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#2C3A35] leading-relaxed">
              {lang === 'en'
                ? 'Sabaragamuwa dance, rhythmic Dawul drums, traditional dress, rural crafts, and generations of lapidary artistry define the cultural pulse of Ratnapura.'
                : 'සබරගමු නර්තනය, දවුල් බෙර නාදය, සාම්ප්‍රදායික ඇඳුම්, ග්‍රාමීය අත්කම් සහ පාරම්පරික මැණික් කැපුම් කලාව රත්නපුරයේ සංස්කෘතික හදගැස්මයි.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CULTURE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-xl overflow-hidden bg-white border border-[#064E3B]/12 shadow-sm flex flex-col"
              >
                {item.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-[#E5E0D5]">
                    <SmartImage
                      src={item.image}
                      alt={t(item.title, lang)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#8E6F24]">
                    {t(item.subtitle, lang)}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#081C15]">
                    {t(item.title, lang)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2C3A35]">
                    {t(item.description, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 – FOOD */}
      <section
        id="food"
        className="bg-[#071410] text-[#F8F6F1] py-20 sm:py-28 border-t border-[#C9A24B]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E4C77B] mb-3">
              {t(UI_COPY.sections.foodEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F1] text-balance">
              {t(UI_COPY.sections.foodTitle, lang)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F8F6F1]/78 leading-relaxed">
              {lang === 'en'
                ? 'Rich coconut curries, heirloom rice, kithul palm sweets, and lush wet-zone fruits harvested from Sabaragamuwa home gardens.'
                : 'පොල් කිරි ව්‍යංජන, පාරම්පරික සහල්, කිතුල් පැණි රසකැවිලි සහ සබරගමු ගෙවතුවලින් නෙළාගත් නැවුම් පලතුරු.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOOD_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-xl overflow-hidden bg-[#0E1E19] gold-border-glow flex flex-col"
              >
                {item.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-[#050C0A]">
                    <SmartImage
                      src={item.image}
                      alt={t(item.name, lang)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[11px] font-medium text-[#E4C77B] tracking-wide">
                    {item.category === 'meal'
                      ? lang === 'en'
                        ? 'Traditional Meal'
                        : 'සාම්ප්‍රදායික ආහාරය'
                      : item.category === 'sweet'
                        ? lang === 'en'
                          ? 'Festive Sweet'
                          : 'උත්සව රසකැවිලි'
                        : lang === 'en'
                          ? 'Regional Produce'
                          : 'ප්‍රාදේශීය නිෂ්පාදන'}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F8F6F1]">
                    {t(item.name, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F8F6F1]/78">
                    {t(item.description, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

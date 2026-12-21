import { FormEvent, useState } from 'react';
import { ArrowUp, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { Language } from '../types/content';
import { UI_COPY, t } from '../data/translations';
import { buildMapsSearchUrl, validateContactForm } from '../utils/filters';

interface FooterSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const FOOTER_LINKS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'history', key: 'history' },
  { id: 'gem-city', key: 'gemCity' },
  { id: 'tourism', key: 'tourism' },
  { id: 'waterfalls', key: 'waterfalls' },
  { id: 'nature', key: 'nature' },
  { id: 'religious', key: 'religious' },
  { id: 'culture', key: 'culture' },
  { id: 'food', key: 'food' },
  { id: 'travel-guide', key: 'travelGuide' },
  { id: 'gallery', key: 'gallery' },
  { id: 'map', key: 'map' },
  { id: 'contact', key: 'contact' },
] as const;

export function FooterSection({ lang, onChangeLang }: FooterSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('tourism');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, topic, message });
    setErrors(res.errors);
    if (!res.valid) return;
    setSubmitted(true);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 14A – CONTACT / VISITOR DESK */}
      <section
        id="contact"
        className="bg-[#F6F3EC] text-[#14201C] py-20 sm:py-24 border-t border-[#C9A24B]/20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#064E3B] mb-3">
              {t(UI_COPY.sections.contactEyebrow, lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#081C15] text-balance">
              {t(UI_COPY.sections.contactTitle, lang)}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2C3A35]">
              {lang === 'en'
                ? 'Planning a visit to Sri Lanka’s Gem City? Use this visitor inquiry form to compose a travel note or find verified local tourism offices directly on Google Maps.'
                : 'ශ්‍රී ලංකාවේ මැණික් නගරයට සංචාරයක් සැලසුම් කරනවාද? ඔබේ සංචාරක විමසීම සකස් කරන්න හෝ Google Maps හරහා නිල සංචාරක කාර්යාල සොයන්න.'}
            </p>

            <div className="mt-8 space-y-4 text-sm text-[#2C3A35]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#081C15]">
                    {lang === 'en' ? 'Ratnapura, Sabaragamuwa Province' : 'රත්නපුර, සබරගමුව පළාත'}
                  </p>
                  <p className="text-xs text-[#3F4E48]">Sri Lanka · 6.6828° N, 80.3992° E</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#081C15]">
                    {lang === 'en' ? 'Official Directories' : 'නිල නාමාවලි'}
                  </p>
                  <a
                    href={buildMapsSearchUrl('Sabaragamuwa Provincial Tourism Ratnapura Sri Lanka')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#064E3B] underline underline-offset-2 hover:text-[#8E6F24]"
                  >
                    {lang === 'en'
                      ? 'Find tourism offices in Ratnapura on Google Maps'
                      : 'Google Maps හි රත්නපුර සංචාරක කාර්යාල සොයන්න'}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#064E3B]/15 p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#064E3B] mx-auto mb-3" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-[#081C15]">
                    {lang === 'en' ? 'Inquiry Summary Ready' : 'ඔබේ විමසීම සකස් කරන ලදී'}
                  </h3>
                  <p className="mt-2 text-sm text-[#2C3A35] max-w-md mx-auto">
                    {lang === 'en'
                      ? `Thank you, ${name}. Because this digital city guide runs without a backend database, no personal data is stored online.`
                      : `ස්තූතියි, ${name}. මෙම ඩිජිටල් මාර්ගෝපදේශය දත්ත සමුදායකින් තොරව ක්‍රියාත්මක වන බැවින් ඔබේ පෞද්ගලික තොරතුරු ගබඩා නොකෙරේ.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 px-5 py-2 rounded-md bg-[#064E3B] text-[#F8F6F1] text-xs font-semibold cursor-pointer hover:bg-[#08634B]"
                  >
                    {lang === 'en' ? 'Write Another Note' : 'නව විමසීමක් ලියන්න'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#081C15] mb-1.5">
                        {lang === 'en' ? 'Your Name' : 'ඔබේ නම'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F6F3EC] border border-[#064E3B]/20 text-[#081C15] focus:outline-none focus:border-[#064E3B]"
                        placeholder={lang === 'en' ? 'Full name' : 'සම්පූර්ණ නම'}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">
                          {lang === 'en' ? 'Please enter your name.' : 'කරුණාකර ඔබේ නම ඇතුළත් කරන්න.'}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#081C15] mb-1.5">
                        {lang === 'en' ? 'Email Address' : 'විද්‍යුත් තැපෑල'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F6F3EC] border border-[#064E3B]/20 text-[#081C15] focus:outline-none focus:border-[#064E3B]"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">
                          {lang === 'en' ? 'Please enter a valid email.' : 'වලංගු විද්‍යුත් තැපෑලක් ඇතුළත් කරන්න.'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#081C15] mb-1.5">
                      {lang === 'en' ? 'Topic' : 'මාතෘකාව'}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F6F3EC] border border-[#064E3B]/20 text-[#081C15] focus:outline-none focus:border-[#064E3B]"
                    >
                      <option value="tourism">{lang === 'en' ? 'Travel & Itineraries' : 'සංචාරක සහ කාලසටහන්'}</option>
                      <option value="gems">{lang === 'en' ? 'Gem City & Museums' : 'මැණික් නගරය සහ කෞතුකාගාර'}</option>
                      <option value="nature">{lang === 'en' ? 'Sinharaja / Udawalawe / Sri Pada' : 'සිංහරාජය / උඩවලව / ශ්‍රී පාදය'}</option>
                      <option value="feedback">{lang === 'en' ? 'Correction or Feedback' : 'නිවැරදි කිරීමක් හෝ අදහස්'}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#081C15] mb-1.5">
                      {lang === 'en' ? 'Message' : 'පණිවිඩය'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F6F3EC] border border-[#064E3B]/20 text-[#081C15] focus:outline-none focus:border-[#064E3B] resize-y"
                      placeholder={
                        lang === 'en'
                          ? 'Write your question or feedback about Ratnapura...'
                          : 'රත්නපුර පිළිබඳ ඔබේ ප්‍රශ්නය හෝ අදහස ලියන්න...'
                      }
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">
                        {lang === 'en'
                          ? 'Please write at least 10 characters.'
                          : 'කරුණාකර අවම වශයෙන් අකුරු 10 ක්වත් ලියන්න.'}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-md bg-[#064E3B] hover:bg-[#08634B] text-[#F8F6F1] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t(UI_COPY.actions.sendMessage, lang)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14B – LUXURY FOOTER */}
      <footer className="bg-[#04120E] text-[#F8F6F1] border-t border-[#C9A24B]/30 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C9A24B]/20">
            <div className="lg:col-span-4">
              <p className="font-display text-2xl font-semibold tracking-[0.22em] text-[#E4C77B]">
                {t(UI_COPY.brand, lang)}
              </p>
              <p className="text-xs text-[#C9A24B] mt-1 tracking-wide">
                {t(UI_COPY.heroSubtitle, lang)}
              </p>
              <p className="mt-4 text-sm text-[#F8F6F1]/72 leading-relaxed max-w-sm">
                {t(UI_COPY.footer.tagline, lang)}
              </p>

              {/* Language selector */}
              <div className="mt-6">
                <p className="text-xs text-[#E4C77B] font-semibold mb-2">
                  {t(UI_COPY.footer.languageTitle, lang)}
                </p>
                <div className="inline-flex rounded-md border border-[#C9A24B]/35 p-0.5">
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-colors ${
                      lang === 'en' ? 'bg-[#C9A24B] text-[#051410]' : 'text-[#F8F6F1]/75 hover:text-[#E4C77B]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('si')}
                    className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-colors ${
                      lang === 'si' ? 'bg-[#C9A24B] text-[#051410]' : 'text-[#F8F6F1]/75 hover:text-[#E4C77B]'
                    }`}
                  >
                    සිංහල
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#E4C77B] mb-4">
                {t(UI_COPY.footer.quickLinks, lang)}
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm text-[#F8F6F1]/78">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.id);
                      }}
                      className="hover:text-[#E4C77B] transition-colors"
                    >
                      {t(UI_COPY.nav[link.key], lang)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between">
              <div className="flex flex-col lg:items-end gap-2 text-xs text-[#F8F6F1]/70">
                <a
                  href="https://www.srilanka.travel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4C77B] transition-colors"
                >
                  Sri Lanka Tourism
                </a>
                <a
                  href="https://www.ngja.gov.lk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4C77B] transition-colors"
                >
                  NGJA Sri Lanka
                </a>
                <a
                  href="https://commons.wikimedia.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4C77B] transition-colors"
                >
                  Wikimedia Commons
                </a>
              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="mt-6 lg:mt-0 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#C9A24B]/40 text-xs font-medium text-[#E4C77B] hover:bg-[#C9A24B] hover:text-[#04120E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.actions.backToTop, lang)}</span>
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-xs text-[#F8F6F1]/60">{t(UI_COPY.footer.copyright, lang)}</p>
            <p className="text-xs font-semibold tracking-wider text-[#E4C77B]">
              {UI_COPY.footer.credit}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

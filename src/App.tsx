import { useEffect, useState } from 'react';
import { AttractionItem, Language } from './types/content';
import { STORAGE_LANG_KEY, normalizeLanguage } from './utils/filters';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GemExhibition } from './components/GemExhibition';
import { HistoryTimeline } from './components/HistoryTimeline';
import { AttractionsSection } from './components/AttractionsSection';
import { WaterfallsSection } from './components/WaterfallsSection';
import { NatureSection } from './components/NatureSection';
import { ReligiousSection } from './components/ReligiousSection';
import { CultureFoodSection } from './components/CultureFoodSection';
import { TravelGuideSection } from './components/TravelGuideSection';
import { GallerySection } from './components/GallerySection';
import { BusinessesSection } from './components/BusinessesSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { FooterSection } from './components/FooterSection';

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'gem-city',
  'history',
  'tourism',
  'waterfalls',
  'nature',
  'religious',
  'culture',
  'food',
  'travel-guide',
  'gallery',
  'businesses',
  'map',
  'contact',
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return normalizeLanguage(window.localStorage.getItem(STORAGE_LANG_KEY));
    } catch {
      return 'en';
    }
  });

  const [showLoader, setShowLoader] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('autostart') !== '1';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [mapSelectedAttraction, setMapSelectedAttraction] = useState<AttractionItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleInspectFromMap = (item: AttractionItem) => {
    setMapSelectedAttraction(item);
    const el = document.getElementById('tourism');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#08120F] text-[#F8F6F1]">
      <LoadingScreen
        lang={lang}
        visible={showLoader}
        onFinish={() => setShowLoader(false)}
      />

      <Header lang={lang} onChangeLang={setLang} activeSection={activeSection} />

      <main>
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <GemExhibition lang={lang} />
        <HistoryTimeline lang={lang} />
        <AttractionsSection
          lang={lang}
          externalSelected={mapSelectedAttraction}
          onClearExternalSelected={() => setMapSelectedAttraction(null)}
        />
        <WaterfallsSection lang={lang} />
        <NatureSection lang={lang} />
        <ReligiousSection lang={lang} />
        <CultureFoodSection lang={lang} />
        <TravelGuideSection lang={lang} />
        <GallerySection lang={lang} />
        <BusinessesSection lang={lang} />
        <InteractiveMapSection lang={lang} onInspectAttraction={handleInspectFromMap} />
      </main>

      <FooterSection lang={lang} onChangeLang={setLang} />
    </div>
  );
}

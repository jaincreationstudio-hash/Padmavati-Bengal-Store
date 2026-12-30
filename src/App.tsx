import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OccasionsSection } from './components/OccasionsSection';
import { VideoSection } from './components/VideoSection';
import { VisitAndContactSection } from './components/VisitAndContactSection';
import { TRANSLATIONS, type Language } from './data/translations';

const LANG_STORAGE_KEY = 'padmavati_store_lang';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'kn' : 'en'));
  };

  const handleWatchVideoFromGallery = () => {
    setIsVideoPlaying(true);
    const el = document.getElementById('video');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const t = TRANSLATIONS[language];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F3E8D8] text-[#1E1618]">
        <Header
          t={t}
          language={language}
          onToggleLanguage={toggleLanguage}
        />

        <main>
          <HeroSection t={t} />
          <AboutSection t={t} />
          <CollectionsSection t={t} />
          <VideoSection
            t={t}
            isPlaying={isVideoPlaying}
            onPlay={() => setIsVideoPlaying(true)}
          />
          <OccasionsSection t={t} />
          <GallerySection
            t={t}
            onWatchVideo={handleWatchVideoFromGallery}
          />
          <VisitAndContactSection t={t} />
        </main>

        <Footer t={t} onToggleLanguage={toggleLanguage} />
        <FloatingWhatsApp t={t} />
      </div>
    </MotionConfig>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { CompareSection } from './components/CompareSection';
import { FaqSection } from './components/FaqSection';
import { FieldSection } from './components/FieldSection';
import { FinishFilters } from './components/FinishFilters';
import { FinishesSection } from './components/FinishesSection';
import { Footer } from './components/Footer';
import { GalleryCarousel } from './components/GalleryCarousel';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { LightboxModal } from './components/LightboxModal';
import { MetricsSection } from './components/MetricsSection';
import { OrderSection } from './components/OrderSection';
import { StudioFilmSection } from './components/StudioFilmSection';
import { TransitionSection } from './components/TransitionSection';
import {
  FILM_CHAPTERS,
  type DroneVersion,
  type FinishKey,
  type LegalDocKey,
  type PackOption,
} from './data/nimbaero';

const STORAGE_KEY = 'nimbaero_config_v1';

interface SavedConfig {
  version: DroneVersion;
  pack: PackOption;
  finish: FinishKey;
}

function loadSavedConfig(): SavedConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 'Nimbaero Pro', pack: 'Essentiel', finish: 'graphite' };
    const parsed = JSON.parse(raw) as Partial<SavedConfig>;
    return {
      version:
        parsed.version === 'Nimbaero Standard' || parsed.version === 'Nimbaero Pro'
          ? parsed.version
          : 'Nimbaero Pro',
      pack:
        parsed.pack === 'Essentiel' || parsed.pack === 'Pack complet'
          ? parsed.pack
          : 'Essentiel',
      finish:
        parsed.finish === 'graphite' ||
        parsed.finish === 'lunar' ||
        parsed.finish === 'glacier'
          ? parsed.finish
          : 'graphite',
    };
  } catch {
    return { version: 'Nimbaero Pro', pack: 'Essentiel', finish: 'graphite' };
  }
}

export default function App() {
  const [config, setConfig] = useState<SavedConfig>(() => loadSavedConfig());
  const [chapterIndex, setChapterIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [config]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenScene = useCallback((idx: number) => {
    setCarouselIndex(idx);
    setLightboxIndex(idx);
  }, []);

  const handleSelectVersion = useCallback((version: DroneVersion) => {
    setConfig((prev) => ({ ...prev, version }));
  }, []);

  const handleSelectPack = useCallback((pack: PackOption) => {
    setConfig((prev) => ({ ...prev, pack }));
  }, []);

  const handleTogglePack = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      pack: prev.pack === 'Pack complet' ? 'Essentiel' : 'Pack complet',
    }));
  }, []);

  const handleSelectFinish = useCallback((finish: FinishKey) => {
    setConfig((prev) => ({ ...prev, finish }));
  }, []);

  const chapterProgress = FILM_CHAPTERS[chapterIndex]?.progress ?? 0.14;
  const barProgress = Math.max(scrollProgress, chapterProgress * 0.25);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <FinishFilters />
      <Header progress={barProgress} />

      <main className="min-h-screen">
        <StudioFilmSection
          activeIndex={chapterIndex}
          onSelectChapter={setChapterIndex}
        />
        <TransitionSection />
        <FieldSection onOpenScene={handleOpenScene} />
        <MetricsSection />
        <GalleryCarousel
          activeIndex={carouselIndex}
          onChangeIndex={setCarouselIndex}
          onOpenLightbox={setLightboxIndex}
        />
        <FinishesSection
          selectedFinish={config.finish}
          onSelectFinish={handleSelectFinish}
        />
        <CompareSection
          selectedVersion={config.version}
          selectedPack={config.pack}
          onSelectVersion={handleSelectVersion}
          onTogglePack={handleTogglePack}
        />
        <FaqSection />
        <OrderSection
          version={config.version}
          pack={config.pack}
          finish={config.finish}
          onChangeVersion={handleSelectVersion}
          onChangePack={handleSelectPack}
          onChangeFinish={handleSelectFinish}
        />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <LightboxModal
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => {
          setCarouselIndex(idx);
          setLightboxIndex(idx);
        }}
      />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FILM_CHAPTERS } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface StudioFilmSectionProps {
  activeIndex: number;
  onSelectChapter: (index: number) => void;
}

export function StudioFilmSection({
  activeIndex,
  onSelectChapter,
}: StudioFilmSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const chapter = FILM_CHAPTERS[activeIndex] ?? FILM_CHAPTERS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      onSelectChapter((activeIndex + 1) % FILM_CHAPTERS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex, onSelectChapter]);

  const handlePrev = () => {
    setIsPlaying(false);
    onSelectChapter((activeIndex - 1 + FILM_CHAPTERS.length) % FILM_CHAPTERS.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    onSelectChapter((activeIndex + 1) % FILM_CHAPTERS.length);
  };

  return (
    <section id="ouverture" className="bg-surface-dim border-b border-outline-variant">
      <div id="film" className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
              Précis, aérien, silencieux.
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Quadricoptère pliable à nacelle caméra 3 axes. Conçu pour la prise de vue en lumière naturelle.
            </p>
            <a
              href="#transition"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg font-medium transition-colors duration-150 hover:bg-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
              <span>Faire défiler</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-9 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest flex flex-col">
            <div className="relative w-full aspect-video overflow-hidden bg-surface-container-lowest">
              <StudioImage
                src={chapter.img}
                alt={chapter.alt}
                loading="eager"
                className="w-full h-full object-cover studio-stage-img"
                style={{
                  transform: chapter.transform,
                  transformOrigin: chapter.transformOrigin,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dim/55 via-transparent to-surface-dim/15"
              />
              {chapter.focusLabel && (
                <div className="pointer-events-none absolute top-4 left-4 text-label-sm text-on-surface/80 bg-surface-dim/75 backdrop-blur-xs px-3 py-1 rounded-sm border border-outline-variant/50">
                  {chapter.focusLabel}
                </div>
              )}

              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Mettre la séquence en pause' : 'Lire la séquence studio'}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-outline-variant bg-surface-dim/85 backdrop-blur-xs text-label-sm font-medium text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Lire</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Chapitre précédent"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-dim/85 backdrop-blur-xs text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Chapitre suivant"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-dim/85 backdrop-blur-xs text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-surface-dim border-t border-outline-variant p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-xl">
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {chapter.code}
                </span>
                <h2 className="font-headline text-headline-md font-medium text-on-surface">
                  {chapter.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {chapter.desc}
                </p>
              </div>
              <div className="shrink-0">
                <span className="font-headline text-headline-md font-medium text-on-surface tabular-nums">
                  {chapter.metric}
                </span>
              </div>
            </div>
          </div>

          <aside
            aria-label="Chapitres du film 3D"
            className="lg:col-span-3 flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-low p-6"
          >
            <div className="flex flex-col">
              <p className="font-label text-label-sm text-on-surface-variant mb-3">
                Chapitres du film
              </p>
              {FILM_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => {
                      setIsPlaying(false);
                      onSelectChapter(idx);
                    }}
                    className={`w-full text-left py-2.5 border-b font-label text-label-lg font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? 'border-primary text-on-surface'
                        : 'border-outline-variant/60 text-on-surface-variant hover:text-on-surface hover:border-outline'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate">{item.navLabel}</span>
                      <span className="text-label-sm tabular-nums opacity-70 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-label text-label-sm text-on-surface-variant mt-6 text-pretty">
              Séquence studio interactive en sept plans. Valeurs techniques provisoires (à confirmer).
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

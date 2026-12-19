import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { FIELD_SCENES } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface GalleryCarouselProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}

export function GalleryCarousel({
  activeIndex,
  onChangeIndex,
  onOpenLightbox,
}: GalleryCarouselProps) {
  const slide = FIELD_SCENES[activeIndex] ?? FIELD_SCENES[0];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + FIELD_SCENES.length) % FIELD_SCENES.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % FIELD_SCENES.length);
  };

  return (
    <section id="filme-avec" className="bg-surface py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Filmé avec Nimbaero
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mt-2">
              Images brutes issues du capteur grand-angle.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Image précédente"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Image suivante"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low">
          <div className="relative w-full aspect-video bg-surface-dim overflow-hidden">
            <StudioImage
              src={slide.img}
              alt={slide.alt}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <button
              type="button"
              onClick={() => onOpenLightbox(activeIndex)}
              aria-label="Afficher l'image en plein écran"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-outline-variant bg-surface-dim/85 backdrop-blur-xs text-label-sm font-medium text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Agrandir</span>
            </button>
          </div>

          <div className="p-6 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-title text-title-md font-medium text-on-surface">
                {slide.place}
              </p>
              <p className="font-label text-label-sm text-on-surface-variant tabular-nums mt-1">
                {slide.settings}
              </p>
            </div>
            <span className="font-label text-label-lg font-medium text-on-surface tabular-nums shrink-0">
              {activeIndex + 1} / {FIELD_SCENES.length}
            </span>
          </div>

          <div className="px-6 pb-5 grid grid-cols-4 gap-3">
            {FIELD_SCENES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Voir ${item.place}`}
                  className={`relative rounded-md overflow-hidden aspect-video border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'border-primary opacity-100'
                      : 'border-outline-variant/60 opacity-55 hover:opacity-90'
                  }`}
                >
                  <StudioImage src={item.img} alt={item.place} className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

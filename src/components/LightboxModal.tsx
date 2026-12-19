import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { FIELD_SCENES } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface LightboxModalProps {
  index: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({ index, onClose, onChangeIndex }: LightboxModalProps) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + FIELD_SCENES.length) % FIELD_SCENES.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % FIELD_SCENES.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [index, onClose, onChangeIndex]);

  if (index === null) return null;
  const scene = FIELD_SCENES[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={scene.place}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl rounded-xl overflow-hidden border border-outline-variant bg-surface-dim flex flex-col"
      >
        <div className="relative aspect-video bg-black">
          <StudioImage src={scene.img} alt={scene.alt} loading="eager" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'aperçu"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-dim/90 text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-title text-title-md font-medium text-on-surface">{scene.place}</p>
            <p className="font-label text-label-sm text-on-surface-variant tabular-nums mt-0.5">
              {scene.time} · {scene.settings}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {index + 1} / {FIELD_SCENES.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + FIELD_SCENES.length) % FIELD_SCENES.length)}
              aria-label="Photo précédente"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % FIELD_SCENES.length)}
              aria-label="Photo suivante"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

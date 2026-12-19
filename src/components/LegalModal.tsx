import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCS, type LegalDocKey } from '../data/nimbaero';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docKey, onClose]);

  if (!docKey) return null;
  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl border border-outline-variant bg-surface-container-low p-6 lg:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <h3 className="font-headline text-headline-md font-medium text-on-surface">
            {doc.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {doc.paragraphs.map((text, idx) => (
            <p key={idx} className="font-body text-body-md text-on-surface-variant text-pretty">
              {text}
            </p>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-lg font-medium hover:bg-on-surface transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

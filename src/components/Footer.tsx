import type { LegalDocKey } from '../data/nimbaero';

interface FooterProps {
  onOpenLegal: (key: LegalDocKey) => void;
}

const LEGAL_LINKS: Array<{ key: LegalDocKey; label: string }> = [
  { key: 'mentions', label: 'Mentions légales' },
  { key: 'confidentialite', label: 'Confidentialité' },
  { key: 'cgv', label: 'CGV' },
  { key: 'livraison', label: 'Livraison et retours' },
];

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-surface-dim py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-outline-variant pb-10">
          <div>
            <p className="font-headline text-title-lg font-medium text-on-surface">Nimbaero</p>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Maquette produit — Présentation studio.
            </p>
          </div>
          <div>
            <p className="font-label text-label-lg font-medium text-on-surface mb-2">
              Coordonnées (à compléter)
            </p>
            <p className="font-body text-body-md text-on-surface-variant">contact@nimbaero.com</p>
            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              +33 1 00 00 00 00 · Annecy, France
            </p>
          </div>
          <div>
            <p className="font-label text-label-lg font-medium text-on-surface mb-2">
              Informations légales
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-body text-body-md text-on-surface-variant">
              {LEGAL_LINKS.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => onOpenLegal(link.key)}
                    className="hover:text-on-surface transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-label text-label-sm text-on-surface-variant">
            © 2026 Nimbaero — Maquette locale de démonstration.
          </p>
          <p className="font-label text-label-sm text-on-surface-variant">
            Direction A · Studio
          </p>
        </div>
      </div>
    </footer>
  );
}

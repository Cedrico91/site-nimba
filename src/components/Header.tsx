import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  progress: number;
}

const NAV_LINKS = [
  { href: '#film', label: 'Le film' },
  { href: '#terrain', label: 'Sur le terrain' },
  { href: '#chiffres', label: 'Chiffres' },
  { href: '#finitions', label: 'Finitions' },
  { href: '#comparer', label: 'Comparer' },
] as const;

export function Header({ progress }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-surface-container pointer-events-none"
      >
        <div
          className="h-full bg-primary transition-transform duration-300 ease-[var(--ease-surface-enter)] origin-left"
          style={{ transform: `scaleX(${Math.max(0.05, Math.min(1, progress))})` }}
        />
      </div>

      <header className="sticky top-0.5 z-40 bg-surface-dim/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-8">
          <a
            href="#ouverture"
            className="flex items-center gap-2 text-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-primary shrink-0">
              <path
                d="M4 8L12 4L20 8L12 12L4 8Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M4 16L12 12L20 16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-headline text-title-lg font-medium text-on-surface tracking-tight">
              Nimbaero
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#commander"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-lg font-medium transition-colors duration-150 hover:bg-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Commander
            </a>
            <button
              type="button"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="md:hidden border-t border-outline-variant bg-surface-dim px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 font-label text-label-lg text-on-surface-variant hover:text-on-surface border-b border-outline-variant/40 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

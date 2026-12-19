import { Check } from 'lucide-react';
import { formatPriceEur, PACK_PRICE, VERSIONS, type DroneVersion, type PackOption } from '../data/nimbaero';

interface CompareSectionProps {
  selectedVersion: DroneVersion;
  selectedPack: PackOption;
  onSelectVersion: (version: DroneVersion) => void;
  onTogglePack: () => void;
}

export function CompareSection({
  selectedVersion,
  selectedPack,
  onSelectVersion,
  onTogglePack,
}: CompareSectionProps) {
  const isPackSelected = selectedPack === 'Pack complet';

  return (
    <section id="comparer" className="bg-surface py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mb-4 text-balance">
            Comparer la gamme
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Deux versions partageant le même châssis pliable, complétées par le Pack complet (batteries et accessoires supplémentaires).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {VERSIONS.map((version) => {
            const isSelected = selectedVersion === version.id;
            return (
              <article
                key={version.id}
                className={`rounded-xl border bg-surface-container-low p-6 lg:p-8 flex flex-col justify-between gap-8 h-full transition-colors duration-150 ${
                  version.highlighted ? 'border-primary' : 'border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-6">
                  <header className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-6">
                    <div>
                      <h3 className="font-headline text-headline-md font-medium text-on-surface">
                        {version.id}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant mt-1">
                        {version.summary}
                      </p>
                    </div>
                    <p className="font-headline text-headline-md font-medium text-on-surface tabular-nums shrink-0">
                      {formatPriceEur(version.price)}
                    </p>
                  </header>

                  <dl className="flex flex-col gap-4">
                    {version.specs.map((spec, idx) => (
                      <div
                        key={spec.label}
                        className={`flex justify-between gap-4 ${
                          idx < version.specs.length - 1 ? 'border-b border-outline-variant pb-3' : ''
                        }`}
                      >
                        <dt className="font-body text-body-md text-on-surface-variant">
                          {spec.label}
                        </dt>
                        <dd
                          className={`font-title text-title-md font-medium text-on-surface text-right ${
                            spec.tabular ? 'tabular-nums' : ''
                          }`}
                        >
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <footer>
                  <a
                    href="#commander"
                    onClick={() => onSelectVersion(version.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 font-label text-label-lg font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      version.highlighted
                        ? 'bg-primary text-on-primary hover:bg-on-surface'
                        : 'border border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    <span>{isSelected ? `${version.shortName} sélectionné` : version.ctaLabel}</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-low p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-title text-title-md font-medium text-on-surface tabular-nums">
              Option Pack complet (+ {formatPriceEur(PACK_PRICE)} · à confirmer)
            </p>
            <p className="font-body text-body-md text-on-surface-variant mt-0.5 text-pretty">
              Ajoute 2 batteries haute capacité, une station de charge triple et un sac de transport rigide.
            </p>
          </div>
          <button
            type="button"
            onClick={onTogglePack}
            aria-pressed={isPackSelected}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 font-label text-label-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isPackSelected
                ? 'bg-primary text-on-primary hover:bg-on-surface'
                : 'border border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high'
            }`}
          >
            {isPackSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{isPackSelected ? 'Pack ajouté' : 'Ajouter le pack'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

import { SPEC_TILES } from '../data/nimbaero';

export function MetricsSection() {
  return (
    <section id="chiffres" className="bg-surface-dim py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Chiffres clés
          </h2>
          <p className="font-label text-label-sm text-on-surface-variant">
            Toutes les caractéristiques techniques sont provisoires (à confirmer).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SPEC_TILES.map((tile) => (
            <article
              key={tile.title}
              className="rounded-xl border border-outline-variant bg-surface-container-low p-6 flex flex-col justify-between gap-6 h-full"
            >
              <header className="flex items-baseline justify-between gap-3">
                <h3 className="font-title text-title-lg font-medium text-on-surface">
                  {tile.title}
                </h3>
                <p className="font-label text-label-sm text-on-surface-variant shrink-0">
                  {tile.status}
                </p>
              </header>
              <div>
                <p className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
                  {tile.value}
                </p>
                {tile.barWidth && (
                  <div className="w-full h-1 bg-surface-container-high rounded-full mt-4 overflow-hidden">
                    <div className={`h-full bg-primary ${tile.barWidth}`} />
                  </div>
                )}
                <p className="font-body text-body-md text-on-surface-variant text-pretty mt-3">
                  {tile.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

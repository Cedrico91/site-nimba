import { HERO_METRICS, IMAGES } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

export function TransitionSection() {
  return (
    <section id="transition" className="bg-surface-container-lowest border-b border-outline-variant py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col items-center gap-10 lg:gap-12">
        <div className="text-center">
          <p className="font-display text-display-xl-mobile md:text-display-xl text-on-surface tracking-tight">
            NIMBAERO
          </p>
        </div>

        <div className="w-full max-w-4xl rounded-xl overflow-hidden border border-outline-variant bg-surface-dim">
          <StudioImage
            src={IMAGES.topView}
            alt="Vue de dessus du drone Nimbaero bras dépliés avant le décollage"
            className="w-full aspect-video object-cover"
          />
        </div>

        <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="rounded-xl border border-outline-variant bg-surface-container-low p-6 text-center"
            >
              <p className="font-display text-headline-lg text-on-surface tabular-nums">
                {metric.value}
              </p>
              <p className="font-label text-label-sm text-on-surface-variant mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

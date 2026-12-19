import { FIELD_SCENES } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface FieldSectionProps {
  onOpenScene: (index: number) => void;
}

export function FieldSection({ onOpenScene }: FieldSectionProps) {
  return (
    <section id="terrain" className="bg-surface py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mb-4 text-balance">
            Sur le terrain
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            De l'aube sur la côte jusqu'à l'heure bleue en altitude, une sortie racontée en quatre temps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FIELD_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => onOpenScene(idx)}
              className="group text-left rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low flex flex-col transition-colors duration-150 hover:border-outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="w-full aspect-video overflow-hidden bg-surface-dim">
                <StudioImage
                  src={scene.img}
                  alt={scene.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-6 flex items-start sm:items-center justify-between gap-4 w-full">
                <div className="min-w-0">
                  <h3 className="font-headline text-headline-md font-medium text-on-surface">
                    {scene.action}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant mt-1 text-pretty">
                    {scene.description}
                  </p>
                </div>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0 pt-1 sm:pt-0">
                  {scene.time}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

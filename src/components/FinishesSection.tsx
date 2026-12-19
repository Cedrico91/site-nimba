import { useState } from 'react';
import { FINISH_LIST, FINISHES, IMAGES, type FinishKey } from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface FinishesSectionProps {
  selectedFinish: FinishKey;
  onSelectFinish: (finish: FinishKey) => void;
}

export function FinishesSection({
  selectedFinish,
  onSelectFinish,
}: FinishesSectionProps) {
  const [angle, setAngle] = useState<'three-quarter' | 'top'>('three-quarter');
  const active = FINISHES[selectedFinish];
  const stageImg = angle === 'three-quarter' ? IMAGES.studioHero : IMAGES.topView;

  return (
    <section id="finitions" className="bg-surface-dim py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Trois finitions
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Anodisation mate et biseau poli identique sur chaque version. Choisissez la teinte adaptée à votre environnement de vol.
          </p>

          <div className="flex flex-col gap-4 pt-1">
            <div className="flex items-center gap-4" role="radiogroup" aria-label="Sélection de finition">
              {FINISH_LIST.map((finish) => {
                const isSelected = finish.key === selectedFinish;
                return (
                  <button
                    key={finish.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`Finition ${finish.name}`}
                    onClick={() => onSelectFinish(finish.key)}
                    className={`w-11 h-11 rounded-full transition-transform duration-150 ${finish.swatchClass} ${
                      isSelected
                        ? 'ring-2 ring-primary ring-offset-4 ring-offset-surface-dim scale-105'
                        : 'border border-outline-variant hover:scale-105'
                    } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
                  />
                );
              })}
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-title text-title-md font-medium text-on-surface">
                {active.label}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {active.materialNote}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full border border-outline-variant bg-surface-container-low"
              role="group"
              aria-label="Angle de vue studio"
            >
              <button
                type="button"
                onClick={() => setAngle('three-quarter')}
                className={`px-4 py-1.5 rounded-full text-label-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  angle === 'three-quarter'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Vue 3/4
              </button>
              <button
                type="button"
                onClick={() => setAngle('top')}
                className={`px-4 py-1.5 rounded-full text-label-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  angle === 'top'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Vue dessus
              </button>
            </div>

            <a
              href="#commander"
              className="font-label text-label-lg font-medium text-on-surface underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-colors whitespace-nowrap shrink-0"
            >
              Configurer en {active.name}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl overflow-hidden border border-outline-variant bg-[#020202]">
          <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#020202]">
            <StudioImage
              src={stageImg}
              alt={`Drone Nimbaero finition ${active.name} — ${angle === 'top' ? 'vue de dessus' : 'vue trois-quarts'}`}
              className={`w-full h-full object-cover transition-[filter,transform] duration-300 ${active.filterClass}`}
            />
          </div>
          <div className="px-6 py-3.5 border-t border-outline-variant bg-surface-container-low flex items-center justify-between gap-4 text-label-sm text-on-surface-variant">
            <span>Simulation d'anodisation studio</span>
            <span className="tabular-nums">{active.name} · {angle === 'top' ? 'Déplié' : 'Replié'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

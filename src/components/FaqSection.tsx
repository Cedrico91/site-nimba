import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/nimbaero';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="questions" className="bg-surface-dim py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mb-10 text-balance">
          Questions fréquentes
        </h2>

        <div className="border-t border-outline-variant">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-outline-variant">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left font-title text-title-md font-medium text-on-surface hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="text-pretty">{item.question}</span>
                  <Plus
                    aria-hidden="true"
                    className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-on-surface' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="pb-6 pr-8 sm:pr-12">
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

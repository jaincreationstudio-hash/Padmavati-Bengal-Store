import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/storeConfig';
import type { CollectionItem, TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface CollectionsSectionProps {
  t: TranslationContent;
}

export function CollectionsSection({ t }: CollectionsSectionProps) {
  const [selected, setSelected] = useState<CollectionItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const items = t.collectionsSection.items;

  return (
    <section
      id="collections"
      className="bg-[#E8DAC4] py-20 md:py-28 border-b border-[#B38A3E]/25"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#6A1B33]">
            {t.collectionsSection.kicker}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.12] text-[#231214]">
            {t.collectionsSection.title}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#524440]">
            {t.collectionsSection.subtitle}
          </p>
        </motion.div>

        {/* Balanced 2x2 Editorial Grid for the 4 Authentic Departments */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((item, idx) => {
            const enquiryHref = buildWhatsAppUrl(item.enquiryNote);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#3B151B]/12 bg-[#FAF3E7] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B38A3E]/65"
              >
                <div
                  className="relative aspect-[16/10] overflow-hidden bg-[#D6CCB8] cursor-pointer"
                  onClick={() => setSelected(item)}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    fallbackLabel={item.title}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-lg font-semibold text-[#B38A3E] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#231214]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#524440]">
                    {item.shortDesc}
                  </p>

                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#3B151B]/10">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A131E] transition-colors hover:text-[#B38A3E] cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.collectionsSection.exploreBtn}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={enquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B151B]/80 transition-colors hover:text-[#4A131E] whitespace-nowrap ml-auto"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.collectionsSection.enquireBtn}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Collection Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="collection-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0D0F]/75 backdrop-blur-xs p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-[#B38A3E]/45 bg-[#FAF3E7] md:grid-cols-2 max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.collectionsSection.modalClose}
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#FAF3E7]/90 text-[#231214] transition-colors hover:bg-[#4A131E] hover:text-[#FAF3E7] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#E5D6BF]">
                <ResilientImage
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="h-full w-full object-cover object-center"
                  fallbackLabel={selected.title}
                />
              </div>

              <div className="flex flex-col overflow-y-auto p-6 sm:p-8">
                <p className="font-serif text-base font-semibold text-[#B38A3E] tabular-nums">
                  {selected.index}
                </p>
                <h3
                  id="collection-modal-title"
                  className="mt-1 font-serif text-3xl font-semibold text-[#231214]"
                >
                  {selected.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#524440]">
                  {selected.longDesc}
                </p>

                <div className="mt-6 border-t border-[#3B151B]/12 pt-5">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-[#6A1B33]">
                    {t.collectionsSection.modalSubheading}
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5">
                    {selected.subItems.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-start gap-2.5 text-sm text-[#1E1618]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B38A3E]"
                          aria-hidden="true"
                        />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs text-[#64554F]">
                  {t.collectionsSection.noteNoPrice}
                </p>

                <div className="mt-6">
                  <a
                    href={buildWhatsAppUrl(selected.enquiryNote)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#4A131E] px-6 py-3 text-sm font-semibold text-[#FAF3E7] transition-colors hover:bg-[#380D16]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.collectionsSection.modalEnquireBtn}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

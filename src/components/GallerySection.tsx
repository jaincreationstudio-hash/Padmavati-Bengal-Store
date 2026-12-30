import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STORE_MEDIA } from '../config/storeConfig';
import type { GalleryCategory, TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  t: TranslationContent;
  onWatchVideo: () => void;
}

export function GallerySection({ t, onWatchVideo }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? t.gallery.items
      : activeCategory === 'interior'
      ? t.gallery.items.filter(
          (item) => item.isStorePhoto && item.category !== 'exterior'
        )
      : activeCategory === 'bangles'
      ? t.gallery.items.filter((item) =>
          ['store-bangles-room', 'store-bangles-wall', 'store-bangles-wide'].includes(
            item.id
          )
        )
      : activeCategory === 'counter'
      ? t.gallery.items.filter((item) =>
          [
            'store-counter-main',
            'store-bangles-corner',
            'store-entrance-counter',
          ].includes(item.id)
        )
      : t.gallery.items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="bg-[#E5D6BF] py-20 md:py-28 border-b border-[#B38A3E]/25"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#6A1B33]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.12] text-[#231214]">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#524440]">
              {t.gallery.subtitle}
            </p>
          </motion.div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label={t.gallery.kicker}
            className="flex flex-wrap items-center gap-1.5"
          >
            {t.gallery.filters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(filter.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-9 rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#3B151B] text-[#F2E0BA]'
                      : 'bg-[#FAF3E7] text-[#453835] hover:bg-[#D9C6AA] hover:text-[#231214]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Concise factual store photo note */}
        <p className="mt-6 border-l-2 border-[#B38A3E] pl-4 text-xs sm:text-[13px] text-[#524440]">
          {t.gallery.storeShowcaseNote}
        </p>

        {/* Editorial Grid (all 7 real store photos + heritage portrait + 4 curated collections) */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#B38A3E]/50 bg-[#FAF3E7] p-1.5 shadow-[0_12px_28px_-12px_rgba(35,18,20,0.3),0_2px_6px_rgba(35,18,20,0.08)] ring-1 ring-inset ring-[#FFFFFF]/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B38A3E]/85 hover:shadow-[0_20px_38px_-14px_rgba(35,18,20,0.38),0_4px_12px_rgba(179,138,62,0.2)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={item.title}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#231214]/12 bg-[#D6C5A9] cursor-pointer text-left shadow-[inset_0_0_18px_rgba(35,18,20,0.16)]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      item.positionClass || 'object-center'
                    }`}
                    fallbackLabel={item.title}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[2px] ring-1 ring-inset ring-[#D9BA73]/28"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-sm border border-[#D9BA73]/40 bg-[#231214]/80 text-[#F2E0BA] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col px-4 pb-4 pt-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold">
                    <span className="text-[#6A1B33]">
                      {t.gallery.filters.find((f) => f.id === item.category)?.label}
                    </span>
                    {item.isStorePhoto && (
                      <>
                        <span aria-hidden="true" className="text-[#B38A3E]">
                          ·
                        </span>
                        <span className="text-[#7D5E24]">
                          {t.gallery.storePhotoLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#231214]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#524440]">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}

            {/* Dedicated Store Video Gallery Feature Card */}
            {activeCategory === 'all' && (
              <motion.div
                layout
                key="video-feature-card"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#D9BA73]/55 bg-[#231214] text-[#FAF3E7] shadow-[0_18px_42px_-16px_rgba(26,13,15,0.52),0_2px_8px_rgba(179,138,62,0.16)] ring-1 ring-inset ring-[#D9BA73]/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9BA73]/85 sm:col-span-2 lg:col-span-3"
              >
                <div className="grid h-full grid-cols-1 md:grid-cols-12">
                  <div className="relative aspect-[16/9] md:aspect-auto md:col-span-7 overflow-hidden min-h-[240px]">
                    <ResilientImage
                      src={STORE_MEDIA.hero}
                      alt={t.gallery.videoCardTitle}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      fallbackLabel={t.gallery.videoCardTitle}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#1A0D0F]/40"
                    />
                    <button
                      type="button"
                      onClick={onWatchVideo}
                      aria-label={t.gallery.videoCardBtn}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D9BA73] bg-[#231214]/85 text-[#F2E0BA] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#4A131E]">
                        <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-col justify-center p-7 md:col-span-5 sm:p-10">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#E8D29B]">
                      {t.videoSection.kicker}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-semibold text-[#FAF3E7]">
                      {t.gallery.videoCardTitle}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EFE3D2]/82">
                      {t.gallery.videoCardSubtitle}
                    </p>
                    <button
                      type="button"
                      onClick={onWatchVideo}
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-sm bg-[#D9BA73] px-6 py-3 text-xs font-semibold text-[#231214] transition-colors hover:bg-[#E7CC8C] cursor-pointer whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
                      <span>{t.gallery.videoCardBtn}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#14090B]/92 backdrop-blur-xs p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.gallery.lightboxClose}
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF3E7]/12 text-[#FAF3E7] transition-colors hover:bg-[#FAF3E7]/22 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col items-center"
            >
              <div className="relative flex w-full items-center justify-center">
                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label={t.gallery.lightboxPrev}
                    className="absolute left-2 sm:-left-14 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF3E7]/14 text-[#FAF3E7] transition-colors hover:bg-[#FAF3E7]/25 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                <ResilientImage
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.alt}
                  loading="eager"
                  className="max-h-[68vh] w-auto rounded-sm object-contain"
                  fallbackLabel={activeLightboxItem.title}
                />

                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label={t.gallery.lightboxNext}
                    className="absolute right-2 sm:-right-14 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF3E7]/14 text-[#FAF3E7] transition-colors hover:bg-[#FAF3E7]/25 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>

              <div className="mt-5 flex w-full flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="font-serif text-xl font-medium text-[#FAF3E7]">
                    {activeLightboxItem.title}
                  </p>
                  <p className="mt-1 text-sm text-[#EFE3D2]/80">
                    {activeLightboxItem.caption}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Padmavati Bengal Store, I saw "${activeLightboxItem.title}" in your gallery and would like to enquire about similar items.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-sm bg-[#D9BA73] px-5 py-2 text-xs font-semibold text-[#231214] transition-colors hover:bg-[#E7CC8C] whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.gallery.lightboxEnquire}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

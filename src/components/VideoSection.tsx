import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import {
  STORE_MEDIA,
  YOUTUBE_EMBED_URL,
  YOUTUBE_WATCH_URL,
} from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface VideoSectionProps {
  t: TranslationContent;
  isPlaying: boolean;
  onPlay: () => void;
}

export function VideoSection({ t, isPlaying, onPlay }: VideoSectionProps) {
  return (
    <section
      id="video"
      className="relative bg-[#231214] py-20 md:py-28 text-[#FAF3E7]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(217, 186, 115, 0.14) 0%, rgba(35, 18, 20, 0) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E8D29B]">
            {t.videoSection.kicker}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FAF3E7]">
            {t.videoSection.title}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#EFE3D2]/82">
            {t.videoSection.subtitle}
          </p>
        </motion.div>

        {/* Responsive 16:9 Video Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 aspect-video w-full overflow-hidden rounded-sm border border-[#D9BA73]/42 bg-[#1A0D0F] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.6)]"
        >
          {isPlaying ? (
            <iframe
              src={YOUTUBE_EMBED_URL}
              title={t.videoSection.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={onPlay}
              aria-label={t.videoSection.playLabel}
              className="group relative block h-full w-full cursor-pointer text-left"
            >
              <ResilientImage
                src={STORE_MEDIA.hero}
                alt={t.videoSection.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fallbackLabel={t.brandName}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1A0D0F]/42 transition-colors duration-300 group-hover:bg-[#1A0D0F]/30"
              />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#D9BA73] bg-[#231214]/85 text-[#F2E0BA] backdrop-blur-xs transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#4A131E] group-hover:border-[#E8D29B]">
                  <Play className="h-6 w-6 sm:h-7 sm:w-7 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#FAF3E7]">
                  {t.videoSection.playLabel}
                </span>
              </span>
            </button>
          )}
        </motion.div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-[#EFE3D2]/68">
            {t.videoSection.caption}
          </p>
          <a
            href={YOUTUBE_WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-[#D9BA73]/50 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F2E0BA] transition-colors hover:bg-[#D9BA73]/15 whitespace-nowrap"
          >
            <span>{t.videoSection.watchOnYoutube}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

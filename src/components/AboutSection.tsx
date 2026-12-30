import { motion } from 'framer-motion';
import { STORE_MEDIA } from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  t: TranslationContent;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#F3E8D8] py-20 md:py-28 border-b border-[#B38A3E]/25"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#6A1B33]">
              {t.about.kicker}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-[#231214]">
              {t.about.title}
            </h2>

            <div className="mt-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-14 bg-[#B38A3E]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#6A1B33]" />
              <span className="h-px w-6 bg-[#B38A3E]/60" />
            </div>

            <div className="mt-6 space-y-5 max-w-[60ch] text-[15px] sm:text-base leading-[1.78] text-[#453835]">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full p-2 sm:p-3 border border-[#B38A3E]/40 rounded-sm bg-[#FAF3E7]">
              <div className="group relative h-full min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-sm bg-[#E5D6BF]">
                <ResilientImage
                  src={STORE_MEDIA.bangles}
                  alt={t.about.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackLabel={t.brandName}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Rich Toasted-Latte 4-Column Highlights Band */}
        <div className="mt-16 rounded-sm border border-[#B38A3E]/35 bg-[#E8DAC4] px-6 py-10 sm:px-10 md:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {t.about.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <span className="font-serif text-xl font-semibold text-[#6A1B33] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#231214]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524440]">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

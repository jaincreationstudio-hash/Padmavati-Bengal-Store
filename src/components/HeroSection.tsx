import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  t: TranslationContent;
}

function LotusAccent({ className = 'h-4 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 3C15.5 7.2 14.8 11.2 18 16.5C21.2 11.2 20.5 7.2 18 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.5C13.2 14.2 10.2 10.8 9.2 6.8C12.8 7.5 15.6 10.5 18 16.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.5C22.8 14.2 25.8 10.8 26.8 6.8C23.2 7.5 20.4 10.5 18 16.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.8C11.8 16.8 7.2 15.2 4 12.2C7.8 11.2 12.2 12.5 18 16.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.8C24.2 16.8 28.8 15.2 32 12.2C28.2 11.2 23.8 12.5 18 16.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSection({ t }: HeroSectionProps) {
  const slides = t.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  // Show 3 featured collection thumbnail cards directly under the arch (no books/stationery)
  const thumbnailSlides = [
    { slide: slides[1], index: 1 },
    { slide: slides[2], index: 2 },
    { slide: slides[3], index: 3 },
  ].filter((entry) => Boolean(entry.slide));

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#220A0E] text-[#FAF3E7]"
    >
      {/* Rich roasted coffee-burgundy radial glow layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 78% at 72% 48%, rgba(168, 122, 54, 0.14) 0%, rgba(92, 22, 34, 0.24) 42%, rgba(34, 10, 14, 0) 76%), radial-gradient(ellipse 60% 70% at 18% 35%, rgba(88, 22, 32, 0.38) 0%, rgba(34, 10, 14, 0) 72%), linear-gradient(180deg, #270C10 0%, #220A0E 65%, #1A080B 100%)',
        }}
      />

      {/* Delicate sweeping orbital antique-gold hairline arcs (luxury depth matching reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <g fill="none" stroke="#C89E52" strokeOpacity="0.16" strokeWidth="1">
          <circle cx="960" cy="460" r="340" />
          <circle cx="960" cy="460" r="520" />
          <circle cx="1180" cy="430" r="310" strokeOpacity="0.11" />
          <circle cx="160" cy="820" r="460" strokeOpacity="0.14" />
          <line x1="362" y1="0" x2="362" y2="900" strokeOpacity="0.06" />
        </g>
      </svg>

      {/* Subtle brass bottom accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9BA73]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-12 pt-[96px] md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:pb-14 lg:pt-[100px]">
        {/* Left Column: Bold Metallic Gold PADMAVATI BENGAL STORE Display + CTAs + Interactive Switcher */}
        <div className="flex flex-col justify-center lg:col-span-6">
          {/* Subtle Lotus Emblem Accent Above Headline (location moved to bottom) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <LotusAccent className="h-4.5 w-7 text-[#D9BA73] shrink-0" />
            <span className="h-px w-16 bg-gradient-to-r from-[#D9BA73]/70 to-transparent" aria-hidden="true" />
          </motion.div>

          {/* Bold Metallic Gold Main Brand Headline — Equal Size & Style for Full Name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4"
          >
            <h1 className="font-serif font-bold uppercase leading-[1.04] tracking-[0.055em]">
              <span className="block text-[clamp(2.45rem,4.9vw,4.35rem)] bg-gradient-to-b from-[#F9E8B8] via-[#E1B966] to-[#B78B37] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(217,186,115,0.22)]">
                {t.hero.titleMain}
              </span>
              <span className="block mt-1 text-[clamp(2.45rem,4.9vw,4.35rem)] bg-gradient-to-b from-[#F9E8B8] via-[#E1B966] to-[#B78B37] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(217,186,115,0.22)]">
                {t.hero.titleSub}
              </span>
            </h1>
            <div
              aria-hidden="true"
              className="mt-4 h-[1.5px] w-24 bg-gradient-to-r from-[#D9BA73] via-[#D9BA73]/55 to-transparent"
            />
          </motion.div>

          {/* Elevated Retail Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-xl sm:text-[1.6rem] italic leading-snug text-[#F3E2BE]"
          >
            {t.hero.tagline}
          </motion.p>

          {/* Concise Intro Copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#EFE3D2]/82"
          >
            {t.hero.intro}
          </motion.p>

          {/* Warm Kannada Accent Line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 text-sm sm:text-[15px] font-medium text-[#E4B85F]"
          >
            {t.hero.kannadaAccent}
          </motion.p>

          {/* Stacked Signature CTAs matching Reference */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-col items-stretch sm:items-start gap-3"
          >
            <a
              href="#collections"
              className="inline-flex min-h-[48px] w-full sm:w-auto min-w-[260px] items-center justify-center gap-3 rounded-sm bg-gradient-to-b from-[#EED488] via-[#D9B35F] to-[#BA8E3C] px-7 py-3 text-xs font-bold tracking-[0.16em] text-[#210D10] shadow-[0_10px_30px_-8px_rgba(217,186,115,0.45)] transition-all hover:brightness-110 whitespace-nowrap"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#occasions"
              className="inline-flex min-h-[46px] w-full sm:w-auto min-w-[260px] items-center justify-center rounded-sm border border-[#D9BA73]/48 bg-[#1A090B]/55 px-7 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#F5E7CE] transition-colors hover:border-[#D9BA73] hover:bg-[#D9BA73]/12 whitespace-nowrap"
            >
              {t.hero.secondaryCta}
            </a>
          </motion.div>

          {/* Thin divider + Interactive Showcase Category Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 border-t border-[#D9BA73]/18 pt-5"
          >
            <div
              role="tablist"
              aria-label="Hero showcase categories"
              className="flex flex-wrap gap-2"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-sm border px-3.5 py-2 text-[11.5px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-[#D9BA73] bg-[#D9BA73]/18 text-[#F9E8B8] shadow-[0_0_0_1px_rgba(217,186,115,0.22)]'
                        : 'border-[#D9BA73]/22 bg-[#1B090C]/55 text-[#EFE3D2]/72 hover:border-[#D9BA73]/55 hover:text-[#FAF3E7]'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>

            {/* Subtle location note moved to the bottom of the hero */}
            <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-[#D7BE8B]/65">
              {t.hero.kicker}
            </p>
          </motion.div>
        </div>

        {/* Right Column: Luxury Double-Arch Showcase Frame + 3 Thumbnail Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center lg:col-span-6 lg:items-center"
        >
          <div className="relative w-full max-w-[395px]">
            {/* Sacred Seamless Golden Sunburst Aura & Rotating Galaxy Starfield (Zero Hard Edge) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${
                activeSlide.id === 'padmavati' ? 'opacity-100' : 'opacity-28'
              }`}
              style={{ width: '820px', height: '820px' }}
            >
              {/* Layer 1: Static seamless ambient golden radial glow (fades completely to 0) */}
              <svg
                viewBox="0 0 800 800"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <radialGradient id="divineAuraCore" cx="50%" cy="50%" r="46%">
                    <stop offset="0%" stopColor="#FFF6CE" stopOpacity="0.72" />
                    <stop offset="28%" stopColor="#F4C154" stopOpacity="0.44" />
                    <stop offset="56%" stopColor="#C98324" stopOpacity="0.16" />
                    <stop offset="82%" stopColor="#6E2E14" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#220A0E" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="400" cy="400" r="390" fill="url(#divineAuraCore)" />
              </svg>

              {/* Layer 2: Visibly Rotating Clockwise Tapered Sun Rays (exact 50% 50% GPU rotation) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 800 800"
                  className="h-full w-full"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="rayLong" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.88" />
                      <stop offset="28%" stopColor="#F7C85E" stopOpacity="0.58" />
                      <stop offset="68%" stopColor="#D8962E" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#220A0E" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="rayShort" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.68" />
                      <stop offset="44%" stopColor="#E6AE42" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#220A0E" stopOpacity="0" />
                    </linearGradient>
                    <filter id="softRayGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2.4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <g transform="translate(400 400)" filter="url(#softRayGlow)">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <g key={`long-${i}`} transform={`rotate(${i * 22.5})`}>
                        <path
                          d="M 0 -95 L -5.5 -195 L 0 -375 L 5.5 -195 Z"
                          fill="url(#rayLong)"
                        />
                      </g>
                    ))}
                    {Array.from({ length: 16 }).map((_, i) => (
                      <g key={`short-${i}`} transform={`rotate(${i * 22.5 + 11.25})`}>
                        <path
                          d="M 0 -105 L -3.6 -175 L 0 -305 L 3.6 -175 Z"
                          fill="url(#rayShort)"
                        />
                      </g>
                    ))}
                  </g>
                </svg>
              </motion.div>

              {/* Layer 3: Visibly Rotating Clockwise Celestial Galaxy Starfield (exact 50% 50% GPU rotation) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 58, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 800 800"
                  className="h-full w-full"
                  fill="none"
                >
                  <defs>
                    <filter id="starGlow" x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="1.8" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <g transform="translate(400 400)" filter="url(#starGlow)">
                    {[
                      { r: 225, a: 12, s: 1.0, o: 0.95, four: true },
                      { r: 252, a: 38, s: 0.65, o: 0.8, four: false },
                      { r: 278, a: 62, s: 0.9, o: 0.74, four: true },
                      { r: 306, a: 84, s: 0.55, o: 0.56, four: false },
                      { r: 332, a: 108, s: 0.45, o: 0.36, four: false },
                      { r: 232, a: 132, s: 0.95, o: 0.92, four: true },
                      { r: 262, a: 158, s: 0.6, o: 0.76, four: false },
                      { r: 288, a: 184, s: 0.85, o: 0.7, four: true },
                      { r: 318, a: 210, s: 0.5, o: 0.46, four: false },
                      { r: 228, a: 242, s: 1.05, o: 0.96, four: true },
                      { r: 258, a: 266, s: 0.65, o: 0.78, four: false },
                      { r: 284, a: 294, s: 0.9, o: 0.74, four: true },
                      { r: 312, a: 318, s: 0.5, o: 0.5, four: false },
                      { r: 338, a: 344, s: 0.42, o: 0.34, four: false },
                      { r: 245, a: 25, s: 0.38, o: 0.68, four: false },
                      { r: 268, a: 76, s: 0.42, o: 0.6, four: false },
                      { r: 296, a: 118, s: 0.36, o: 0.48, four: false },
                      { r: 248, a: 146, s: 0.4, o: 0.64, four: false },
                      { r: 274, a: 196, s: 0.38, o: 0.54, four: false },
                      { r: 302, a: 228, s: 0.42, o: 0.5, four: false },
                      { r: 242, a: 254, s: 0.36, o: 0.66, four: false },
                      { r: 272, a: 306, s: 0.4, o: 0.56, four: false },
                      { r: 298, a: 332, s: 0.36, o: 0.44, four: false },
                      { r: 215, a: 96, s: 0.75, o: 0.88, four: true },
                      { r: 218, a: 216, s: 0.72, o: 0.85, four: true },
                      { r: 214, a: 336, s: 0.78, o: 0.88, four: true },
                    ].map((star, idx) => {
                      const rad = (star.a * Math.PI) / 180;
                      const x = Math.cos(rad) * star.r;
                      const y = Math.sin(rad) * star.r;
                      return star.four ? (
                        <g
                          key={idx}
                          transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${star.s})`}
                          opacity={star.o}
                        >
                          <path
                            d="M 0 -9 L 1.8 -1.8 L 9 0 L 1.8 1.8 L 0 9 L -1.8 1.8 L -9 0 L -1.8 -1.8 Z"
                            fill="#FFF6CF"
                          />
                        </g>
                      ) : (
                        <circle
                          key={idx}
                          cx={x.toFixed(1)}
                          cy={y.toFixed(1)}
                          r={3.2 * star.s}
                          fill="#FFEBA8"
                          opacity={star.o}
                        />
                      );
                    })}
                  </g>
                </svg>
              </motion.div>
            </div>

            {/* Double-lined Arch Showcase (~20% more compact with luminous rim backlight) */}
            <div className="relative">
              {/* Outer floating antique gold arch hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-sm border border-[#F5D67D]/62 shadow-[0_0_26px_rgba(248,210,104,0.28)]"
              />

              <div
                className={`relative overflow-hidden rounded-t-[999px] rounded-b-sm border border-[#F7DC8C]/88 bg-[#1B090C] p-1 transition-shadow duration-700 ${
                  activeSlide.id === 'padmavati'
                    ? 'shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),0_0_42px_8px_rgba(250,212,108,0.48),0_0_105px_24px_rgba(218,154,42,0.3)]'
                    : 'shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),0_0_32px_2px_rgba(232,190,94,0.2)]'
                }`}
              >
                <div className="relative aspect-[4/4.65] w-full overflow-hidden rounded-t-[999px] rounded-b-[2px] bg-[#160709]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <ResilientImage
                        src={activeSlide.image}
                        alt={activeSlide.alt}
                        loading="eager"
                        className={`h-full w-full object-cover ${
                          activeSlide.positionClass || 'object-center'
                        }`}
                        fallbackLabel={activeSlide.caption}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Deep espresso bottom vignette with luxury centered caption overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#160609]/95 via-[#160609]/62 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-4 text-center sm:px-5 sm:pb-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col items-center"
                      >
                        <p className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.22em] text-[#E9CA79]">
                          {activeSlide.eyebrow}
                        </p>
                        <p className="mt-1.5 max-w-[330px] font-serif text-[1.08rem] sm:text-[1.22rem] font-medium leading-snug text-[#FAF3E7]">
                          {activeSlide.caption}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Mini Thumbnail Preview Cards directly beneath the arch */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {thumbnailSlides.map(({ slide, index }) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={slide.label}
                    className={`group overflow-hidden rounded-sm border bg-[#1C090C] p-1.5 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#D9BA73] shadow-[0_0_0_1px_rgba(217,186,115,0.28)]'
                        : 'border-[#D9BA73]/28 hover:border-[#D9BA73]/70'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#140608]">
                      <ResilientImage
                        src={slide.image}
                        alt={slide.label}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          slide.positionClass || 'object-center'
                        }`}
                        fallbackLabel={slide.label}
                      />
                    </div>
                    <p
                      className={`mt-2 truncate px-0.5 text-[11px] sm:text-xs font-medium transition-colors ${
                        isActive
                          ? 'text-[#F5E0A3]'
                          : 'text-[#EFE3D2]/80 group-hover:text-[#FAF3E7]'
                      }`}
                    >
                      {slide.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

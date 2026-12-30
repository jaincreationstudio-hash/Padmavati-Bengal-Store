import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/storeConfig';
import type { Language, TranslationContent } from '../data/translations';

interface HeaderProps {
  t: TranslationContent;
  language: Language;
  onToggleLanguage: () => void;
}

function LotusMark({ className = 'h-5 w-6' }: { className?: string }) {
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
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.5C13.2 14.2 10.2 10.8 9.2 6.8C12.8 7.5 15.6 10.5 18 16.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.5C22.8 14.2 25.8 10.8 26.8 6.8C23.2 7.5 20.4 10.5 18 16.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.8C11.8 16.8 7.2 15.2 4 12.2C7.8 11.2 12.2 12.5 18 16.8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.8C24.2 16.8 28.8 15.2 32 12.2C28.2 11.2 23.8 12.5 18 16.8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 20.2H27.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function Header({ t, language, onToggleLanguage }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const desktopLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#collections', label: t.nav.collections },
    { href: '#occasions', label: t.nav.occasions },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  const mobileLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#collections', label: t.nav.collections },
    { href: '#occasions', label: t.nav.occasions },
    { href: '#video', label: t.nav.video },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#visit', label: t.nav.visit },
    { href: '#contact', label: t.nav.contact },
  ];

  const whatsappUrl = buildWhatsAppUrl(t.floatingWhatsapp.greeting);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#1B090C]/96 backdrop-blur-md border-[#D9BA73]/28 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#1B090C]/88 backdrop-blur-sm border-[#D9BA73]/16'
      } text-[#FAF3E7]`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8 lg:px-10">
        {/* Zone 1: Minimal Lotus Emblem + Clean Brand Lockup */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label={t.brandName}
        >
          <LotusMark className="h-5 w-7 text-[#D9BA73] transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif text-base sm:text-lg font-semibold tracking-[0.16em] text-[#F2DC9F]">
            {t.brandMain}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-[#D9BA73]/30"
          />
          <span className="hidden sm:inline-block text-[10px] font-medium tracking-[0.18em] text-[#E6D5BE]/65">
            {t.brandSub}
          </span>
        </a>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium"
        >
          {desktopLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#EFE3D2]/85 transition-colors hover:text-[#F2DC9F] group"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px scale-x-0 origin-left bg-[#D9BA73] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Dual Language Segmented Switch + WhatsApp Icon + Metallic Gold Contact CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={t.langToggleAria}
            className="hidden sm:inline-flex items-center overflow-hidden rounded-sm border border-[#D9BA73]/35 bg-[#261013] text-[11px] font-semibold tracking-wider cursor-pointer transition-colors hover:border-[#D9BA73]/65 whitespace-nowrap shrink-0"
          >
            <span
              className={`px-2.5 py-1.5 transition-colors ${
                language === 'en'
                  ? 'bg-gradient-to-b from-[#E8CA7A] to-[#C89D4C] text-[#1E0D0F]'
                  : 'text-[#EFE3D2]/75'
              }`}
            >
              EN
            </span>
            <span
              className={`px-2.5 py-1.5 transition-colors ${
                language === 'kn'
                  ? 'bg-gradient-to-b from-[#E8CA7A] to-[#C89D4C] text-[#1E0D0F]'
                  : 'text-[#EFE3D2]/75'
              }`}
            >
              ಕನ್ನಡ
            </span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.whatsappCta}
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D9BA73]/38 bg-[#2A1115] text-[#E8D29B] transition-colors hover:border-[#D9BA73] hover:bg-[#3A171C]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="hidden md:inline-flex h-9 items-center justify-center rounded-sm bg-gradient-to-b from-[#EBD083] via-[#D8B260] to-[#BD923F] px-4.5 text-[11px] font-bold tracking-[0.16em] text-[#210E11] shadow-[0_4px_16px_rgba(217,186,115,0.22)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
          >
            {t.nav.contactBtn}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D9BA73]/25 text-[#F2E0BA] transition-colors hover:bg-[#D9BA73]/12 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden fixed inset-x-0 top-[68px] bottom-0 z-40 bg-[#1B090C] overflow-y-auto border-t border-[#D9BA73]/25"
          >
            <div className="flex flex-col px-6 py-8">
              <nav
                aria-label="Mobile"
                className="flex flex-col divide-y divide-[#D9BA73]/12"
              >
                {mobileLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 font-serif text-2xl font-medium text-[#FAF3E7] hover:text-[#E8CA7A] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-[#EBD083] to-[#C29643] px-6 py-3 text-sm font-bold text-[#210E11] hover:brightness-110 transition-all"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.whatsappCta}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onToggleLanguage();
                    setMobileOpen(false);
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#D9BA73]/40 px-6 py-3 text-sm font-medium text-[#F2E0BA] hover:bg-[#D9BA73]/10 transition-colors cursor-pointer"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {language === 'en'
                      ? 'Switch to ಕನ್ನಡ (Kannada)'
                      : 'Switch to English'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

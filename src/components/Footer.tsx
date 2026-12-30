import { ArrowUp, Globe, MapPin, Phone } from 'lucide-react';
import { STORE_INFO } from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent;
  onToggleLanguage: () => void;
}

export function Footer({ t, onToggleLanguage }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#collections', label: t.nav.collections },
    { href: '#occasions', label: t.nav.occasions },
    { href: '#video', label: t.nav.video },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#visit', label: t.nav.visit },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#1A0D0F] border-t border-[#D9BA73]/30 text-[#FAF3E7]">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-3xl font-semibold tracking-tight text-[#FAF3E7]"
            >
              {t.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EFE3D2]/75">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs text-[#E8D29B]">
              {t.footer.ownerLine}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E8D29B]">
              {t.footer.linksTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#EFE3D2]/80">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F2E0BA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E8D29B]">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#EFE3D2]/85">
              <a
                href={STORE_INFO.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-[#F2E0BA] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#E8D29B]" aria-hidden="true" />
                <span>{STORE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-[#F2E0BA]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8D29B]" aria-hidden="true" />
                <span>{t.contact.locationValue}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onToggleLanguage}
              className="mt-6 inline-flex items-center gap-1.5 rounded-sm border border-[#D9BA73]/40 px-3.5 py-2 text-xs font-medium text-[#F2E0BA] transition-colors hover:bg-[#D9BA73]/15 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.langToggleLabel}</span>
            </button>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D9BA73]/20 pt-8 text-xs text-[#EFE3D2]/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-medium text-[#E8D29B] transition-colors hover:text-[#FAF3E7] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

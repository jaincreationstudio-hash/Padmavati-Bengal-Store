import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';

interface FloatingWhatsAppProps {
  t: TranslationContent;
}

export function FloatingWhatsApp({ t }: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(t.floatingWhatsapp.greeting);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.label}
      title={t.floatingWhatsapp.label}
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#1F6F4A] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#195A3C] focus-visible:outline-[#C8A86B]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}

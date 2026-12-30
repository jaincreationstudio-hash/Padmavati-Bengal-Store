import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';

interface VisitAndContactSectionProps {
  t: TranslationContent;
}

interface GeneralFormState {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

type GeneralFormErrors = Partial<Record<keyof GeneralFormState, string>>;

export function VisitAndContactSection({ t }: VisitAndContactSectionProps) {
  const [form, setForm] = useState<GeneralFormState>({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<GeneralFormErrors>({});
  const [prepared, setPrepared] = useState<{ url: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = (key: keyof GeneralFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: GeneralFormErrors = {};
    if (!form.name.trim()) next.name = t.contact.errors.name;
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = t.contact.errors.phone;
    if (!form.subject.trim()) next.subject = t.contact.errors.subject;
    if (!form.message.trim()) next.message = t.contact.errors.message;

    if (Object.keys(next).length > 0) {
      setErrors(next);
      setPrepared(null);
      return;
    }

    const message = [
      'Hello Padmavati Bengal Store,',
      '',
      `Name: ${form.name.trim()}`,
      `Mobile Number: ${form.phone.trim()}`,
      `Subject: ${form.subject.trim()}`,
      '',
      `Message: ${form.message.trim()}`,
      '',
      'Thank you.',
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setPrepared({ url, message });
    setCopied(false);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = prepared.message;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-sm border bg-[#FFFBF2] px-3.5 py-2.5 text-sm text-[#1E1618] placeholder:text-[#867871] transition-colors focus:border-[#4A131E] focus:outline-none';

  return (
    <>
      {/* Visit Our Store / Google Maps — Warm Latte Cream Canvas */}
      <section
        id="visit"
        className="bg-[#ECE0CC] py-20 md:py-28 border-b border-[#B38A3E]/25"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#6A1B33]">
                {t.visit.kicker}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-[#231214]">
                {t.visit.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#524440]">
                {t.visit.subtitle}
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#3B151B]/15 pt-6 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#6A1B33]">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="text-[#231214] font-medium">
                    {t.contact.locationValue}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#6A1B33]">
                    {t.visit.coordinatesLabel}
                  </dt>
                  <dd className="text-[#231214] font-mono text-xs tabular-nums">
                    {STORE_INFO.coordinates.lat}, {STORE_INFO.coordinates.lng}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#5C4E48]">
                {t.visit.noteNoStreet}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#3B151B] px-5 py-2.5 text-sm font-semibold text-[#F2E0BA] transition-colors hover:bg-[#231214] whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>{t.visit.directionsBtn}</span>
                </a>
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#3B151B]/30 bg-[#FAF3E7] px-5 py-2.5 text-sm font-medium text-[#3B151B] transition-colors hover:bg-[#3B151B]/6 whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.visit.openMapsBtn}</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#6A1B33] underline decoration-[#B38A3E] underline-offset-4 hover:text-[#231214] whitespace-nowrap"
                >
                  <span>{t.visit.contactBtn}</span>
                </a>
              </div>
            </motion.div>

            {/* Google Map Frame with Antique Brass Border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 p-2 border border-[#B38A3E]/45 rounded-sm bg-[#FAF3E7] min-h-[340px] sm:min-h-[420px]"
            >
              <iframe
                src={STORE_INFO.googleMapsEmbedUrl}
                title={t.visit.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full rounded-[2px] border-0 min-h-[320px] sm:min-h-[400px]"
                allowFullScreen
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Us Section — Deep Burgundy-Coffee Band */}
      <section
        id="contact"
        className="relative bg-[#3B131C] text-[#FAF3E7] py-20 md:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 60% at 15% 25%, rgba(217, 186, 115, 0.14) 0%, rgba(59, 19, 28, 0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Direct Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#E8D29B]">
                {t.contact.kicker}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-[#FAF3E7]">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#F2E0D8]/85">
                {t.contact.subtitle}
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#D9BA73]/30 pt-6">
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#E8D29B]">
                    {t.contact.storeLabel}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-[#FAF3E7]">
                    {t.brandName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#E8D29B]">
                    {t.contact.ownerLabel}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#FAF3E7]">
                    {STORE_INFO.owner}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#E8D29B]">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="mt-1 text-base text-[#F2E0D8]">
                    {t.contact.locationValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-[#E8D29B]">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-[#F2E0BA] tabular-nums">
                    <a href={STORE_INFO.phoneHref} className="hover:underline">
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Three Prominent Actions */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#D9BA73] px-4 py-2.5 text-sm font-semibold text-[#231214] transition-colors hover:bg-[#E7CC8C] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(t.floatingWhatsapp.greeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#D9BA73]/60 px-4 py-2.5 text-sm font-semibold text-[#FAF3E7] transition-colors hover:bg-[#FAF3E7]/10 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D29B]" aria-hidden="true" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <a
                  href={STORE_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#FAF3E7]/30 px-4 py-2.5 text-sm font-medium text-[#FAF3E7] transition-colors hover:bg-[#FAF3E7]/10 whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.directionsBtn}</span>
                </a>
              </div>
            </motion.div>

            {/* General Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-sm border border-[#D9BA73]/40 bg-[#FAF3E7] p-6 sm:p-8 text-[#1E1618] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]"
            >
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231214]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#524440]">
                {t.contact.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#2E2623]">
                      {t.contact.fields.name} <span className="text-[#8E2430]">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder={t.contact.fields.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className={`${inputBase} ${errors.name ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[#2E2623]">
                      {t.contact.fields.phone} <span className="text-[#8E2430]">*</span>
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder={t.contact.fields.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold text-[#2E2623]">
                    {t.contact.fields.subject} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder={t.contact.fields.subjectPlaceholder}
                    aria-invalid={Boolean(errors.subject)}
                    className={`${inputBase} ${errors.subject ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-semibold text-[#2E2623]">
                    {t.contact.fields.message} <span className="text-[#8E2430]">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder={t.contact.fields.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBase} ${errors.message ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#231214] px-6 py-3 text-sm font-semibold text-[#F2E0BA] transition-colors hover:bg-[#3B151B] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitBtn}</span>
                </button>

                {prepared && (
                  <div
                    role="status"
                    className="rounded-sm border border-[#B38A3E]/45 bg-[#F3E8D8] p-4 text-sm text-[#1E1618]"
                  >
                    <p className="leading-relaxed text-[#3E3530]">
                      {t.contact.whatsappNotice}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={prepared.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#4A131E] px-4 py-2 text-xs font-semibold text-[#FAF3E7] hover:bg-[#380D16] transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.openWhatsappAgain}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#3B151B]/25 px-4 py-2 text-xs font-medium text-[#3B151B] hover:bg-[#3B151B]/5 transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-[#8E6D35]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? t.contact.copied : t.contact.copyMessage}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  STORE_INFO,
} from '../config/storeConfig';
import type { TranslationContent } from '../data/translations';

interface OccasionsSectionProps {
  t: TranslationContent;
}

interface EventFormState {
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string;
  city: string;
  productsRequired: string;
  details: string;
  consent: boolean;
  venue: string;
  guestCount: string;
  quantity: string;
  colours: string;
  budget: string;
  additional: string;
}

type EventFormErrors = Partial<Record<
  'fullName' | 'phone' | 'eventType' | 'eventDate' | 'city' | 'productsRequired' | 'details' | 'consent',
  string
>>;

const INITIAL_FORM: EventFormState = {
  fullName: '',
  phone: '',
  eventType: '',
  eventDate: '',
  city: '',
  productsRequired: '',
  details: '',
  consent: false,
  venue: '',
  guestCount: '',
  quantity: '',
  colours: '',
  budget: '',
  additional: '',
};

export function OccasionsSection({ t }: OccasionsSectionProps) {
  const [form, setForm] = useState<EventFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [showOptional, setShowOptional] = useState(false);
  const [prepared, setPrepared] = useState<{ url: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof EventFormState>(key: K, value: EventFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): EventFormErrors => {
    const next: EventFormErrors = {};
    if (!form.fullName.trim()) next.fullName = t.occasions.errors.fullName;
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = t.occasions.errors.phone;
    if (!form.eventType.trim()) next.eventType = t.occasions.errors.eventType;
    if (!form.eventDate.trim()) next.eventDate = t.occasions.errors.eventDate;
    if (!form.city.trim()) next.city = t.occasions.errors.city;
    if (!form.productsRequired.trim()) next.productsRequired = t.occasions.errors.productsRequired;
    if (!form.details.trim()) next.details = t.occasions.errors.details;
    if (!form.consent) next.consent = t.occasions.errors.consent;
    return next;
  };

  const formatMessage = (): string => {
    const lines = [
      'Hello Padmavati Bengal Store,',
      '',
      'I would like to enquire about products for an upcoming event.',
      '',
      `Name: ${form.fullName.trim()}`,
      `Contact Number: ${form.phone.trim()}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.eventDate}`,
      `Event Location: ${form.city.trim()}`,
      `Products Required: ${form.productsRequired.trim()}`,
      `Enquiry Details: ${form.details.trim()}`,
    ];

    if (form.venue.trim()) lines.push(`Event Venue: ${form.venue.trim()}`);
    if (form.guestCount.trim()) lines.push(`Approximate Guest Count: ${form.guestCount.trim()}`);
    if (form.quantity.trim()) lines.push(`Approximate Quantity: ${form.quantity.trim()}`);
    if (form.colours.trim()) lines.push(`Preferred Colours: ${form.colours.trim()}`);
    if (form.budget.trim()) lines.push(`Budget Range: ${form.budget.trim()}`);
    if (form.additional.trim()) lines.push(`Additional Requirements: ${form.additional.trim()}`);

    lines.push('', 'Please contact me regarding availability and pricing.', '', 'Thank you.');
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPrepared(null);
      return;
    }

    const message = formatMessage();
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
    <section
      id="occasions"
      className="bg-[#EFE0DC] py-20 md:py-28 border-b border-[#4A131E]/12"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Editorial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#6A1B33]">
              {t.occasions.kicker}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.12] text-[#231214]">
              {t.occasions.title}
            </h2>

            <div className="mt-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#B38A3E]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#6A1B33]" />
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#4E3E3B]">
              {t.occasions.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4E3E3B]/90">
              {t.occasions.lead}
            </p>

            <div className="mt-8 border-t border-[#4A131E]/15 pt-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#6A1B33]">
                {t.occasions.listTitle}
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {t.occasions.eventTypes.map((type) => (
                  <li
                    key={type}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#231214]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-4 shrink-0 bg-[#B38A3E]"
                    />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#3B151B]/30 bg-[#FAF3E7] px-5 py-2.5 text-sm font-medium text-[#3B151B] transition-colors hover:bg-[#3B151B] hover:text-[#FAF3E7] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.occasions.directCall}</span>
              </a>
              <a
                href={buildWhatsAppUrl(t.floatingWhatsapp.greeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#4A131E] px-5 py-2.5 text-sm font-semibold text-[#FAF3E7] transition-colors hover:bg-[#380D16] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.occasions.directWhatsapp}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Form Surface */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-sm border border-[#B38A3E]/40 bg-[#FAF3E7] p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(35,18,20,0.22)]"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231214]">
              {t.occasions.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#524440]">
              {t.occasions.formSubtitle}
            </p>
            <p className="mt-1 text-xs text-[#6B5E58]">
              {t.occasions.requiredNote}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.fullName} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="ev-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder={t.occasions.fields.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${errors.fullName ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ev-phone" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.phone} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="ev-phone"
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder={t.occasions.fields.phonePlaceholder}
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

              {/* Row 2 */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-type" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.eventType} <span className="text-[#8E2430]">*</span>
                  </label>
                  <select
                    id="ev-type"
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                    aria-invalid={Boolean(errors.eventType)}
                    className={`${inputBase} ${errors.eventType ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  >
                    <option value="">{t.occasions.fields.eventTypePlaceholder}</option>
                    {t.occasions.eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.eventType}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ev-date" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.eventDate} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="ev-date"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    aria-invalid={Boolean(errors.eventDate)}
                    className={`${inputBase} tabular-nums ${errors.eventDate ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.eventDate && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.eventDate}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-city" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.city} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="ev-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder={t.occasions.fields.cityPlaceholder}
                    aria-invalid={Boolean(errors.city)}
                    className={`${inputBase} ${errors.city ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.city && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ev-products" className="block text-xs font-semibold text-[#2E2623]">
                    {t.occasions.fields.productsRequired} <span className="text-[#8E2430]">*</span>
                  </label>
                  <input
                    id="ev-products"
                    type="text"
                    value={form.productsRequired}
                    onChange={(e) => updateField('productsRequired', e.target.value)}
                    placeholder={t.occasions.fields.productsPlaceholder}
                    aria-invalid={Boolean(errors.productsRequired)}
                    className={`${inputBase} ${errors.productsRequired ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                  />
                  {errors.productsRequired && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.productsRequired}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Enquiry Details */}
              <div>
                <label htmlFor="ev-details" className="block text-xs font-semibold text-[#2E2623]">
                  {t.occasions.fields.details} <span className="text-[#8E2430]">*</span>
                </label>
                <textarea
                  id="ev-details"
                  rows={3}
                  value={form.details}
                  onChange={(e) => updateField('details', e.target.value)}
                  placeholder={t.occasions.fields.detailsPlaceholder}
                  aria-invalid={Boolean(errors.details)}
                  className={`${inputBase} ${errors.details ? 'border-[#8E2430]' : 'border-[#B38A3E]/30'}`}
                />
                {errors.details && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.details}</span>
                  </p>
                )}
              </div>

              {/* Expandable Optional Details */}
              <div className="border-t border-[#3B151B]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setShowOptional((prev) => !prev)}
                  aria-expanded={showOptional}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B151B] hover:text-[#6A1B33] transition-colors cursor-pointer"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showOptional ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {showOptional
                      ? t.occasions.optionalToggleHide
                      : t.occasions.optionalToggleShow}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {showOptional && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="ev-venue" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.venue}
                          </label>
                          <input
                            id="ev-venue"
                            type="text"
                            value={form.venue}
                            onChange={(e) => updateField('venue', e.target.value)}
                            placeholder={t.occasions.fields.venuePlaceholder}
                            className={`${inputBase} border-[#B38A3E]/30`}
                          />
                        </div>

                        <div>
                          <label htmlFor="ev-guests" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.guestCount}
                          </label>
                          <input
                            id="ev-guests"
                            type="text"
                            value={form.guestCount}
                            onChange={(e) => updateField('guestCount', e.target.value)}
                            placeholder={t.occasions.fields.guestCountPlaceholder}
                            className={`${inputBase} tabular-nums border-[#B38A3E]/30`}
                          />
                        </div>

                        <div>
                          <label htmlFor="ev-quantity" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.quantity}
                          </label>
                          <input
                            id="ev-quantity"
                            type="text"
                            value={form.quantity}
                            onChange={(e) => updateField('quantity', e.target.value)}
                            placeholder={t.occasions.fields.quantityPlaceholder}
                            className={`${inputBase} border-[#B38A3E]/30`}
                          />
                        </div>

                        <div>
                          <label htmlFor="ev-colours" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.colours}
                          </label>
                          <input
                            id="ev-colours"
                            type="text"
                            value={form.colours}
                            onChange={(e) => updateField('colours', e.target.value)}
                            placeholder={t.occasions.fields.coloursPlaceholder}
                            className={`${inputBase} border-[#B38A3E]/30`}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="ev-budget" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.budget}
                          </label>
                          <select
                            id="ev-budget"
                            value={form.budget}
                            onChange={(e) => updateField('budget', e.target.value)}
                            className={`${inputBase} border-[#B38A3E]/30`}
                          >
                            <option value="">{t.occasions.fields.budgetPlaceholder}</option>
                            {t.occasions.budgetOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="ev-additional" className="block text-xs font-semibold text-[#2E2623]">
                            {t.occasions.fields.additional}
                          </label>
                          <textarea
                            id="ev-additional"
                            rows={2}
                            value={form.additional}
                            onChange={(e) => updateField('additional', e.target.value)}
                            placeholder={t.occasions.fields.additionalPlaceholder}
                            className={`${inputBase} border-[#B38A3E]/30`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Consent Checkbox */}
              <div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2E2623] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => updateField('consent', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#4A131E] cursor-pointer"
                  />
                  <span>
                    {t.occasions.fields.consent} <span className="text-[#8E2430]">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8E2430]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.consent}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#4A131E] px-6 py-3 text-sm font-semibold text-[#FAF3E7] transition-colors hover:bg-[#380D16] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.occasions.submitBtn}</span>
              </button>

              {prepared && (
                <div
                  role="status"
                  className="rounded-sm border border-[#B38A3E]/45 bg-[#F3E8D8] p-4 text-sm text-[#1E1618]"
                >
                  <p className="leading-relaxed text-[#3E3530]">
                    {t.occasions.whatsappNotice}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={prepared.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#231214] px-4 py-2 text-xs font-semibold text-[#FAF3E7] hover:bg-[#3B151B] transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.occasions.openWhatsappAgain}</span>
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
                      <span>{copied ? t.occasions.copied : t.occasions.copyMessage}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

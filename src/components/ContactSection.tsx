import {FormEvent, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {COMPANY_INFO} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import type {ContactFormData, SubmissionApiResponse} from '../types/logistics';
import {AbidjanMap} from './AbidjanMap';
import {TextReveal} from './TextReveal';

const INITIAL_CONTACT: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionApiResponse | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);
  const {t} = useLanguage();

  const hasWhatsApp = Boolean(COMPANY_INFO.whatsappDigits.trim());

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) nextErrors.fullName = t.contact.errors.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t.contact.errors.email;
    }
    if (form.subject.trim().length < 2) {
      nextErrors.subject = t.contact.errors.subject;
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = t.contact.errors.message;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const data: SubmissionApiResponse = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || t.contact.fallbackServerError);
        return;
      }

      setConfirmation(data);
      setErrors({});
    } catch {
      setServerError(t.contact.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15';

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.contact.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.contact.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Coordinates + WhatsApp + Opening Hours + Google Maps */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#0B1F3A]">{COMPANY_INFO.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{t.meta.companyLocation}</p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B1F3A]">{t.contact.addressLabel}</dt>
                    <dd className="text-slate-600">{t.meta.addressPlaceholder}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B1F3A]">{t.contact.phoneLabel}</dt>
                    <dd className="text-slate-600">{t.meta.phonePlaceholder}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0B1F3A]">{t.contact.whatsappLabel}</dt>
                    <dd className="text-slate-600">{t.meta.whatsappPlaceholder}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#0B1F3A]">{t.contact.emailLabel}</dt>
                    <dd className="text-slate-600">{t.meta.emailPlaceholder}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" aria-hidden="true" />
                  <div className="w-full">
                    <dt className="font-semibold text-[#0B1F3A]">{t.contact.hoursLabel}</dt>
                    <dd className="mt-1.5 space-y-1">
                      {t.meta.openingHours.map((slot) => (
                        <div
                          key={slot.days}
                          className="flex flex-wrap justify-between gap-2 text-slate-600"
                        >
                          <span className="font-medium text-slate-700">{slot.days}</span>
                          <span className="tabular-nums">{slot.hours}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-slate-200 pt-5">
                {hasWhatsApp ? (
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t.contact.whatsappOpen}
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t.contact.whatsappSetupBtn}
                    </button>
                    {whatsappNotice && (
                      <p className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
                        {t.contact.whatsappNotice}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Google Maps centrée sur Abidjan */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.contact.mapHeading}
              </p>
              <AbidjanMap />
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-6">
            <h3 className="text-xl font-bold text-[#0B1F3A]">{t.contact.formTitle}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.contact.formSubtitle}</p>

            {confirmation ? (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      {t.contact.confirmedRefPrefix} · {confirmation.referenceId}
                    </p>
                    <h4 className="mt-1 text-lg font-bold text-[#0B1F3A]">
                      {t.contact.confirmedTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {confirmation.mode === 'relayed'
                        ? confirmation.message
                        : t.contact.localRecordedFallback}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setForm(INITIAL_CONTACT);
                  }}
                  className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132D52]"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-fullName" className="block text-sm font-semibold text-[#0B1F3A]">
                    {t.contact.labels.fullName}
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder={t.contact.placeholders.fullName}
                    className={inputClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.contact.labels.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder={t.contact.placeholders.email}
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.contact.labels.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder={t.contact.placeholders.phone}
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#0B1F3A]">
                    {t.contact.labels.subject}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder={t.contact.placeholders.subject}
                    className={inputClass}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0B1F3A]">
                    {t.contact.labels.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={t.contact.placeholders.message}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132D52] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? t.contact.submitLoading : t.contact.submitIdle}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

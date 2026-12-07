import {FormEvent, useEffect, useState} from 'react';
import {AlertCircle, Check, CheckCircle2, Copy} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {QuoteFormData, SubmissionApiResponse} from '../types/logistics';
import {TextReveal} from './TextReveal';

interface QuoteSectionProps {
  preselectedService: string;
  preselectedDestination: string;
}

const INITIAL_FORM: QuoteFormData = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceType: '',
  originCity: '',
  destinationCity: '',
  cargoNature: '',
  estimatedWeightVolume: '',
  preferredPickupDate: '',
  additionalDescription: '',
};

export function QuoteSection({preselectedService, preselectedDestination}: QuoteSectionProps) {
  const [form, setForm] = useState<QuoteFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionApiResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const {t} = useLanguage();

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({...prev, serviceType: preselectedService}));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDestination) {
      setForm((prev) => ({...prev, destinationCity: preselectedDestination}));
    }
  }, [preselectedDestination]);

  const validateClient = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) next.fullName = t.quote.errors.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t.quote.errors.email;
    }
    const phoneDigits = form.phone.replace(/[\s\-().+]/g, '');
    if (phoneDigits.length < 8 || !/^[0-9]+$/.test(phoneDigits)) {
      next.phone = t.quote.errors.phone;
    }
    if (!form.serviceType) next.serviceType = t.quote.errors.serviceType;
    if (form.originCity.trim().length < 2) next.originCity = t.quote.errors.originCity;
    if (form.destinationCity.trim().length < 2) {
      next.destinationCity = t.quote.errors.destinationCity;
    }
    if (form.cargoNature.trim().length < 2) {
      next.cargoNature = t.quote.errors.cargoNature;
    }
    if (form.estimatedWeightVolume.trim().length < 1) {
      next.estimatedWeightVolume = t.quote.errors.estimatedWeightVolume;
    }
    if (!form.preferredPickupDate) {
      next.preferredPickupDate = t.quote.errors.preferredPickupDate;
    }
    return next;
  };

  const handleFieldChange = (field: keyof QuoteFormData, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = {...prev};
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const data: SubmissionApiResponse = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || t.quote.fallbackServerError);
        return;
      }

      setConfirmation(data);
      setErrors({});
    } catch {
      setServerError(t.quote.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServiceLabel =
    t.services.items.find((svc) => svc.valueKey === form.serviceType)?.title ?? form.serviceType;

  const handleCopySummary = async () => {
    if (!confirmation) return;
    const summary = [
      `${t.quote.confirmedRefPrefix} : ${confirmation.referenceId}`,
      `${t.quote.labels.fullName} : ${form.fullName}`,
      `${t.quote.labels.companyName} : ${form.companyName || '-'}`,
      `${t.quote.labels.email} : ${form.email}`,
      `${t.quote.labels.phone} : ${form.phone}`,
      `${t.quote.confirmedServiceLabel} : ${selectedServiceLabel}`,
      `${t.quote.confirmedRouteLabel} : ${form.originCity} -> ${form.destinationCity}`,
      `${t.quote.confirmedCargoLabel} : ${form.cargoNature} (${form.estimatedWeightVolume})`,
      `${t.quote.confirmedDateLabel} : ${form.preferredPickupDate}`,
      `${t.quote.labels.additionalDescription} : ${form.additionalDescription || '-'}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setServerError(null);
  };

  const inputBaseClass =
    'mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15';

  return (
    <section id="devis" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left editorial guidance column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.quote.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.quote.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.quote.subtitle}
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-sm font-bold text-[#0B1F3A]">{t.quote.tipsTitle}</h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {t.quote.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right form column */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-9 lg:col-span-8">
            {confirmation ? (
              <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      {t.quote.confirmedRefPrefix} · {confirmation.referenceId}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0B1F3A]">
                      {t.quote.confirmedTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {confirmation.mode === 'relayed'
                        ? t.quote.relayedSuccessFallback
                        : t.quote.localRecordedFallback}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-xs text-slate-500">{t.quote.confirmedServiceLabel}</span>
                    <p className="font-semibold text-[#0B1F3A]">{selectedServiceLabel}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500">{t.quote.confirmedRouteLabel}</span>
                    <p className="font-semibold text-[#0B1F3A]">
                      {form.originCity} → {form.destinationCity}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500">{t.quote.confirmedCargoLabel}</span>
                    <p className="font-semibold text-[#0B1F3A]">
                      {form.cargoNature} ({form.estimatedWeightVolume})
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500">{t.quote.confirmedDateLabel}</span>
                    <p className="font-semibold text-[#0B1F3A] tabular-nums">
                      {form.preferredPickupDate}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        {t.quote.copiedSummary}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {t.quote.copySummary}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center rounded-lg bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132D52]"
                  >
                    {t.quote.newRequest}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-fullName" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.fullName}
                    </label>
                    <input
                      id="quote-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder={t.quote.placeholders.fullName}
                      className={inputBaseClass}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-companyName" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.companyName}
                    </label>
                    <input
                      id="quote-companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder={t.quote.placeholders.companyName}
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.email}
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder={t.quote.placeholders.email}
                      className={inputBaseClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.phone}
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder={t.quote.placeholders.phone}
                      className={inputBaseClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-serviceType" className="block text-sm font-semibold text-[#0B1F3A]">
                    {t.quote.labels.serviceType}
                  </label>
                  <select
                    id="quote-serviceType"
                    value={form.serviceType}
                    onChange={(e) => handleFieldChange('serviceType', e.target.value)}
                    className={inputBaseClass}
                  >
                    <option value="">{t.quote.placeholders.serviceDefault}</option>
                    {t.services.items.map((svc) => (
                      <option key={svc.id} value={svc.valueKey}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.serviceType}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-originCity" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.originCity}
                    </label>
                    <input
                      id="quote-originCity"
                      type="text"
                      value={form.originCity}
                      onChange={(e) => handleFieldChange('originCity', e.target.value)}
                      placeholder={t.quote.placeholders.originCity}
                      className={inputBaseClass}
                    />
                    {errors.originCity && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.originCity}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-destinationCity"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      {t.quote.labels.destinationCity}
                    </label>
                    <input
                      id="quote-destinationCity"
                      type="text"
                      value={form.destinationCity}
                      onChange={(e) => handleFieldChange('destinationCity', e.target.value)}
                      placeholder={t.quote.placeholders.destinationCity}
                      className={inputBaseClass}
                    />
                    {errors.destinationCity && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.destinationCity}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-cargoNature" className="block text-sm font-semibold text-[#0B1F3A]">
                      {t.quote.labels.cargoNature}
                    </label>
                    <input
                      id="quote-cargoNature"
                      type="text"
                      value={form.cargoNature}
                      onChange={(e) => handleFieldChange('cargoNature', e.target.value)}
                      placeholder={t.quote.placeholders.cargoNature}
                      className={inputBaseClass}
                    />
                    {errors.cargoNature && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.cargoNature}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-estimatedWeightVolume"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      {t.quote.labels.estimatedWeightVolume}
                    </label>
                    <input
                      id="quote-estimatedWeightVolume"
                      type="text"
                      value={form.estimatedWeightVolume}
                      onChange={(e) => handleFieldChange('estimatedWeightVolume', e.target.value)}
                      placeholder={t.quote.placeholders.estimatedWeightVolume}
                      className={inputBaseClass}
                    />
                    {errors.estimatedWeightVolume && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.estimatedWeightVolume}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-preferredPickupDate"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    {t.quote.labels.preferredPickupDate}
                  </label>
                  <input
                    id="quote-preferredPickupDate"
                    type="date"
                    value={form.preferredPickupDate}
                    onChange={(e) => handleFieldChange('preferredPickupDate', e.target.value)}
                    className={`${inputBaseClass} sm:max-w-xs tabular-nums`}
                  />
                  {errors.preferredPickupDate && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.preferredPickupDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-additionalDescription"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    {t.quote.labels.additionalDescription}
                  </label>
                  <textarea
                    id="quote-additionalDescription"
                    rows={4}
                    value={form.additionalDescription}
                    onChange={(e) => handleFieldChange('additionalDescription', e.target.value)}
                    placeholder={t.quote.placeholders.additionalDescription}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#D94E0B] px-7 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? t.quote.submitLoading : t.quote.submitIdle}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

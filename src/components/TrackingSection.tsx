import {FormEvent, useState} from 'react';
import {AlertCircle, ArrowRight, Info, PackageSearch} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {TrackingApiResponse} from '../types/logistics';
import {TextReveal} from './TextReveal';

interface TrackingSectionProps {
  onGoToContact: () => void;
}

export function TrackingSection({onGoToContact}: TrackingSectionProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrackingApiResponse | null>(null);
  const [clientError, setClientError] = useState<string | null>(null);
  const {t} = useLanguage();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = trackingCode.trim().toUpperCase();

    if (!cleaned || !/^[A-Z0-9-]{5,32}$/.test(cleaned)) {
      setClientError(t.tracking.invalidFormatClient);
      setResult(null);
      return;
    }

    setClientError(null);
    setLoading(true);
    try {
      const response = await fetch(`/api/tracking?code=${encodeURIComponent(cleaned)}`);
      const data: TrackingApiResponse = await response.json();
      setResult(data);
    } catch {
      setClientError(t.tracking.networkError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="suivi" className="border-y border-slate-200 bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                {t.tracking.eyebrow}
              </p>
              <TextReveal
                as="h2"
                variant="light"
                text={t.tracking.title}
                className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
              />
            </div>
            <p className="text-sm text-slate-600">{t.tracking.formatHint}</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-7">
            <label htmlFor="tracking-number-input" className="sr-only">
              {t.tracking.inputLabel}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <PackageSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="tracking-number-input"
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  placeholder={t.tracking.inputPlaceholder}
                  maxLength={32}
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white ps-11 pe-4 font-mono text-sm text-[#0B1F3A] placeholder:font-sans placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/15"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#D94E0B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? t.tracking.submitLoading : t.tracking.submitIdle}
              </button>
            </div>
          </form>

          {clientError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <span>{clientError}</span>
            </div>
          )}

          {/* Zone d'affichage du statut de l'expédition */}
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-6">
            {!result ? (
              <div className="flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">{t.tracking.emptyTitle}</p>
                  <p className="mt-1">{t.tracking.emptySubtitle}</p>
                </div>
                <span className="font-mono text-xs text-slate-500">{t.tracking.endpointReady}</span>
              </div>
            ) : result.status === 'found' && result.shipment ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <span className="font-mono text-xs text-slate-500">
                      {t.tracking.referencePrefix} · {result.trackingNumber}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#0B1F3A]">
                      {result.shipment.currentStatus}
                    </h3>
                  </div>
                  {result.shipment.updatedAt && (
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      {t.tracking.updatedLabel} : {result.shipment.updatedAt}
                    </span>
                  )}
                </div>

                {result.shipment.milestones.length > 0 && (
                  <ol className="mt-5 space-y-4">
                    {result.shipment.milestones.map((step, i) => (
                      <li key={`${step.timestamp}-${i}`} className="flex items-start gap-4 text-sm">
                        <span className="pt-0.5 font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                          {step.timestamp}
                        </span>
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">
                            {step.stage} · {step.location}
                          </p>
                          <p className="text-slate-600">{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3A]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-slate-500">
                      {t.tracking.searchedPrefix} : {result.trackingNumber}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">
                      {result.status === 'api_not_configured'
                        ? t.tracking.statusNotConfiguredTitle
                        : result.status === 'not_found'
                          ? t.tracking.statusNotFoundTitle
                          : t.tracking.statusUnavailableTitle}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {result.status === 'api_not_configured'
                        ? t.tracking.statusNotConfiguredBody
                        : result.status === 'not_found'
                          ? t.tracking.statusNotFoundBody
                          : result.message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-600">{t.tracking.noFakeStatusNote}</p>
                  <button
                    type="button"
                    onClick={onGoToContact}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#C2410C] hover:text-[#0B1F3A]"
                  >
                    {t.tracking.ctaContactOps}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

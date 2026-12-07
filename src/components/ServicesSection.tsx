import {useState} from 'react';
import {ArrowUpRight, FileCheck2, PackageCheck} from 'lucide-react';
import {SERVICES} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import {TextReveal} from './TextReveal';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

interface LocalizedServiceCardData {
  id: string;
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  title: string;
  valueKey: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt: string;
}

function ServiceImage({src, alt, title}: {src: string; alt: string; title: string}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#1C3F6E] p-6 text-center text-white">
        <PackageCheck className="h-10 w-10 text-orange-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

function ServiceCard({
  service,
  spanClass,
  servicePrefix,
  ctaLabel,
  onSelect,
}: {
  service: LocalizedServiceCardData;
  spanClass: string;
  servicePrefix: string;
  ctaLabel: string;
  onSelect: (valueKey: string) => void;
}) {
  // Service D uses an architectural customs workflow visual instead of a photo card
  if (!service.image) {
    return (
      <article
        className={`${spanClass} flex flex-col justify-between rounded-xl border border-[#1C3F6E] bg-[#0B1F3A] p-7 text-white transition-transform duration-200 hover:-translate-y-0.5`}
      >
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-semibold tracking-wider text-orange-400">
              {servicePrefix} {service.code}
            </span>
            <FileCheck2 className="h-5 w-5 text-orange-400" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{service.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{service.description}</p>

          <ol className="mt-6 space-y-3 border-t border-white/15 pt-5">
            {service.highlights.map((step, idx) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-100">
                <span className="pt-0.5 font-mono text-xs font-semibold text-orange-400 tabular-nums">
                  0{idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-7 pt-2">
          <button
            type="button"
            onClick={() => onSelect(service.valueKey)}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D94E0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            {ctaLabel}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`${spanClass} group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md`}
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <ServiceImage src={service.image} alt={service.imageAlt || service.title} title={service.title} />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#C2410C]">
            {servicePrefix} {service.code}
          </span>
          <h3 className="mt-2 text-xl font-bold text-[#0B1F3A]">{service.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.description}</p>

          <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94E0B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => onSelect(service.valueKey)}
            className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#D94E0B] hover:bg-[#D94E0B] hover:text-white"
          >
            {ctaLabel}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({onSelectServiceForQuote}: ServicesSectionProps) {
  const {t} = useLanguage();

  const localizedServices: LocalizedServiceCardData[] = t.services.items.map((item) => {
    const asset = SERVICES.find((s) => s.id === item.id);
    return {
      ...item,
      image: asset?.image,
    };
  });

  const [road, sea, air, transit, warehouse, distribution] = localizedServices;

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.services.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.services.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetric bento grid for Services A-E */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ServiceCard
            service={road}
            spanClass="lg:col-span-7"
            servicePrefix={t.services.servicePrefix}
            ctaLabel={t.services.ctaQuote}
            onSelect={onSelectServiceForQuote}
          />
          <ServiceCard
            service={sea}
            spanClass="lg:col-span-5"
            servicePrefix={t.services.servicePrefix}
            ctaLabel={t.services.ctaQuote}
            onSelect={onSelectServiceForQuote}
          />
          <ServiceCard
            service={air}
            spanClass="lg:col-span-4"
            servicePrefix={t.services.servicePrefix}
            ctaLabel={t.services.ctaQuote}
            onSelect={onSelectServiceForQuote}
          />
          <ServiceCard
            service={transit}
            spanClass="lg:col-span-4"
            servicePrefix={t.services.servicePrefix}
            ctaLabel={t.services.ctaQuote}
            onSelect={onSelectServiceForQuote}
          />
          <ServiceCard
            service={warehouse}
            spanClass="lg:col-span-4"
            servicePrefix={t.services.servicePrefix}
            ctaLabel={t.services.ctaQuote}
            onSelect={onSelectServiceForQuote}
          />
        </div>

        {/* Horizontal split card for Service F: Livraison et distribution */}
        <article className="group mt-6 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 lg:grid-cols-12">
          <div className="aspect-[16/10] overflow-hidden bg-slate-200 lg:col-span-5 lg:aspect-auto lg:h-full">
            <ServiceImage
              src={distribution.image || ''}
              alt={distribution.imageAlt || distribution.title}
              title={distribution.title}
            />
          </div>
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#C2410C]">
                {t.services.servicePrefix} {distribution.code}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-[#0B1F3A]">{distribution.title}</h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                {distribution.description}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
                {distribution.highlights.map((item) => (
                  <p key={item} className="text-sm leading-relaxed text-slate-700">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(distribution.valueKey)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132D52]"
              >
                {t.services.ctaDistribution}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

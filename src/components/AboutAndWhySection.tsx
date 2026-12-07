import {ArrowRight, ShieldCheck} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {TextReveal} from './TextReveal';

interface AboutAndWhySectionProps {
  onRequestQuote: () => void;
}

export function AboutAndWhySection({onRequestQuote}: AboutAndWhySectionProps) {
  const {t} = useLanguage();

  return (
    <>
      {/* À propos de nous */}
      <section id="apropos" className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left column: Intro, Mission, Vision */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
                {t.about.eyebrow}
              </p>
              <TextReveal
                as="h2"
                variant="light"
                text={t.about.title}
                className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-700">{t.about.intro}</p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h3 className="text-base font-bold text-[#0B1F3A]">{t.about.missionTitle}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t.about.missionText}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h3 className="text-base font-bold text-[#0B1F3A]">{t.about.visionTitle}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t.about.visionText}
                  </p>
                </div>
              </div>
            </div>

            {/* Right column: Nos valeurs */}
            <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h3 className="text-xl font-bold text-[#0B1F3A]">{t.about.valuesTitle}</h3>
                <ShieldCheck className="h-5 w-5 text-[#C2410C]" aria-hidden="true" />
              </div>

              <div className="divide-y divide-slate-100">
                {t.about.values.map((val, idx) => (
                  <div key={val.title} className="flex items-start gap-4 py-4 first:pt-5 last:pb-0">
                    <span className="pt-1 font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#0B1F3A]">{val.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {val.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir ? */}
      <section className="bg-[#0B1F3A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
                {t.about.whyEyebrow}
              </p>
              <TextReveal
                as="h2"
                variant="dark"
                text={t.about.whyTitle}
                className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
              />
            </div>

            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D94E0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              {t.about.whyCta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.about.whyItems.map((item, idx) => (
              <div
                key={item.number}
                className={`rounded-xl border border-white/15 bg-[#132D52]/70 p-6 sm:p-7 ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <span className="font-mono text-xs font-semibold text-orange-400 tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

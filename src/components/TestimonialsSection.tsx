import {useLanguage} from '../i18n/LanguageContext';
import {TextReveal} from './TextReveal';

export function TestimonialsSection() {
  const {t} = useLanguage();

  return (
    <section id="temoignages" className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.testimonials.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.testimonials.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>

          <p className="max-w-md rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium leading-relaxed text-amber-950">
            {t.testimonials.demoBanner}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.testimonials.items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#C2410C]">{item.corridor}</span>
                  <span>{t.testimonials.demoTag}</span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  « {item.quote} »
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-[#0B1F3A]">{item.author}</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {item.role} · {item.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

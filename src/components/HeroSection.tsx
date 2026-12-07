import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Ship} from 'lucide-react';
import {HERO_IMAGE} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import {TextReveal} from './TextReveal';

interface HeroSectionProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
  ready?: boolean;
}

export function HeroSection({
  onExploreServices,
  onRequestQuote,
  ready = true,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const {t} = useLanguage();

  return (
    <section id="accueil" className="relative overflow-hidden bg-[#0B1F3A]">
      {/* Hero full-width media backdrop */}
      <div className="relative flex min-h-[600px] items-center lg:min-h-[680px]">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt={t.hero.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-end bg-gradient-to-br from-[#061326] via-[#0B1F3A] to-[#132D52] pe-16 opacity-90"
          >
            <Ship className="h-64 w-64 text-white/10" />
          </div>
        )}

        {/* Measured contrast scrim ensuring WCAG AA legibility in LTR & RTL */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45 rtl:bg-gradient-to-l"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium tracking-wide text-orange-400">
              {t.meta.companyLocation} · {t.meta.sector}
            </p>

            <TextReveal
              as="h1"
              variant="dark"
              immediate
              ready={ready}
              text={t.hero.title}
              className="mt-4 text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1.18] tracking-tight"
            />

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D94E0B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                {t.hero.ctaQuote}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[46px] items-center whitespace-nowrap shrink-0 rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                {t.hero.ctaServices}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width 4-column advantages strip below hero */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.hero.advantages.map((item) => (
            <div key={item.index} className="px-4 py-6 sm:px-6 sm:first:ps-0 sm:last:pe-0">
              <div className="font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                {item.index}
              </div>
              <h2 className="mt-1.5 text-base font-bold text-[#0B1F3A]">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

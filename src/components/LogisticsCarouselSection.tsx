import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Truck} from 'lucide-react';
import {LOGISTICS_CAROUSEL_SLIDES} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import {TextReveal} from './TextReveal';

interface LogisticsCarouselSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

function SlideImage({src, alt, title}: {src: string; alt: string; title: string}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#1C3F6E] p-6 text-center text-white">
        <Truck className="h-10 w-10 text-orange-400" aria-hidden="true" />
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
      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function LogisticsCarouselSection({
  onSelectServiceForQuote,
}: LogisticsCarouselSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const {t, isRtl} = useLanguage();

  const slides = LOGISTICS_CAROUSEL_SLIDES.map((slide) => {
    const copy = t.carousel.slides[slide.id];
    return {
      ...slide,
      localizedMode: copy?.mode ?? slide.mode,
      localizedCorridor: copy?.corridor ?? slide.corridor,
      localizedTitle: copy?.title ?? slide.title,
      localizedDescription: copy?.description ?? slide.description,
      localizedAlt: copy?.alt ?? slide.alt,
    };
  });

  const totalSlides = slides.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const trackRect = track.getBoundingClientRect();
      let closestIdx = 0;
      let closestDistance = Infinity;

      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const slideRect = slide.getBoundingClientRect();
        const dist = isRtl
          ? Math.abs(slideRect.right - trackRect.right)
          : Math.abs(slideRect.left - trackRect.left);
        if (dist < closestDistance) {
          closestDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, {passive: true});
    return () => track.removeEventListener('scroll', handleScroll);
  }, [isRtl]);

  const scrollToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
    const slideEl = slideRefs.current[clamped];
    const track = trackRef.current;
    if (!slideEl || !track) return;

    const trackRect = track.getBoundingClientRect();
    const slideRect = slideEl.getBoundingClientRect();
    const delta = isRtl ? slideRect.right - trackRect.right : slideRect.left - trackRect.left;

    track.scrollBy({
      left: delta,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <section
      id="carrousel-transport"
      aria-roledescription="carousel"
      aria-label={t.carousel.ariaLabel}
      className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & horizontal controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.carousel.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.carousel.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label={t.carousel.prevAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === totalSlides - 1}
                aria-label={t.carousel.nextAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal snap-scroll track */}
        <div
          ref={trackRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollToSlide(isRtl ? activeIndex - 1 : activeIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollToSlide(isRtl ? activeIndex + 1 : activeIndex - 1);
            }
          }}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94E0B]"
        >
          {slides.map((slide, idx) => (
            <article
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              aria-roledescription="slide"
              aria-label={`${idx + 1} / ${totalSlides} : ${slide.localizedTitle}`}
              className="group flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300 sm:w-[64%] lg:w-[48%]"
            >
              <div className="overflow-hidden bg-slate-100">
                <SlideImage
                  src={slide.image}
                  alt={slide.localizedAlt}
                  title={slide.localizedTitle}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#C2410C] tabular-nums">
                      {slide.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0B1F3A]">{slide.localizedMode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{slide.localizedCorridor}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-[#0B1F3A]">
                    {slide.localizedTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {slide.localizedDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(slide.linkedService)}
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D94E0B] sm:text-sm"
                  >
                    {t.carousel.ctaPlan}
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Slide quick jump bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={t.carousel.dotsAria}>
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${t.carousel.showPrefix} ${slide.localizedTitle}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    isCurrent ? 'w-9 bg-[#D94E0B]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <p className="text-xs text-slate-500">{t.carousel.helper}</p>
        </div>
      </div>
    </section>
  );
}

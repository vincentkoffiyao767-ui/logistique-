import {useEffect, useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Expand, Package, X} from 'lucide-react';
import {MASONRY_GALLERY} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import type {GalleryCategory, GalleryPhotoItem} from '../types/logistics';
import {TextReveal} from './TextReveal';

interface MasonryGallerySectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

function GalleryThumb({
  item,
  localizedTitle,
  localizedAlt,
}: {
  item: GalleryPhotoItem;
  localizedTitle: string;
  localizedAlt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${item.aspectClass} flex w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#1C3F6E] p-6 text-center text-white`}
      >
        <Package className="h-9 w-9 text-orange-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold">{localizedTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={localizedAlt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${item.aspectClass} w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]`}
    />
  );
}

export function MasonryGallerySection({onSelectServiceForQuote}: MasonryGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Tout');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const {t, isRtl} = useLanguage();

  const categoryOptions: Array<{key: GalleryCategory; label: string}> = [
    {key: 'Tout', label: t.gallery.categories.all},
    {key: 'Transport routier', label: t.gallery.categories.road},
    {key: 'Transport maritime', label: t.gallery.categories.sea},
    {key: 'Transport aérien', label: t.gallery.categories.air},
    {key: 'Transit & Entreposage', label: t.gallery.categories.transitWarehouse},
  ];

  const getCategoryLabel = (key: GalleryCategory) =>
    categoryOptions.find((c) => c.key === key)?.label ?? key;

  const localizedItems = MASONRY_GALLERY.map((item) => {
    const copy = t.gallery.items[item.id];
    return {
      ...item,
      localizedTitle: copy?.title ?? item.title,
      localizedCaption: copy?.caption ?? item.caption,
      localizedAxis: copy?.axisLabel ?? item.axisLabel,
      localizedAlt: copy?.alt ?? item.alt,
      localizedCategory: getCategoryLabel(item.category),
    };
  });

  const filteredItems =
    activeCategory === 'Tout'
      ? localizedItems
      : localizedItems.filter((item) => item.category === activeCategory);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          return isRtl
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : (prev + 1) % filteredItems.length;
        });
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          return isRtl
            ? (prev + 1) % filteredItems.length
            : (prev - 1 + filteredItems.length) % filteredItems.length;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length, isRtl]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="galerie" className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.gallery.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.gallery.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label={t.gallery.filterAria}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {categoryOptions.map(({key, label}) => {
            const isSelected = activeCategory === key;
            const count =
              key === 'Tout'
                ? MASONRY_GALLERY.length
                : MASONRY_GALLERY.filter((item) => item.category === key).length;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(key)}
                className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'bg-[#0B1F3A] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#0B1F3A]'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-orange-400' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* True staggered Masonry columns */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${t.gallery.expandAriaPrefix} : ${item.localizedTitle}`}
                className="relative block w-full overflow-hidden bg-slate-100 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E0B]"
              >
                <GalleryThumb
                  item={item}
                  localizedTitle={item.localizedTitle}
                  localizedAlt={item.localizedAlt}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061326]/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#061326]/80 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#C2410C]">{item.localizedCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.localizedAxis}</span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-[#0B1F3A]">{item.localizedTitle}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.localizedCaption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-[#C2410C] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0B1F3A]">{activeItem.localizedCategory}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#061326] p-3 sm:p-5">
              <img
                src={activeItem.image}
                alt={activeItem.localizedAlt}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] w-auto max-w-full rounded-lg object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={t.gallery.prevAria}
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute start-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-[#061326]/80 text-white transition-colors hover:bg-[#D94E0B]"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label={t.gallery.nextAria}
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute end-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-[#061326]/80 text-white transition-colors hover:bg-[#D94E0B]"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <h3 id="gallery-lightbox-title" className="text-lg font-bold text-[#0B1F3A]">
                  {activeItem.localizedTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{activeItem.localizedCaption}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const service = activeItem.linkedService;
                  setLightboxIndex(null);
                  onSelectServiceForQuote(service);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D94E0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                {t.gallery.ctaQuote}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

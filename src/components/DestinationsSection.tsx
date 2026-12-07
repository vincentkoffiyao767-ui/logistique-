import {useState} from 'react';
import {ArrowRight, Globe2, MapPin} from 'lucide-react';
import {DESTINATIONS} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import type {DestinationNode} from '../types/logistics';
import {TextReveal} from './TextReveal';

interface DestinationsSectionProps {
  onSelectDestinationForQuote: (destinationName: string) => void;
}

export function DestinationsSection({onSelectDestinationForQuote}: DestinationsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(DESTINATIONS[0].id);
  const {t} = useLanguage();

  const selected: DestinationNode =
    DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0];
  const selectedCopy = t.destinations.nodes[selected.id] ?? {
    name: selected.name,
    regionLabel: selected.regionLabel,
    summary: selected.summary,
    modes: selected.modes,
  };

  return (
    <section id="destinations" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              {t.destinations.eyebrow}
            </p>
            <TextReveal
              as="h2"
              variant="light"
              text={t.destinations.title}
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.destinations.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Illustrative Geographical Map of Côte d'Ivoire + International Corridors */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 pb-4">
              <span className="text-sm font-semibold text-[#0B1F3A]">
                {t.destinations.mapTitle}
              </span>
              <span className="text-xs text-slate-500">{t.destinations.mapHint}</span>
            </div>

            <div dir="ltr" className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-[#07162B] p-4">
              <svg
                viewBox="0 0 460 350"
                role="img"
                aria-label={t.destinations.mapAria}
                className="h-auto w-full"
              >
                {/* Subtle coordinate grid */}
                <g stroke="#1C3F6E" strokeWidth="0.6" opacity="0.45">
                  <line x1="0" y1="70" x2="460" y2="70" />
                  <line x1="0" y1="140" x2="460" y2="140" />
                  <line x1="0" y1="210" x2="460" y2="210" />
                  <line x1="0" y1="280" x2="460" y2="280" />
                  <line x1="90" y1="0" x2="90" y2="350" />
                  <line x1="180" y1="0" x2="180" y2="350" />
                  <line x1="270" y1="0" x2="270" y2="350" />
                  <line x1="360" y1="0" x2="360" y2="350" />
                </g>

                {/* Stylized silhouette of Côte d'Ivoire */}
                <path
                  d="M 105 56 L 148 48 L 195 42 L 238 56 L 266 76 L 262 115 L 278 158 L 284 202 L 272 246 L 278 272 L 245 276 L 210 278 L 172 286 L 128 296 L 94 304 L 84 268 L 72 222 L 82 178 L 74 134 L 86 92 Z"
                  fill="#132D52"
                  stroke="#3B6AA0"
                  strokeWidth="1.6"
                />

                {/* Ocean Gulf of Guinea label */}
                <text x="148" y="328" fill="#64748B" fontSize="10" fontFamily="DM Sans, sans-serif">
                  {t.destinations.gulfLabel}
                </text>

                {/* Road corridors from Abidjan */}
                <g stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" fill="none">
                  <path d="M 248 266 L 194 198 L 210 152 L 185 68" />
                  <path d="M 248 266 L 122 290" />
                  <path d="M 194 198 L 108 175" />
                </g>

                {/* International maritime & air corridor arcs */}
                <g stroke="#EA580C" strokeWidth="1.75" strokeDasharray="5 4" fill="none" opacity="0.85">
                  <path d="M 248 266 Q 320 205 378 118" />
                  <path d="M 122 290 Q 45 315 24 335" />
                </g>

                {/* Destination markers */}
                {DESTINATIONS.map((node) => {
                  const isActive = node.id === selected.id;
                  const isHub = node.type === 'hub';
                  const nodeCopy = t.destinations.nodes[node.id];
                  const markerLabel =
                    node.id === 'autres-villes'
                      ? t.destinations.otherCitiesShort
                      : node.id === 'international'
                        ? t.destinations.internationalShort
                        : (nodeCopy?.name ?? node.name);

                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(node.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${t.destinations.selectAriaPrefix} ${nodeCopy?.name ?? node.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={14}
                          fill="none"
                          stroke="#EA580C"
                          strokeWidth="1.5"
                          opacity="0.7"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHub ? 7.5 : 5.5}
                        fill={isActive || isHub ? '#EA580C' : '#FFFFFF'}
                        stroke="#061326"
                        strokeWidth="2"
                      />
                      <text
                        x={node.x + (node.id === 'autres-villes' ? -6 : 11)}
                        y={node.y + (node.id === 'autres-villes' ? -11 : 4)}
                        textAnchor={node.id === 'autres-villes' ? 'middle' : 'start'}
                        fill={isActive ? '#FDBA74' : '#E2E8F0'}
                        fontSize={isHub ? '11.5' : '10.5'}
                        fontWeight={isActive || isHub ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, Noto Sans Arabic, Noto Sans SC, sans-serif"
                      >
                        {markerLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive destination selector list */}
            <div className="mt-5 flex flex-wrap gap-2">
              {DESTINATIONS.map((node) => {
                const active = node.id === selected.id;
                const nodeCopy = t.destinations.nodes[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {nodeCopy?.name ?? node.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Selected destination inspector */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                {selected.type === 'international' ? (
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{selectedCopy.regionLabel}</span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-[#0B1F3A]">{selectedCopy.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {selectedCopy.summary}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.destinations.modesHeading}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#0B1F3A]">
                  {selectedCopy.modes.map((mode, idx) => (
                    <span key={mode} className="inline-flex items-center gap-3">
                      <span>{mode}</span>
                      {idx < selectedCopy.modes.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.destinations.coverageHeading}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t.destinations.coverageText}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectDestinationForQuote(selectedCopy.name)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D94E0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                {t.destinations.ctaQuote}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

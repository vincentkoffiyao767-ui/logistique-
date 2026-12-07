import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {COMPANY_INFO} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';

interface LoadingScreenProps {
  visible: boolean;
  durationMs?: number;
  onComplete: () => void;
}

export function LoadingScreen({
  visible,
  durationMs = 5000,
  onComplete,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const {t} = useLanguage();

  useEffect(() => {
    if (!visible) return;

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [visible, durationMs, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={t.loader.ariaLabel}
          initial={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 text-white select-none"
        >
          {/* Centered Golden Triangle + Logo Lockup */}
          <div className="relative flex w-full max-w-[380px] flex-col items-center justify-center">
            <svg
              viewBox="0 0 360 320"
              aria-hidden="true"
              className="h-auto w-full max-w-[340px] sm:max-w-[380px]"
              fill="none"
            >
              <defs>
                <linearGradient id="gold-stroke-primary" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#9A6B16" />
                </linearGradient>
                <linearGradient id="gold-stroke-soft" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#B8860B" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Outer golden triangle drawn progressively over 5 seconds */}
              <motion.path
                d="M 180 20 L 336 290 L 24 290 Z"
                stroke="url(#gold-stroke-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{pathLength: 0, opacity: 0.3}}
                animate={{pathLength: 1, opacity: 1}}
                transition={{
                  pathLength: {duration: durationMs / 1000, ease: [0.22, 1, 0.36, 1]},
                  opacity: {duration: 0.6},
                }}
              />

              {/* Subtle inner golden geometric triangle */}
              <motion.path
                d="M 180 48 L 312 276 L 48 276 Z"
                stroke="url(#gold-stroke-soft)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{pathLength: 0}}
                animate={{pathLength: 1}}
                transition={{
                  duration: (durationMs / 1000) * 0.92,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            {/* Centered Brand Logo inside the golden triangle */}
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="absolute top-[55%] flex -translate-y-1/2 flex-col items-center text-center"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
                fill="none"
              >
                <rect
                  x="1"
                  y="1"
                  width="38"
                  height="38"
                  rx="8"
                  fill="#09090B"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                />
                <path
                  d="M9 28V12H14.5V18.5L21 12H27.5L19.4 19.6L28 28H21.3L14.5 20.6V28H9Z"
                  fill="#FFFFFF"
                />
                <rect x="26.5" y="12" width="5" height="5" rx="1" fill="#D4AF37" />
              </svg>

              <p className="mt-3.5 bg-black/80 px-3 py-1 font-display text-sm font-extrabold tracking-[0.14em] text-white sm:text-base">
                {COMPANY_INFO.name}
              </p>
              <p className="mt-1 bg-black/80 px-2 text-[11px] font-medium tracking-wide text-[#E5C158] sm:text-xs">
                {t.meta.companyLocation}
              </p>
            </motion.div>
          </div>

          {/* 5-second loading progress bar */}
          <div className="mt-8 flex w-full max-w-[240px] flex-col items-center gap-2.5">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-[#9A6B16] via-[#D4AF37] to-[#FDE68A] rtl:origin-right"
                style={{transform: `scaleX(${progress / 100})`}}
              />
            </div>

            <div className="flex w-full items-center justify-between text-xs text-slate-400">
              <span>{t.loader.loadingLabel}</span>
              <span className="font-mono font-semibold text-[#E5C158] tabular-nums">
                {progress}%
              </span>
            </div>
          </div>

          {/* Accessible skip control */}
          <button
            type="button"
            onClick={onComplete}
            className="mt-8 min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#D4AF37] hover:text-[#FDE68A]"
          >
            {t.loader.skipButton}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

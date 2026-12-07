import {motion, useReducedMotion} from 'motion/react';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  variant?: 'light' | 'dark';
  className?: string;
  immediate?: boolean;
  ready?: boolean;
  staggerSec?: number;
}

export function TextReveal({
  text,
  as = 'h2',
  variant = 'light',
  className = '',
  immediate = false,
  ready = true,
  staggerSec = 0.055,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const trimmed = text.trim();
  const isCjkNoSpace = /[\u4e00-\u9fff]/.test(trimmed) && !trimmed.includes(' ');

  const words = isCjkNoSpace
    ? Array.from(trimmed).reduce<string[]>((acc, ch, i) => {
        if (i % 2 === 0) acc.push(ch);
        else acc[acc.length - 1] += ch;
        return acc;
      }, [])
    : trimmed.split(/\s+/);

  const gradientClass =
    variant === 'dark'
      ? 'bg-gradient-to-r from-white via-[#FDE68A] to-[#D4AF37] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#0B1F3A] via-[#8B5E0B] to-[#C2780A] bg-clip-text text-transparent';

  const gapClass = isCjkNoSpace ? '' : 'me-[0.26em]';

  const content = words.map((word, index) => {
    const isLast = index === words.length - 1;

    if (prefersReducedMotion) {
      return (
        <span
          key={`${trimmed}-${word}-${index}`}
          className={`inline-block pb-[0.18em] -mb-[0.18em] ${gradientClass} ${
            isLast ? '' : gapClass
          }`}
        >
          {word}
        </span>
      );
    }

    return (
      <span
        key={`${trimmed}-${word}-${index}`}
        className={`inline-block overflow-hidden align-bottom pb-[0.18em] -mb-[0.18em] ${
          isLast ? '' : gapClass
        }`}
      >
        <motion.span
          className={`inline-block will-change-transform ${gradientClass}`}
          initial={{y: '105%', opacity: 0}}
          animate={immediate ? (ready ? {y: '0%', opacity: 1} : {y: '105%', opacity: 0}) : undefined}
          whileInView={!immediate ? {y: '0%', opacity: 1} : undefined}
          viewport={!immediate ? {once: true, amount: 0.25} : undefined}
          transition={{
            duration: 0.55,
            delay: index * staggerSec,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
        </motion.span>
      </span>
    );
  });

  if (as === 'h1') {
    return (
      <h1 aria-label={text} className={className}>
        {content}
      </h1>
    );
  }

  if (as === 'h3') {
    return (
      <h3 aria-label={text} className={className}>
        {content}
      </h3>
    );
  }

  return (
    <h2 aria-label={text} className={className}>
      {content}
    </h2>
  );
}

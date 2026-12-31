import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: EASE }}
      className={cn('mb-14', align === 'center' ? 'text-center' : 'text-left', className)}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#86C232]/30 bg-[#86C232]/10 px-4 py-1.5 mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#86C232]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#86C232] animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
        {title}
      </h2>
      <div
        className={cn(
          'w-24 h-1 rounded-full bg-gradient-to-r from-[#61892F] via-[#86C232] to-[#C5F05C] mb-4',
          align === 'center' && 'mx-auto'
        )}
      />
      {subtitle && (
        <p
          className={cn(
            'text-gray-400 text-lg max-w-3xl leading-relaxed',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  amount?: number;
}

export function Reveal({ children, delay = 0, y = 24, className, amount = 0.2 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface CountUpProps {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ to, suffix = '', duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

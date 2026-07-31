import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 0.7, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <h2 className="font-script text-gold-gradient text-5xl leading-tight">{children}</h2>
      <span className="gold-rule w-40" />
    </div>
  );
}

export function Ornament() {
  return (
    <svg viewBox="0 0 160 24" className="h-6 w-40 text-gold" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 12h50" />
        <path d="M106 12h50" />
        <path d="M80 4c-8 0-14 4-14 8s6 8 14 8 14-4 14-8-6-8-14-8z" opacity="0.8" />
        <path d="M66 12h-6M100 12h6" />
      </g>
    </svg>
  );
}

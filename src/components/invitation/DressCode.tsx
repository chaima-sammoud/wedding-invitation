import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import groom from "@/assets/dress-groom.png";
import bride from "@/assets/dress-bride.png";
import { Monogram } from "./Monogram";
import { Reveal } from "./Reveal";

const PALETTE = [
  { name: "Ivoire", value: "oklch(0.97 0.012 90)" },
  { name: "Crème", value: "oklch(0.93 0.035 90)" },
  { name: "Champagne", value: "oklch(0.85 0.075 88)" },
  { name: "Bordeaux", value: "oklch(0.38 0.13 20)" },
  { name: "Noir", value: "oklch(0.16 0.01 60)" },
];

const INSPIRATION = {
  monsieur: {
    title: "Monsieur",
    lines: ["Smoking noir ou costume sombre", "Nœud papillon & pochette claire", "Souliers vernis"],
  },
  madame: {
    title: "Madame",
    lines: ["Robe longue de soirée", "Tons champagne, ivoire ou bordeaux", "Élégance discrète et lumineuse"],
  },
} as const;

type Silhouette = keyof typeof INSPIRATION;

export function DressCode() {
  const [selected, setSelected] = useState<Silhouette | null>(null);
  const detail = selected ? INSPIRATION[selected] : null;

  return (
    <section className="flex flex-col items-center gap-8 bg-background px-6 py-24 text-center">
      <Reveal className="flex flex-col items-center gap-4">
        <Monogram className="h-16 w-16" />
        <h2 className="font-display text-3xl tracking-[0.28em] text-gold-deep uppercase sm:text-4xl">
          Dress Code
        </h2>
        <span className="gold-rule w-40" />
        <p className="max-w-xs font-serif text-lg leading-relaxed text-muted-foreground italic">
          Votre élégance
          <br />
          sublimera notre journée
        </p>
      </Reveal>

      <Reveal delay={0.1} className="w-full max-w-md">
        <div className="grid grid-cols-2 items-end gap-2 sm:gap-6">
          {(["monsieur", "madame"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected((s) => (s === key ? null : key))}
              aria-pressed={selected === key}
              aria-label={`Inspirations ${INSPIRATION[key].title}`}
              className={`group relative rounded-2xl p-2 transition-all ${
                selected === key ? "bg-secondary/70 ring-1 ring-gold/50" : "hover:bg-secondary/50"
              }`}
            >
              <img
                src={key === "monsieur" ? groom : bride}
                alt={
                  key === "monsieur"
                    ? "Silhouette masculine en smoking noir"
                    : "Silhouette féminine en robe longue champagne"
                }
                width={640}
                height={1280}
                loading="lazy"
                className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.15} className="flex flex-col items-center gap-6">
        <p className="max-w-xs font-serif text-base leading-relaxed text-muted-foreground italic">
          Choisissez une silhouette
          <br />
          pour découvrir les inspirations
        </p>

        <ul className="flex items-center gap-4">
          {PALETTE.map((c) => (
            <li key={c.name}>
              <span
                title={c.name}
                aria-label={c.name}
                className="block h-8 w-8 rounded-full border border-gold/50 shadow-[0_4px_10px_oklch(0.55_0.09_70/0.25)] sm:h-9 sm:w-9"
                style={{ backgroundColor: c.value }}
              />
            </li>
          ))}
        </ul>
      </Reveal>

      <AnimatePresence mode="wait">
        {detail && (
          <motion.div
            key={detail.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.22, 0.7, 0.3, 1] }}
            className="shadow-elegant w-full max-w-md rounded-2xl border border-gold/30 bg-card p-6"
          >
            <p className="font-script text-3xl text-gold-deep">{detail.title}</p>
            <span className="gold-rule mx-auto my-3 block w-24" />
            <ul className="flex flex-col gap-1">
              {detail.lines.map((l) => (
                <li key={l} className="font-serif text-lg text-foreground/80">
                  {l}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

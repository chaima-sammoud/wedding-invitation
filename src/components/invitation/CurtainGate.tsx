import { AnimatePresence, motion } from "motion/react";
import curtain from "@/assets/curtain-left.jpg";
import doors from "@/assets/doors.jpg";
import ballroom from "@/assets/ballroom.jpg";
import { Monogram } from "./Monogram";

type Stage = 0 | 1 | 2;

const EASE_FABRIC = [0.16, 0.84, 0.28, 1] as const;

export function CurtainGate({ stage, onAdvance }: { stage: Stage; onAdvance: () => void }) {
  const curtainsOpen = stage >= 1;
  const doorsOpen = stage >= 2;

  return (
    <AnimatePresence>
      <motion.div
        key="gate"
        className="fixed inset-0 z-40 overflow-hidden bg-[oklch(0.18_0.03_60)] select-none"
        style={{ perspective: 1400 }}
        onClick={stage < 2 ? onAdvance : undefined}
        initial={{ opacity: 1 }}
        animate={{ opacity: doorsOpen ? 0 : 1 }}
        transition={{ duration: 1.4, delay: doorsOpen ? 1.9 : 0 }}
      >
        {/* Room behind the doors */}
        <motion.img
          src={ballroom}
          alt="Salle de bal du palais illuminée par des lustres en cristal"
          width={1024}
          height={1408}
          className="absolute inset-0 h-full w-full object-cover"
          animate={{ scale: doorsOpen ? 1.35 : 1.02 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,oklch(0.15_0.02_60/0.75))]" />

        {/* Golden double doors */}
        {[0, 1].map((side) => (
          <motion.div
            key={side}
            className="absolute top-0 h-full w-1/2 shadow-elegant"
            style={{
              left: side === 0 ? 0 : "50%",
              transformOrigin: side === 0 ? "left center" : "right center",
              transformStyle: "preserve-3d",
              backgroundImage: `url(${doors})`,
              backgroundSize: "200% 100%",
              backgroundPosition: side === 0 ? "left center" : "right center",
            }}
            animate={{
              rotateY: doorsOpen ? (side === 0 ? 88 : -88) : 0,
              filter: doorsOpen ? "brightness(0.65)" : "brightness(1)",
            }}
            transition={{ duration: 2.2, ease: [0.42, 0, 0.2, 1] }}
          />
        ))}

        {/* Light spilling from the seam */}
        <motion.div
          className="pointer-events-none absolute top-0 left-1/2 h-full w-40 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,oklch(0.95_0.09_88/0.9),transparent)] blur-2xl"
          animate={{ opacity: doorsOpen ? 1 : curtainsOpen ? 0.55 : 0.25 }}
          transition={{ duration: 1.6 }}
        />

        {/* Curtains */}
        {[0, 1].map((side) => (
          <motion.div
            key={`c${side}`}
            className="absolute top-0 h-full w-[56%]"
            style={{
              left: side === 0 ? 0 : "auto",
              right: side === 1 ? 0 : "auto",
              transformOrigin: side === 0 ? "left center" : "right center",
            }}
            animate={
              curtainsOpen
                ? { x: side === 0 ? "-88%" : "88%", scaleX: 0.72, skewY: side === 0 ? 1.2 : -1.2 }
                : { x: "0%", scaleX: 1, skewY: 0 }
            }
            transition={{ duration: 3, ease: EASE_FABRIC }}
          >
            <img
              src={curtain}
              alt=""
              width={640}
              height={1408}
              className="h-full w-full object-cover"
              style={{ transform: side === 1 ? "scaleX(-1)" : undefined }}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,oklch(0.3_0.03_60/0.35),transparent_35%,transparent_70%,oklch(0.3_0.03_60/0.3))]" />
          </motion.div>
        ))}

        {/* Intro overlay */}
        <AnimatePresence>
          {stage === 0 && (
            <motion.div
              key="intro"
              className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-8 text-center"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, oklch(0.2 0.03 60 / 0.62) 0%, oklch(0.18 0.02 60 / 0.32) 65%, transparent 100%)",
              }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.3 }}
              >
                <Monogram className="h-36 w-36 drop-shadow-[0_0_28px_oklch(0.85_0.09_88/0.55)]" />
              </motion.div>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
                className="glow-gold rounded-full border border-[color-mix(in_oklab,var(--gold)_55%,transparent)] bg-wine/90 px-7 py-3 font-serif text-base tracking-wide text-gold-light backdrop-blur-sm"
              >
                Appuyez pour voir l'invitation
              </motion.button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 1.3 }}
                className="font-serif text-xl leading-relaxed text-gold-light italic drop-shadow-[0_2px_10px_oklch(0.18_0.02_60/0.9)]"
              >
                Ouvrez la porte
                <br />
                d'un moment inoubliable
              </motion.p>
              <svg
                viewBox="0 0 24 24"
                className="animate-soft-pulse h-7 w-7 text-gold-light"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M12 4v13" strokeLinecap="round" />
                <path d="M7 12l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {stage === 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 1.2 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 font-display text-xs tracking-[0.4em] text-gold-light uppercase"
          >
            Appuyez encore
          </motion.p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

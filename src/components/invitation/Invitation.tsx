import { useState } from "react";
import { motion } from "motion/react";
import ballroom from "@/assets/ballroom.jpg";
import venue from "@/assets/venue.jpg";
import reception from "@/assets/reception.jpg";
import seal from "@/assets/seal.png";
import { DressCode } from "./DressCode";
import { Monogram } from "./Monogram";
import { Ornament, Reveal, SectionTitle } from "./Reveal";

const PROGRAM = [
  { time: "16:00", label: "Accueil", sub: "des invités" },
  { time: "17:00", label: "Cérémonie", sub: "laïque" },
  { time: "18:30", label: "Cocktail", sub: "& photos" },
  { time: "20:00", label: "Dîner", sub: "royal" },
  { time: "22:00", label: "Pièce montée", sub: "& discours" },
  { time: "23:00", label: "Soirée", sub: "dansante" },
];

export function Invitation() {
  const [sealOpen, setSealOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [sent, setSent] = useState(false);

  return (
    <main className="relative">
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
        <img
          src={ballroom}
          alt="Salle de réception dorée avec lustres en cristal"
          width={1024}
          height={1408}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,oklch(0.2_0.03_60/0.35),oklch(0.12_0.02_60/0.85))]" />
        <motion.div
          className="relative flex flex-col items-center gap-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 0.7, 0.3, 1] }}
        >
          <Monogram className="h-44 w-44 drop-shadow-[0_0_36px_oklch(0.85_0.09_88/0.5)]" />
          <h1 className="font-script text-6xl text-gold-light drop-shadow-[0_2px_18px_oklch(0.2_0.02_60/0.7)]">
            Elif &amp; Ahmed
          </h1>
          <Ornament />
          <p className="max-w-sm font-serif text-lg leading-relaxed text-gold-light/90">
            Nous avons l'immense joie de vous inviter à célébrer notre mariage
          </p>
          <p className="font-display text-xs tracking-[0.45em] text-gold-light/70 uppercase">
            La Marsa · Tunis
          </p>
        </motion.div>
      </section>

      {/* Message + wax seal */}
      <section className="relative flex flex-col items-center gap-8 bg-background px-6 py-24 text-center">
        <Reveal>
          <p className="max-w-md font-serif text-xl leading-relaxed text-foreground/85 italic">
            Nous avons hâte de partager avec vous ce moment unique qui marquera le début de notre
            nouvelle vie.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <span className="text-3xl text-gold">♡</span>
        </Reveal>
        <Reveal delay={0.25} className="flex flex-col items-center gap-5">
          <p className="font-serif text-lg text-gold-deep italic">
            {sealOpen ? "Nous vous attendons" : "Touchez le sceau pour découvrir la date"}
          </p>
          <motion.button
            type="button"
            onClick={() => setSealOpen(true)}
            whileTap={{ scale: 0.94 }}
            className="relative"
            aria-label="Découvrir la date du mariage"
          >
            <motion.img
              src={seal}
              alt="Sceau de cire doré"
              width={512}
              height={512}
              loading="lazy"
              className="h-36 w-36 drop-shadow-[0_16px_30px_oklch(0.55_0.09_70/0.4)]"
              animate={sealOpen ? { scale: 0.6, opacity: 0, y: -14 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.9 }}
            />
          </motion.button>
          <motion.div
            initial={false}
            animate={sealOpen ? { opacity: 1, y: 0, height: "auto" } : { opacity: 0, y: 14 }}
            transition={{ duration: 1, delay: sealOpen ? 0.4 : 0 }}
            className="overflow-hidden"
          >
            <p className="font-display text-3xl tracking-[0.2em] text-gold-deep">05 JUIN 2027</p>
            <p className="mt-2 font-serif text-lg text-muted-foreground">Samedi · 16h00</p>
          </motion.div>
        </Reveal>
      </section>

      {/* Le Lieu */}
      <section className="flex flex-col items-center gap-8 bg-secondary px-6 py-24 text-center">
        <Reveal>
          <SectionTitle>Le Lieu</SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src={venue}
            alt="Façade illuminée du Palais Royal Hôtel & Spa au crépuscule"
            width={1024}
            height={640}
            loading="lazy"
            className="shadow-elegant h-56 w-full max-w-md rounded-xl border border-gold/40 object-cover"
          />
        </Reveal>
        <Reveal delay={0.2} className="flex flex-col items-center gap-2">
          <h3 className="font-script text-4xl text-gold-deep">Le Palais Royal</h3>
          <p className="font-serif text-lg text-muted-foreground italic">Hôtel &amp; Spa</p>
          <p className="font-serif text-lg text-foreground/80">La Marsa, Tunis</p>
          <a
            href="https://maps.google.com/?q=La+Marsa+Tunis"
            target="_blank"
            rel="noreferrer"
            className="mt-4 rounded-full border border-gold px-6 py-2 font-display text-[0.7rem] tracking-[0.25em] text-gold-deep uppercase transition-colors hover:bg-gold/10"
          >
            Voir l'itinéraire
          </a>
        </Reveal>
        <Reveal delay={0.3}>
          <img
            src={reception}
            alt="Table de réception dressée avec roses blanches et bougies"
            width={1024}
            height={640}
            loading="lazy"
            className="shadow-elegant h-44 w-full max-w-md rounded-xl border border-gold/40 object-cover"
          />
        </Reveal>
      </section>

      {/* Le Programme */}
      <section className="flex flex-col items-center gap-10 bg-background px-6 py-24">
        <Reveal>
          <SectionTitle>Le Programme</SectionTitle>
        </Reveal>
        <ol className="relative w-full max-w-sm space-y-8 border-l border-gold/40 pl-8">
          {PROGRAM.map((item, i) => (
            <Reveal key={item.time} delay={i * 0.06}>
              <li className="relative">
                <span className="absolute top-1 -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-card font-display text-[0.6rem] text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display text-sm tracking-[0.2em] text-gold-deep">{item.time}</p>
                <p className="font-serif text-xl text-foreground">{item.label}</p>
                <p className="font-serif text-base text-muted-foreground italic">{item.sub}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Dress Code */}
      <DressCode />



      {/* RSVP */}
      <section className="flex flex-col items-center gap-8 bg-secondary px-6 py-24">
        <Reveal className="flex flex-col items-center gap-4">
          <Monogram className="h-24 w-24" />
          <h2 className="font-display text-3xl tracking-[0.3em] text-gold-deep">RSVP</h2>
          <p className="text-center font-serif text-lg text-muted-foreground">
            Merci de confirmer votre présence avant le 15 mai 2027
          </p>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-md">
          <form
            className="flex flex-col gap-4 rounded-2xl border border-gold/30 bg-card p-6 shadow-elegant"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input
              required
              placeholder="Nom complet"
              className="rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
            />
            <input
              required
              placeholder="Email / Téléphone"
              className="rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
            />
            <fieldset className="flex flex-col gap-2">
              <legend className="font-serif text-base text-muted-foreground">
                Serez-vous présent(e) ?
              </legend>
              <label className="flex items-center gap-2 font-serif text-lg">
                <input type="radio" name="presence" defaultChecked className="accent-[var(--gold)]" />
                Oui, avec plaisir
              </label>
              <label className="flex items-center gap-2 font-serif text-lg">
                <input type="radio" name="presence" className="accent-[var(--gold)]" />
                Non, avec regret
              </label>
            </fieldset>
            <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-2">
              <span className="font-serif text-base text-muted-foreground">Nombre de personnes</span>
              <span className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Retirer une personne"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="text-xl text-gold-deep"
                >
                  −
                </button>
                <span className="font-display text-lg">{guests}</span>
                <button
                  type="button"
                  aria-label="Ajouter une personne"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  className="text-xl text-gold-deep"
                >
                  +
                </button>
              </span>
            </div>
            <textarea
              rows={3}
              placeholder="Un message pour nous ?"
              className="rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="glow-gold rounded-full bg-[image:var(--gradient-gold)] px-6 py-3 font-display text-xs tracking-[0.25em] text-[oklch(0.25_0.03_60)] uppercase transition-transform hover:scale-[1.02]"
            >
              {sent ? "Merci infiniment ♡" : "Confirmer ma présence"}
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-col items-center gap-3 pt-6">
          <Ornament />
          <p className="font-script text-4xl text-gold-deep">Elif &amp; Ahmed</p>
          <p className="font-display text-[0.65rem] tracking-[0.35em] text-muted-foreground uppercase">
            05 · 06 · 2027
          </p>
        </Reveal>
      </section>
    </main>
  );
}

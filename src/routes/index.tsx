import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { CurtainGate } from "@/components/invitation/CurtainGate";
import { Invitation } from "@/components/invitation/Invitation";
import { MusicToggle } from "@/components/invitation/MusicToggle";
import { useAmbientMusic } from "@/components/invitation/useAmbientMusic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elif & Ahmed — Invitation de mariage royale" },
      {
        name: "description",
        content:
          "Invitation de mariage d'Elif & Ahmed, le 5 juin 2027 au Palais Royal, La Marsa. Ouvrez les rideaux et les portes dorées, puis confirmez votre présence.",
      },
      { property: "og:title", content: "Elif & Ahmed — Invitation de mariage royale" },
      {
        property: "og:description",
        content:
          "Une invitation immersive : rideaux de soie, portes dorées et programme du 5 juin 2027 au Palais Royal.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [gateDone, setGateDone] = useState(false);
  const { muted, toggle, start } = useAmbientMusic();

  const advance = useCallback(() => {
    if (muted) start();
    setStage((s) => {
      if (s >= 2) return s;
      const next = (s + 1) as 0 | 1 | 2;
      // Let the doors finish swinging open before handing over to the invitation.
      if (next === 2) window.setTimeout(() => setGateDone(true), 3600);
      return next;
    });
  }, [muted, start]);

  return (
    <div className="relative min-h-screen bg-background">
      <MusicToggle muted={muted} onToggle={toggle} />
      {stage === 2 && <Invitation />}
      {!gateDone && <CurtainGate stage={stage} onAdvance={advance} />}
    </div>
  );
}

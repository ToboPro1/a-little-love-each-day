import { useCallback, useEffect, useRef, useState } from "react";
import type { Cadeau, CadeauSpelInhoud } from "@/content/types";
import { Card } from "./Shell";
import { Confetti } from "./Confetti";
import { SpelTemplate } from "./SpelTemplate";
import { MemoryspelTemplate } from "./MemoryspelTemplate";
import { DoolhofTemplate } from "./DoolhofTemplate";
import { FotopuzzelTemplate } from "./FotopuzzelTemplate";
import { TijdlijnTemplate } from "./TijdlijnTemplate";

/** Een cadeau dat ze pas opent nadat ze het spelletje heeft gewonnen. */
export function CadeauSpelTemplate({ cadeau, spel }: { cadeau: Cadeau; spel: CadeauSpelInhoud }) {
  const [gewonnen, setGewonnen] = useState(false);
  const onWin = useCallback(() => setGewonnen(true), []);
  const kaart = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gewonnen) return;
    const t = setTimeout(() => {
      const el = kaart.current;
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 700);
    return () => clearTimeout(t);
  }, [gewonnen]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 rounded-2xl border border-primary/20 bg-paper p-4 text-left shadow-card">
        <div className={`relative grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-3xl shadow-soft ${gewonnen ? "" : "animate-wiggle"}`}>
          <span aria-hidden>🎁</span>
          <span aria-hidden className="absolute -bottom-1 -right-1 text-xl">{gewonnen ? "🔓" : "🔒"}</span>
        </div>
        <div>
          <p className="font-script text-2xl text-primary">{gewonnen ? "Verdiend!" : "Een cadeau wacht op je"}</p>
          <p className="text-sm text-muted-foreground">{gewonnen ? "Je hebt het spelletje gewonnen. Scroll naar beneden." : "Win het spelletje om het cadeau te openen."}</p>
        </div>
      </div>

      {spel.template === "spel" && <SpelTemplate inhoud={spel} onWin={onWin} />}
      {spel.template === "memoryspel" && <MemoryspelTemplate inhoud={spel} onWin={onWin} />}
      {spel.template === "doolhof" && <DoolhofTemplate inhoud={spel} onWin={onWin} />}
      {spel.template === "fotopuzzel" && <FotopuzzelTemplate inhoud={spel} onWin={onWin} />}
      {spel.template === "tijdlijn" && <TijdlijnTemplate inhoud={spel} onWin={onWin} />}

      {gewonnen && (
        <div ref={kaart}>
          <Confetti />
          <Card className="animate-pop-in text-center">
            <div aria-hidden className="mb-3 text-7xl">{cadeau.cadeau.emoji}</div>
            <p className="font-script text-2xl text-primary">Jouw cadeau</p>
            <h2 className="mb-3 text-2xl font-semibold">{cadeau.cadeau.naam}</h2>
            <p className="text-lg leading-relaxed text-foreground/85">{cadeau.cadeau.beschrijving}</p>
          </Card>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import type { KiesDeur } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

export function KiesDeurTemplate({ inhoud }: { inhoud: KiesDeur }) {
  const [geopend, setGeopend] = useState<number[]>([]);
  const cadeauGeopend = geopend.includes(inhoud.juisteDeur);

  function doeOpen(index: number) {
    setGeopend(huidige => (huidige.includes(index) ? huidige : [...huidige, index]));
  }

  return (
    <div className="space-y-5">
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>

      <div className="grid grid-cols-3 gap-3" role="group" aria-label="Deuren om te openen">
        {inhoud.deuren.map((deur, index) => {
          const open = geopend.includes(index);
          return (
            <button
              key={index}
              type="button"
              aria-label={`Deur ${index + 1}${open ? `: ${deur.titel}` : ", nog gesloten. Open deze deur."}`}
              aria-pressed={open}
              disabled={open}
              onClick={() => doeOpen(index)}
              className={`flex aspect-[3/5] flex-col items-center justify-center gap-2 rounded-2xl border p-2 text-center shadow-card transition duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:scale-95 ${open ? "border-primary/30 bg-card text-foreground" : "border-primary/10 bg-gradient-primary text-primary-foreground"}`}
            >
              <span aria-hidden className="text-3xl">{open ? deur.emoji : "🚪"}</span>
              <span className="text-[11px] font-bold leading-tight">{open ? deur.titel : `Deur ${index + 1}`}</span>
            </button>
          );
        })}
      </div>

      <p role="status" className="text-center text-sm font-semibold text-secondary-foreground">
        {geopend.length} van {inhoud.deuren.length} deuren geopend
      </p>

      {geopend.map(index => {
        const deur = inhoud.deuren[index];
        if (!deur) return null;
        const isCadeau = index === inhoud.juisteDeur;
        return (
          <Card key={index} className={`animate-pop-in text-center ${isCadeau ? "ring-2 ring-primary" : ""}`}>
            <div aria-hidden className="mb-3 text-5xl">{deur.emoji}</div>
            <p className="mb-1 font-script text-3xl text-primary">{deur.titel}</p>
            <p className="leading-relaxed text-muted-foreground">{deur.beschrijving}</p>
            {isCadeau && <p className="mt-3 font-bold text-primary">Dit was jouw cadeautje! ♥</p>}
          </Card>
        );
      })}

      {cadeauGeopend && <Confetti />}

      {geopend.length > 0 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setGeopend([])}
            className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4"
          >
            Doe alle deuren weer dicht
          </button>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import type { BoterKaasEnEieren } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { LEEG_BORD, tiboZet, winnaarVan, type Vak } from "./game-logic";

export function BoterKaasEnEierenTemplate({ inhoud }: { inhoud: BoterKaasEnEieren }) {
  const [bord, setBord] = useState<Vak[]>(LEEG_BORD);
  const winnaar = winnaarVan(bord);

  function speel(index: number) {
    if (bord[index] !== null || winnaar !== null) return;
    const nieuw = [...bord];
    nieuw[index] = "jou";
    if (winnaarVan(nieuw) === null) {
      const zet = tiboZet(nieuw);
      if (zet >= 0) nieuw[zet] = "tibo";
    }
    setBord(nieuw);
  }

  const bericht =
    winnaar === "jou" ? inhoud.jouWint :
    winnaar === "tibo" ? inhoud.tiboWint :
    winnaar === "gelijk" ? inhoud.gelijk :
    "Jij speelt ♥, ik speel ✦. Jij bent aan zet.";

  return (
    <div className="space-y-5">
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>

      <div className="mx-auto grid w-full max-w-xs grid-cols-3 gap-3" role="group" aria-label="Speelveld">
        {bord.map((vak, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Vak ${index + 1}: ${vak === "jou" ? "jouw hartje" : vak === "tibo" ? "van Tibo" : "leeg"}`}
            disabled={vak !== null || winnaar !== null}
            onClick={() => speel(index)}
            className={`flex aspect-square items-center justify-center rounded-2xl border text-3xl shadow-card transition duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:scale-95 ${vak === null ? "border-primary/10 bg-card hover:bg-secondary/50" : "border-primary/20 bg-secondary/60"}`}
          >
            <span aria-hidden>{vak === "jou" ? "♥" : vak === "tibo" ? "✦" : ""}</span>
          </button>
        ))}
      </div>

      <Card className={`text-center ${winnaar ? "animate-pop-in" : ""}`}>
        <p role="status" className="leading-relaxed">{bericht}</p>
      </Card>

      {winnaar === "jou" && <Confetti />}

      <div className="text-center">
        <button
          type="button"
          onClick={() => setBord(LEEG_BORD)}
          className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4"
        >
          {winnaar ? "Speel nog een potje" : "Begin opnieuw"}
        </button>
      </div>
    </div>
  );
}

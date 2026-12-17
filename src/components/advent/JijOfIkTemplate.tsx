import { useState } from "react";
import type { JijOfIk } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

export function JijOfIkTemplate({ inhoud }: { inhoud: JijOfIk }) {
  const [antwoorden, setAntwoorden] = useState<boolean[]>([]);
  const klaar = antwoorden.length >= inhoud.stellingen.length;
  const jou = antwoorden.filter(Boolean).length;
  const ik = antwoorden.length - jou;
  const stelling = inhoud.stellingen[antwoorden.length];

  function antwoord(isJou: boolean) {
    if (klaar) return;
    setAntwoorden(huidige => [...huidige, isJou]);
  }

  return (
    <div className="space-y-5">
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>

      {klaar ? (
        <>
          <Confetti />
          <Card className="animate-pop-in text-center">
            <div aria-hidden className="mb-3 text-5xl">🥰</div>
            <p role="status" className="mb-2 font-script text-3xl text-primary">
              {jou} × jij · {ik} × ik
            </p>
            <p className="leading-relaxed">{inhoud.afsluiting}</p>
          </Card>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setAntwoorden([])}
              className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4"
            >
              Speel nog eens
            </button>
          </div>
        </>
      ) : (
        <>
          <p role="status" className="text-center text-sm font-semibold text-secondary-foreground">
            Stelling {antwoorden.length + 1} van {inhoud.stellingen.length}
          </p>
          <Card className="animate-fade-rise text-center">
            <p className="mb-6 text-xl font-semibold leading-snug">{stelling}</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => antwoord(true)}
                className="rounded-2xl bg-gradient-primary px-4 py-4 font-bold text-primary-foreground shadow-soft active:scale-95"
              >
                Jij ♥
              </button>
              <button
                type="button"
                onClick={() => antwoord(false)}
                className="rounded-2xl border border-primary/20 bg-secondary px-4 py-4 font-bold text-secondary-foreground active:scale-95"
              >
                Ik ✦
              </button>
            </div>
          </Card>
          {antwoorden.length > 0 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setAntwoorden(huidige => huidige.slice(0, -1))}
                className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Een antwoord terugdraaien
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

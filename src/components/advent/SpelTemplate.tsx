import { useEffect, useState } from "react";
import type { Spel } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

export function SpelTemplate({ inhoud, onWin }: { inhoud: Spel; onWin?: () => void }) {
  const [index, setIndex] = useState(0);
  const [gekozen, setGekozen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const klaar = index >= inhoud.vragen.length;
  const vraag = inhoud.vragen[index];
  const alles = klaar && score === inhoud.vragen.length;
  useEffect(() => { if (alles) onWin?.(); }, [alles, onWin]);

  function kies(i: number) {
    if (gekozen !== null || !vraag) return;
    setGekozen(i);
    if (i === vraag.juisteAntwoord) setScore((s) => s + 1);
  }
  function volgende() {
    setGekozen(null);
    setIndex((n) => n + 1);
  }
  function opnieuw() {
    setIndex(0); setScore(0); setGekozen(null);
  }

  if (klaar) {
    return (
      <div className="space-y-6">
        {alles && <Confetti />}
        <Card className="animate-pop-in text-center">
          <p className="font-script text-2xl text-primary">{alles ? "Perfect!" : "Bijna!"}</p>
          <h2 className="mb-3 text-3xl font-semibold">{score} van de {inhoud.vragen.length} goed</h2>
          {alles ? (
            <p className="text-lg leading-relaxed">{inhoud.beloning}</p>
          ) : (
            <>
              <p className="mb-5 text-muted-foreground">Alles goed voor je beloning. Probeer het nog eens?</p>
              <button type="button" onClick={opnieuw} className="rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-soft active:scale-95">Opnieuw</button>
            </>
          )}
        </Card>
      </div>
    );
  }
  if (!vraag) return null;

  return (
    <div className="space-y-6">
      <Title>{inhoud.titel}</Title>
      {index === 0 && gekozen === null && <p className="-mt-2 text-center text-muted-foreground">{inhoud.intro}</p>}
      <div className="flex justify-center gap-2" aria-label={`Vraag ${index + 1} van ${inhoud.vragen.length}`}>
        {inhoud.vragen.map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all ${i < index ? "w-6 bg-primary" : i === index ? "w-10 bg-primary-glow" : "w-6 bg-secondary"}`} />
        ))}
      </div>
      <Card key={index} className="animate-fade-rise">
        <h2 className="mb-5 text-xl font-semibold">{vraag.vraag}</h2>
        <div className="space-y-3">
          {vraag.opties.map((optie, i) => {
            const isJuist = i === vraag.juisteAntwoord;
            const stijl = gekozen === null
              ? "bg-muted hover:bg-secondary"
              : isJuist ? "bg-success text-primary-foreground"
              : i === gekozen ? "bg-destructive text-destructive-foreground" : "bg-muted opacity-60";
            return (
              <button key={i} type="button" onClick={() => kies(i)} disabled={gekozen !== null} className={`w-full rounded-2xl px-5 py-4 text-left font-semibold transition active:scale-[0.98] ${stijl}`}>
                {optie}
              </button>
            );
          })}
        </div>
        {gekozen !== null && (
          <div className="mt-5 animate-fade-rise text-center">
            <p className="mb-1 font-script text-2xl text-primary">{gekozen === vraag.juisteAntwoord ? "Goed zo! ♥" : "Oei, net niet!"}</p>
            {vraag.uitleg && <p className="mb-4 text-muted-foreground">{vraag.uitleg}</p>}
            <button type="button" onClick={volgende} className="mt-2 rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-soft active:scale-95">
              {index + 1 < inhoud.vragen.length ? "Volgende vraag" : "Bekijk resultaat"}
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}

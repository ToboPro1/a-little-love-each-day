import { useEffect, useState } from "react";
import type { Tijdlijn } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { tijdlijnKlopt, verplaatsMoment } from "./game-logic";

export function TijdlijnTemplate({ inhoud, onWin }: { inhoud: Tijdlijn; onWin?: () => void }) {
  const begin = () => inhoud.momenten.map((_, index) => inhoud.momenten.length - 1 - index);
  const [volgorde, setVolgorde] = useState(begin);
  const [melding, setMelding] = useState("");
  const [klaar, setKlaar] = useState(false);
  useEffect(() => { if (klaar) onWin?.(); }, [klaar, onWin]);
  function verplaats(index: number, richting: -1 | 1) {
    setVolgorde(v => verplaatsMoment(v, index, richting));
    setMelding("");
  }
  return <div className="space-y-5">
    <Title>{inhoud.titel}</Title>
    <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>
    <p className="text-center font-script text-2xl text-primary">Van het begin naar vandaag</p>
    <ol className="space-y-3" aria-label="Onze tijdlijn">
      {volgorde.map((id, index) => {
        const moment = inhoud.momenten[id];
        if (!moment) return null;
        return <li key={id} className="rounded-2xl border border-primary/15 bg-card p-4 shadow-card">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 font-semibold"><span aria-hidden>{moment.emoji} </span>{moment.titel}</p>
            {!klaar && <div className="flex gap-1">
              <button type="button" aria-label={`${moment.titel} eerder plaatsen`} disabled={index === 0} onClick={() => verplaats(index, -1)} className="size-11 rounded-xl bg-secondary font-bold text-secondary-foreground disabled:opacity-30">↑</button>
              <button type="button" aria-label={`${moment.titel} later plaatsen`} disabled={index === volgorde.length - 1} onClick={() => verplaats(index, 1)} className="size-11 rounded-xl bg-secondary font-bold text-secondary-foreground disabled:opacity-30">↓</button>
            </div>}
          </div>
          {klaar && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{moment.toelichting}</p>}
        </li>;
      })}
    </ol>
    {klaar ? <><Confetti /><Card className="animate-pop-in text-center"><p role="status" className="leading-relaxed">{inhoud.beloning}</p></Card></> : <>
      <div className="text-center"><button type="button" disabled={volgorde.length === 0} onClick={() => {
        if (tijdlijnKlopt(volgorde, inhoud.momenten.length)) setKlaar(true);
        else setMelding("Nog niet helemaal. Verplaats de momenten en probeer gerust opnieuw.");
      }} className="rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-soft">Controleer de tijdlijn</button></div>
      <p role="status" className="text-center text-sm text-secondary-foreground">{melding}</p>
    </>}
    <div className="text-center"><button type="button" onClick={() => { setVolgorde(begin()); setMelding(""); setKlaar(false); }} className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4">{klaar ? "Schik nog eens" : "Begin opnieuw"}</button></div>
  </div>;
}
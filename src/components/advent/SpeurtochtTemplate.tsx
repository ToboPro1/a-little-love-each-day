import { useState, type FormEvent } from "react";
import { MapPin, KeyRound } from "lucide-react";
import type { Speurtocht } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { codeMatches } from "./game-logic";

export function SpeurtochtTemplate({ inhoud }: { inhoud: Speurtocht }) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const step = inhoud.stappen[index];
  function check(event: FormEvent) {
    event.preventDefault();
    if (!step) return;
    if (!codeMatches(answer, step.code)) { setError(true); return; }
    setIndex(index + 1); setAnswer(""); setHint(false); setError(false);
  }
  return <div className="space-y-6 text-center"><Title>{inhoud.titel}</Title><p className="text-muted-foreground">{inhoud.intro}</p>
    <div aria-label={`Stap ${Math.min(index + 1, inhoud.stappen.length)} van ${inhoud.stappen.length}`} className="flex justify-center gap-3">{inhoud.stappen.map((_, i) => <span key={i} className={`grid size-10 place-items-center rounded-full ${i <= index ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{i < index ? "♥" : i + 1}</span>)}</div>
    {step ? <Card key={index} className="animate-fade-rise">
      <MapPin aria-hidden className="mx-auto mb-3 size-10 text-primary" />
      <p className="font-script text-2xl text-primary">Aanwijzing {index + 1}</p><h2 className="my-4 text-xl leading-relaxed">{step.raadsel}</h2>
      <Button variant="ghost" onClick={() => setHint(!hint)}>{hint ? "Verberg de hint" : "Ik wil een hint"}</Button>{hint && <p className="mt-2 rounded-xl bg-secondary p-3 text-secondary-foreground">{step.hint}</p>}
      <form className="mt-6 space-y-3 text-left" onSubmit={check}>
        <label htmlFor="speurcode" className="flex items-center gap-2 text-sm font-bold"><KeyRound aria-hidden className="size-4 text-primary" />De code op het briefje</label>
        <input id="speurcode" value={answer} onChange={(e) => { setAnswer(e.target.value); setError(false); }} aria-invalid={error} aria-describedby={error ? "speur-error" : undefined} autoComplete="off" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-primary" />
        {error && <p id="speur-error" role="alert" className="text-sm text-destructive">Dat is nog niet de juiste code. Kijk nog eens op het briefje.</p>}
        <Button className="w-full rounded-full" type="submit" disabled={!answer.trim()}>Controleer de code</Button>
      </form>
    </Card> : <><Confetti /><Card className="animate-fade-rise"><p className="text-5xl">🎁</p><h2 className="my-3 text-2xl">Je hebt het gevonden!</h2><p>{inhoud.beloning}</p></Card><Button variant="outline" onClick={() => { setIndex(0); setAnswer(""); setHint(false); setError(false); }}>Opnieuw op zoek</Button></>}
  </div>;
}
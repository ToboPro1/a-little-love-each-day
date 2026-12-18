import { useEffect, useRef, useState } from "react";
import { Heart, ChevronDown } from "lucide-react";
import type { Liefdesrad } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { wheelRotation } from "./game-logic";

export function LiefdesradTemplate({ inhoud }: { inhoud: Liefdesrad }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const count = inhoud.prijzen.length;
  const prize = winner === null ? undefined : inhoud.prijzen[winner];
  if (count === 0) return <Card>De verrassingen worden nog uitgekozen.</Card>;
  const colors = ["var(--secondary)", "var(--accent)", "var(--primary-glow)"];
  const gradient = inhoud.prijzen.map((_, i) => `${colors[i % colors.length]} ${i * 360 / count}deg ${(i + 1) * 360 / count}deg`).join(", ");
  function spin() {
    if (spinning) return;
    const index = Math.max(0, inhoud.prijzen.findIndex(p => p.naam === inhoud.vastCadeau));
    setWinner(null);
    setSpinning(true);
    setRotation(wheelRotation(rotation, index, count));
    timer.current = setTimeout(() => { setWinner(index); setSpinning(false); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2700);
  }
  return <div className="space-y-6 text-center">
    <Title>{inhoud.titel}</Title>
    <p className="text-muted-foreground">{inhoud.intro}</p>
    <div className="relative mx-auto max-w-80 pt-5">
      <ChevronDown aria-hidden className="absolute -top-1 left-1/2 z-10 size-10 -translate-x-1/2 fill-primary text-primary" />
      <div aria-hidden className="relative aspect-square rounded-full border-8 border-paper shadow-soft transition-transform duration-[2600ms] ease-[cubic-bezier(.15,.7,.15,1)] motion-reduce:transition-none" style={{ transform: `rotate(${rotation}deg)`, background: `conic-gradient(from ${-180 / count}deg, ${gradient})` }}>
        {inhoud.prijzen.map((p, i) => {
          const angle = i * Math.PI * 2 / count;
          return <div key={i} className="absolute flex w-20 flex-col items-center text-secondary-foreground" style={{ left: `${50 + 32 * Math.sin(angle)}%`, top: `${50 - 32 * Math.cos(angle)}%`, transform: `translate(-50%, -50%) rotate(${-rotation}deg)`, transition: "transform 2600ms cubic-bezier(.15,.7,.15,1)" }}>
            <span className="text-3xl">{p.emoji}</span><span className="mt-1 max-w-20 text-[10px] font-bold leading-tight">{p.naam}</span>
          </div>;
        })}
        <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper shadow-card"><Heart className="size-7 fill-primary text-primary" /></span>
      </div>
    </div>
    <Button size="lg" className="rounded-full" disabled={spinning} onClick={spin}>{spinning ? "Het rad draait…" : prize ? "Draai nog eens" : "Draai het liefdesrad"}</Button>
    <div role="status" aria-live="polite">{prize ? <><Confetti /><Card className="animate-fade-rise"><p className="font-script text-2xl text-primary">Het rad kiest voor jou…</p><h2 className="my-2 text-2xl">{prize.emoji} {prize.naam}</h2><p>{prize.beschrijving}</p></Card></> : <p className="text-sm text-muted-foreground">{spinning ? "Een klein momentje spanning…" : "Alle vakjes zijn kleine verwenmomentjes."}</p>}</div>
  </div>;
}
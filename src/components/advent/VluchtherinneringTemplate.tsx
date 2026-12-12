import { useEffect, useRef, useState } from "react";
import { Plane, Heart, Sun } from "lucide-react";
import type { Vluchtherinnering } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { FotoVak } from "./FotoVak";

export function VluchtherinneringTemplate({ inhoud }: { inhoud: Vluchtherinnering }) {
  const [phase, setPhase] = useState<"ready" | "flying" | "landed">("ready");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function depart() {
    setPhase("flying");
    timer.current = setTimeout(() => setPhase("landed"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2600);
  }
  return <div className="space-y-6 text-center"><Title>{inhoud.titel}</Title>
    <p className="font-script text-2xl text-primary">Mijn favoriete herinnering van {inhoud.maand.toLocaleLowerCase("nl")}</p>
    <section className="overflow-hidden rounded-3xl bg-paper shadow-card">
      <div className="flex items-center justify-between bg-secondary px-5 py-3 text-secondary-foreground"><span className="text-xs font-bold uppercase tracking-widest">Boarding pass · {inhoud.maand}</span><Heart aria-hidden className="size-4" /></div>
      <div className="px-5 pt-5"><div className="flex items-center justify-between gap-3"><p className="min-w-0 flex-1 text-left text-lg font-semibold">{inhoud.vertrek}</p><Plane aria-hidden className="size-5 shrink-0 text-primary" /><p className="min-w-0 flex-1 text-right text-lg font-semibold">{inhoud.bestemming}</p></div>
        <svg aria-hidden viewBox="0 0 320 220" className="w-full text-primary">
          <circle cx="264" cy="145" r="55" className="fill-accent/30" /><path d="M45 55 Q240 -5 265 165" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 8" opacity=".4" />
          <circle cx="45" cy="55" r="5" className="fill-primary" /><circle cx="265" cy="165" r="7" className="fill-primary" />
          <g style={{ transform: phase === "landed" ? "translate(253px, 149px) rotate(65deg)" : "translate(33px, 39px)", animation: phase === "flying" ? "flight-arrive 2.5s ease-in-out forwards" : "none" }}><Plane size={28} className="fill-paper stroke-primary" /></g>
          <text x="45" y="90" textAnchor="middle" fontSize="12" fill="currentColor">Vertrek</text><text x="258" y="199" textAnchor="middle" fontSize="12" fill="currentColor">♥ Aankomst</text>
        </svg>
      </div>
      <div className="border-t border-dashed border-primary-glow px-5 py-4"><p role="status" className="mb-3 text-sm text-muted-foreground">{phase === "ready" ? "Twee plaatsen. Eén mooie herinnering." : phase === "flying" ? `Onderweg naar ${inhoud.bestemming}…` : `Gel and in ${inhoud.bestemming} ♥`.replace("Gel and", "Geland")}</p>
        {phase === "ready" ? <Button className="rounded-full" onClick={depart}><Plane aria-hidden />Vlieg naar onze herinnering</Button> : phase === "flying" ? <Button variant="ghost" onClick={() => { if (timer.current) clearTimeout(timer.current); setPhase("landed"); }}>Land meteen</Button> : <Button variant="ghost" onClick={() => setPhase("ready")}>Vlieg nog eens</Button>}
      </div>
    </section>
    {phase === "landed" && <div className="animate-fade-rise space-y-5"><FotoVak {...(inhoud.foto ? { foto: inhoud.foto } : {})} beschrijving={`Samen op ${inhoud.bestemming}`} /><Card><Sun aria-hidden className="mx-auto mb-3 size-7 text-primary" /><h2 className="mb-4 text-2xl">{inhoud.bestemming}, met jou</h2><div className="space-y-3 text-left leading-relaxed">{inhoud.verhaal.map((p, i) => <p key={i}>{p}</p>)}</div></Card></div>}
  </div>;
}
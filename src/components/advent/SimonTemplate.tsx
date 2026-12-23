import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Volume2, VolumeX } from "lucide-react";
import type { Simon } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { HerinneringTemplate } from "./HerinneringTemplate";

type Fase = "start" | "toon" | "jij" | "wacht" | "fout" | "gewonnen" | "verloren";

// Klassieke indeling: groen linksboven, rood rechtsboven, geel linksonder, blauw rechtsonder.
const KNOPPEN = [
  { naam: "Groen", kleur: "#22c55e", licht: "#86efac", toon: 329.63, hoek: "rounded-tl-[100%]" },
  { naam: "Rood", kleur: "#ef4444", licht: "#fca5a5", toon: 261.63, hoek: "rounded-tr-[100%]" },
  { naam: "Geel", kleur: "#facc15", licht: "#fef08a", toon: 220, hoek: "rounded-bl-[100%]" },
  { naam: "Blauw", kleur: "#3b82f6", licht: "#93c5fd", toon: 164.81, hoek: "rounded-br-[100%]" },
] as const;

type AudioCtor = typeof AudioContext;

export function SimonTemplate({ inhoud, willekeur = Math.random }: { inhoud: Simon; willekeur?: () => number }) {
  const rondes = inhoud.rondes ?? 8;
  const startLevens = inhoud.levens ?? 3;
  const [fase, setFase] = useState<Fase>("start");
  const [reeks, setReeks] = useState<number[]>([]);
  const [stap, setStap] = useState(0);
  const [actief, setActief] = useState<number | null>(null);
  const [levens, setLevens] = useState(startLevens);
  const [geluid, setGeluid] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const audio = useRef<AudioContext | null>(null);
  const geluidAan = useRef(true);
  geluidAan.current = geluid;

  const wacht = useCallback((ms: number, fn: () => void) => { timers.current.push(setTimeout(fn, ms)); }, []);
  const wis = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  useEffect(() => wis, [wis]);

  const piep = useCallback((frequentie: number, ms: number, type: OscillatorType = "sine") => {
    const ac = audio.current;
    if (!ac || !geluidAan.current) return;
    try {
      const o = ac.createOscillator(); const g = ac.createGain();
      o.type = type; o.frequency.value = frequentie;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.3, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + ms / 1000);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + ms / 1000 + 0.05);
    } catch { /* geluid is een extraatje */ }
  }, []);
  const trilling = (patroon: number | number[]) => { if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(patroon); };
  const nieuweKleur = () => Math.min(3, Math.floor(willekeur() * 4));

  const toonReeks = useCallback((r: number[]) => {
    setFase("toon"); setStap(0);
    const duur = Math.max(220, 620 - 35 * r.length);
    let t = 600;
    r.forEach((k) => {
      wacht(t, () => { setActief(k); piep(KNOPPEN[k]!.toon, duur); });
      wacht(t + duur, () => setActief(null));
      t += duur + 180;
    });
    wacht(t + 100, () => setFase("jij"));
  }, [piep, wacht]);

  function begin() {
    wis();
    if (!audio.current && typeof window !== "undefined") {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
      if (Ctx) { try { audio.current = new Ctx(); } catch { audio.current = null; } }
    }
    void audio.current?.resume?.();
    setLevens(startLevens);
    const eerste = [nieuweKleur()];
    setReeks(eerste);
    toonReeks(eerste);
  }

  function druk(i: number) {
    if (fase !== "jij") return;
    setActief(i); piep(KNOPPEN[i]!.toon, 260); trilling(8);
    wacht(260, () => setActief(null));
    if (i === reeks[stap]) {
      const volgende = stap + 1;
      if (volgende < reeks.length) { setStap(volgende); return; }
      setFase("wacht");
      if (reeks.length >= rondes) { wacht(700, () => { setFase("gewonnen"); trilling([40, 50, 40]); }); return; }
      const nieuw = [...reeks, nieuweKleur()];
      wacht(1000, () => { setReeks(nieuw); toonReeks(nieuw); });
      return;
    }
    // fout
    const rest = levens - 1;
    setLevens(rest); setFase("fout"); piep(110, 450, "sawtooth"); trilling([60, 40, 60]);
    if (rest <= 0) wacht(1000, () => setFase("verloren"));
    else wacht(1300, () => toonReeks(reeks));
  }

  if (fase === "gewonnen") {
    return (
      <div className="space-y-8">
        <Confetti />
        <div className="animate-pop-in space-y-2 text-center">
          <p className="font-script text-3xl text-primary">Gewonnen!</p>
          <p className="text-muted-foreground">Je hebt alle {rondes} rondes onthouden.</p>
        </div>
        <HerinneringTemplate inhoud={inhoud.herinnering} />
        <div className="text-center"><Button variant="ghost" onClick={begin}>Speel nog eens</Button></div>
      </div>
    );
  }

  const hub = fase === "start" ? "Simon" : fase === "toon" ? "Kijk goed" : fase === "jij" ? "Jouw beurt" : fase === "fout" ? "Oei!" : fase === "wacht" ? "Goed zo!" : "Helaas";
  const status = fase === "start" ? "Druk op start wanneer je klaar bent." : fase === "toon" ? "Onthoud de volgorde…" : fase === "jij" ? `Herhaal de volgorde (${stap}/${reeks.length})` : fase === "fout" ? "Dat was fout. We proberen het nog eens." : fase === "wacht" ? "Goed zo! Volgende ronde…" : "Alle levens zijn op.";

  return (
    <div className="space-y-6 text-center">
      <Title>{inhoud.titel}</Title>
      <p className="text-muted-foreground">{inhoud.intro}</p>

      <div className="mx-auto flex max-w-xs items-center justify-between">
        <span className="text-sm font-bold uppercase tracking-widest text-secondary-foreground">Ronde {Math.max(reeks.length, fase === "start" ? 0 : 1)} / {rondes}</span>
        <span aria-label={`${levens} levens over`} className="flex gap-1">
          {Array.from({ length: startLevens }, (_, i) => <Heart key={i} aria-hidden className={`size-5 transition ${i < levens ? "fill-primary text-primary" : "text-muted-foreground/40"}`} />)}
        </span>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-xs rounded-full bg-neutral-800 p-2 shadow-soft">
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-full">
          {KNOPPEN.map((k, i) => {
            const aan = actief === i;
            return (
              <button
                key={k.naam}
                type="button"
                aria-label={k.naam}
                disabled={fase !== "jij"}
                onPointerDown={(e) => { e.preventDefault(); druk(i); }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); druk(i); } }}
                onClick={(e) => { if (e.detail === 0) druk(i); }}
                className={`${k.hoek} touch-none select-none outline-none transition focus-visible:ring-4 focus-visible:ring-white`}
                style={{ backgroundColor: aan ? k.licht : k.kleur, opacity: aan ? 1 : fase === "jij" ? 0.85 : 0.6, filter: aan ? `drop-shadow(0 0 18px ${k.licht})` : "none", transform: aan ? "scale(1.03)" : "scale(1)" }}
              />
            );
          })}
        </div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-neutral-800 bg-paper text-center shadow-card">
          <span className="px-1 font-script text-xl leading-tight text-primary">{hub}</span>
        </div>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 text-sm text-muted-foreground">{status}</p>

      <div className="flex items-center justify-center gap-3">
        {(fase === "start" || fase === "verloren") && (
          <Button size="lg" className="rounded-full" onClick={begin}>{fase === "verloren" ? "Opnieuw proberen" : "Start Simon"}</Button>
        )}
        <Button variant="ghost" size="icon" aria-label={geluid ? "Geluid uitzetten" : "Geluid aanzetten"} onClick={() => setGeluid((g) => !g)}>
          {geluid ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
        </Button>
      </div>
    </div>
  );
}

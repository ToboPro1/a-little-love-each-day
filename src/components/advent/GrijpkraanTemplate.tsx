import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Grijpkraan } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Title } from "./Shell";
import { Confetti } from "./Confetti";
import { HerinneringTemplate } from "./HerinneringTemplate";

type Soort = "beer" | "konijn" | "eend" | "kikker" | "kat";
type Pluche = { x: number; hoogte: number; soort: Soort; kleur: string; prijs?: boolean };
type Fase = "kiezen" | "zakt" | "pakt" | "stijgt" | "rijdt" | "klaar";

/** De knuffels in de kraan (x = % van links). De prijs ligt bovenop. */
const PLUCHES: Pluche[] = [
  { x: 31, hoogte: 6, soort: "beer", kleur: "#c98b5b" },
  { x: 41, hoogte: 9, soort: "konijn", kleur: "#f6b6cc" },
  { x: 51, hoogte: 6, soort: "eend", kleur: "#ffd84d" },
  { x: 62, hoogte: 10, soort: "kikker", kleur: "#7fd18b", prijs: true },
  { x: 72, hoogte: 6, soort: "kat", kleur: "#b9a6ff" },
  { x: 82, hoogte: 9, soort: "beer", kleur: "#8ec5ff" },
  { x: 91, hoogte: 6, soort: "konijn", kleur: "#ffb48a" },
];
export const START_X = 50;
export const STAP = 6; // sprong in % bij een klik zonder muis (toetsenbord, hulpmiddelen)
const MIN_X = 6, MAX_X = 94, CHUTE_X = 11, RUST_Y = 13, DIEP_Y = 70;

function Knuffel({ soort, kleur }: { soort: Soort; kleur: string }) {
  const donker = "#4a2f3a";
  return (
    <svg viewBox="0 0 64 72" aria-hidden className="block w-full">
      <ellipse cx="32" cy="52" rx="19" ry="17" fill={kleur} />
      {soort === "beer" && <><circle cx="15" cy="17" r="7" fill={kleur} /><circle cx="49" cy="17" r="7" fill={kleur} /></>}
      {soort === "konijn" && <><ellipse cx="22" cy="9" rx="5" ry="12" fill={kleur} /><ellipse cx="42" cy="9" rx="5" ry="12" fill={kleur} /></>}
      {soort === "kat" && <><path d="M12 26 L14 6 L28 17 Z" fill={kleur} /><path d="M52 26 L50 6 L36 17 Z" fill={kleur} /></>}
      {soort === "kikker" && <><circle cx="20" cy="15" r="8" fill={kleur} /><circle cx="44" cy="15" r="8" fill={kleur} /></>}
      <circle cx="32" cy="30" r="19" fill={kleur} />
      {soort === "kikker" ? <><circle cx="20" cy="15" r="4" fill="#fff" /><circle cx="44" cy="15" r="4" fill="#fff" /><circle cx="20" cy="15" r="2" fill={donker} /><circle cx="44" cy="15" r="2" fill={donker} /></> : <><circle cx="25" cy="28" r="2.4" fill={donker} /><circle cx="39" cy="28" r="2.4" fill={donker} /></>}
      {soort === "eend" ? <ellipse cx="32" cy="36" rx="8" ry="4.5" fill="#ff9a3c" /> : <ellipse cx="32" cy="35" rx="3.2" ry="2.4" fill={donker} />}
      <path d="M27 41 Q32 45 37 41" stroke={donker} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Een algemeen pinguïnknuffeltje, als je nog geen eigen afbeelding hebt gezet. */
function PinguinKnuffel() {
  return (
    <svg viewBox="0 0 64 72" aria-hidden className="block w-full">
      <ellipse cx="32" cy="46" rx="20" ry="24" fill="#2f5fb3" />
      <ellipse cx="32" cy="50" rx="12" ry="16" fill="#fff" />
      <circle cx="32" cy="24" r="17" fill="#2f5fb3" />
      <circle cx="25" cy="22" r="2.6" fill="#fff" /><circle cx="39" cy="22" r="2.6" fill="#fff" />
      <circle cx="25" cy="22" r="1.3" fill="#222" /><circle cx="39" cy="22" r="1.3" fill="#222" />
      <path d="M27 29 L37 29 L32 36 Z" fill="#ffb02e" />
      <ellipse cx="24" cy="68" rx="7" ry="3" fill="#ffb02e" /><ellipse cx="40" cy="68" rx="7" ry="3" fill="#ffb02e" />
    </svg>
  );
}

function PrijsKnuffel({ foto, naam }: { foto?: string | undefined; naam: string }) {
  const [fout, setFout] = useState(false);
  if (!foto || fout) return <PinguinKnuffel />;
  return <img src={foto} alt={naam} onError={() => setFout(true)} draggable={false} className="block aspect-[64/72] w-full object-contain" />;
}

const STIJL = `
@keyframes kraan-uitgifte { 0% { transform: translate(-50%, -250px) scale(.9); opacity: 0; } 55% { transform: translate(-50%, 0) scale(1.08); opacity: 1; } 75% { transform: translate(-50%, -10px); } 100% { transform: translate(-50%, 0) scale(1); opacity: 1; } }
@keyframes kraan-val { 0% { transform: translate(-50%, -70px) scale(.9); opacity: 0; } 55% { transform: translate(-50%, 0) scale(1.08); opacity: 1; } 75% { transform: translate(-50%, -8px); } 100% { transform: translate(-50%, 0) scale(1); opacity: 1; } }
@keyframes kraan-knipper { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .25; } }
@keyframes kraan-schud { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@media (prefers-reduced-motion: reduce) { .kraan-anim { animation: none !important; } }
`;

export function GrijpkraanTemplate({ inhoud }: { inhoud: Grijpkraan }) {
  const prijsNaam = inhoud.prijsNaam ?? "de knuffel";
  const [fase, setFase] = useState<Fase>("kiezen");
  const [x, setX] = useState(START_X);
  const [y, setY] = useState(RUST_Y);
  const [open, setOpen] = useState(true);
  const [gepakt, setGepakt] = useState<number | null>(null);
  const [weg, setWeg] = useState<number | null>(null); // knuffel die al in de uitgifte ligt
  const [teruggevallen, setTeruggevallen] = useState<number | null>(null);
  const [pogingen, setPogingen] = useState(0);
  const [boodschap, setBoodschap] = useState("Beweeg de kraan met de pijltjes en druk op Grijp!");
  const [gewonnen, setGewonnen] = useState(false);
  const xRef = useRef(START_X);
  const richting = useRef(0);
  const raf = useRef<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const wacht = useCallback((ms: number, fn: () => void) => { timers.current.push(setTimeout(fn, ms)); }, []);
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    if (raf.current !== null) cancelAnimationFrame(raf.current);
  }, []);

  const zetX = useCallback((nieuw: number) => {
    xRef.current = Math.min(MAX_X, Math.max(MIN_X, nieuw));
    setX(xRef.current);
  }, []);

  const kiezen = fase === "kiezen";
  const lus = useCallback(() => {
    if (richting.current === 0) { raf.current = null; return; }
    zetX(xRef.current + richting.current * 0.45);
    raf.current = requestAnimationFrame(lus);
  }, [zetX]);
  const begin = useCallback((r: -1 | 1) => { richting.current = r; if (raf.current === null) raf.current = requestAnimationFrame(lus); }, [lus]);
  const stop = useCallback(() => { richting.current = 0; }, []);

  function grijp() {
    if (!kiezen) return;
    stop();
    const poging = pogingen + 1;
    setPogingen(poging);
    setFase("zakt");
    setBoodschap("De kraan zakt…");
    setY(DIEP_Y);
    const tol = Math.min(20, 9 + 3 * (poging - 1));
    const hier = xRef.current;
    let dichtst: number | null = null; let afstand = Infinity;
    PLUCHES.forEach((p, i) => {
      if (i === weg) return;
      const d = Math.abs(p.x - hier);
      if (d <= tol + (p.prijs ? 2 : 0) && d < afstand) { afstand = d; dichtst = i; }
    });
    // hulpje: na een paar missers kiest de kraan de prijs zodra je er redelijk dichtbij staat
    const prijsIndex = PLUCHES.findIndex((p) => p.prijs);
    if (poging >= 3 && prijsIndex !== weg && Math.abs(PLUCHES[prijsIndex]!.x - hier) <= 10) dichtst = prijsIndex;
    wacht(1000, () => { setFase("pakt"); setOpen(false); setGepakt(dichtst); });
    wacht(1500, () => { setFase("stijgt"); setY(dichtst !== null && !PLUCHES[dichtst]!.prijs ? 34 : RUST_Y); });
    if (dichtst !== null && PLUCHES[dichtst]!.prijs) {
      const prijs = dichtst;
      wacht(2500, () => { setFase("rijdt"); setBoodschap("Hij zit vast! Op weg naar de uitgifte…"); setX(CHUTE_X); xRef.current = CHUTE_X; });
      wacht(3900, () => { setOpen(true); setGepakt(null); setWeg(prijs); });
      wacht(4700, () => { setGewonnen(true); setFase("klaar"); });
    } else {
      const slip = dichtst;
      wacht(2500, () => {
        setOpen(true);
        if (slip !== null) { setGepakt(null); setTeruggevallen(slip); setBoodschap("Bijna! Hij ontglipte je."); }
        else setBoodschap("Mis! Probeer het nog eens.");
        setY(RUST_Y);
      });
      wacht(3400, () => { setTeruggevallen(null); setFase("kiezen"); });
    }
  }

  // toetsenbord: pijltjes om te bewegen, spatie om te grijpen
  useEffect(() => {
    const aan = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); if (kiezen) begin(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); if (kiezen) begin(1); }
      else if (e.key === " " && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); grijp(); }
    };
    const uit = (e: KeyboardEvent) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") stop(); };
    window.addEventListener("keydown", aan); window.addEventListener("keyup", uit);
    return () => { window.removeEventListener("keydown", aan); window.removeEventListener("keyup", uit); };
  });

  function nieuwSpel() {
    timers.current.forEach(clearTimeout); timers.current = [];
    setGewonnen(false); setFase("kiezen"); setWeg(null); setGepakt(null); setOpen(true); setY(RUST_Y); setPogingen(0);
    zetX(START_X); setBoodschap("Beweeg de kraan met de pijltjes en druk op Grijp!");
  }

  if (gewonnen) {
    return (
      <div className="space-y-8">
        <style>{STIJL}</style>
        <Confetti />
        <div className="animate-pop-in space-y-3 text-center">
          <div className="mx-auto w-28"><PrijsKnuffel foto={inhoud.prijsFoto} naam={prijsNaam} /></div>
          <p className="font-script text-3xl text-primary">Gevangen!</p>
          <p className="text-muted-foreground">Je hebt {prijsNaam} gevangen{pogingen > 1 ? ` in ${pogingen} pogingen` : " in één keer"}.</p>
        </div>
        <HerinneringTemplate inhoud={inhoud.herinnering} />
        <div className="text-center"><Button variant="ghost" onClick={nieuwSpel}>Speel nog eens</Button></div>
      </div>
    );
  }

  const beweegt = !kiezen;
  const overgang = beweegt ? "left 1.3s ease-in-out, top .95s ease-in-out, height .95s ease-in-out" : "none";
  const holdProps = (r: -1 | 1, label: string) => ({
    "aria-label": label,
    disabled: !kiezen,
    onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); begin(r); },
    onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop,
    onClick: (e: React.MouseEvent) => { if (e.detail === 0) zetX(xRef.current + r * STAP); },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });

  return (
    <div className="space-y-5 text-center">
      <style>{STIJL}</style>
      <Title>{inhoud.titel}</Title>
      <p className="text-muted-foreground">{inhoud.intro}</p>

      {/* de kast */}
      <div className="mx-auto w-full max-w-xs rounded-[2rem] bg-gradient-primary p-3 shadow-soft">
        <div className="mb-2 flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-2">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} aria-hidden className="kraan-anim size-2 rounded-full bg-yellow-300" style={{ animation: `kraan-knipper 1.2s steps(1) ${i % 2 ? "0s" : "-0.6s"} infinite` }} />)}
          <span className="px-2 text-sm font-black uppercase tracking-[0.3em] text-yellow-200">Grijpkraan</span>
          {[0, 1, 2, 3, 4].map((i) => <span key={i} aria-hidden className="kraan-anim size-2 rounded-full bg-yellow-300" style={{ animation: `kraan-knipper 1.2s steps(1) ${i % 2 ? "-0.6s" : "0s"} infinite` }} />)}
        </div>

        <div className="relative aspect-[3/4] touch-none select-none overflow-hidden rounded-2xl border-4 border-neutral-900 bg-gradient-to-b from-sky-100 via-sky-50 to-pink-100">
          {/* rail */}
          <div aria-hidden className="absolute inset-x-0 top-[3%] h-2 bg-neutral-400 shadow" />

          {/* uitgifte */}
          <div aria-hidden className="absolute bottom-0 left-0 flex h-[26%] w-[24%] items-end justify-center rounded-tr-2xl bg-neutral-800 pb-1">
            <span className="text-[9px] font-bold uppercase tracking-widest text-yellow-200">Uitgifte</span>
          </div>

          {/* knuffels in de kast */}
          {PLUCHES.map((p, i) => i !== gepakt && i !== weg && (
            <div
              key={i}
              aria-hidden
              className={`absolute w-[18%] ${teruggevallen === i ? "kraan-anim" : ""}`}
              style={{ left: `${p.x}%`, bottom: `${p.hoogte - 3}%`, transform: "translateX(-50%)", zIndex: p.prijs ? 3 : 1, animation: teruggevallen === i ? "kraan-val .7s ease-out both" : undefined }}
            >
              {p.prijs ? <PrijsKnuffel foto={inhoud.prijsFoto} naam={prijsNaam} /> : <Knuffel soort={p.soort} kleur={p.kleur} />}
            </div>
          ))}

          {/* de knuffel die in de uitgifte ligt */}
          {weg !== null && <div aria-hidden className="kraan-anim absolute bottom-[2%] left-[12%] z-10 w-[16%]" style={{ animation: "kraan-uitgifte .9s ease-out both" }}><PrijsKnuffel foto={inhoud.prijsFoto} naam={prijsNaam} /></div>}

          {/* touw met wagentje */}
          <div aria-hidden className="absolute z-10 w-[3px] -translate-x-1/2 bg-neutral-700" style={{ left: `${x}%`, top: "3%", height: `${y - 3}%`, transition: overgang }} />
          <div aria-hidden className="absolute top-[1.5%] z-20 h-3 w-9 -translate-x-1/2 rounded bg-neutral-700" style={{ left: `${x}%`, transition: overgang === "none" ? "none" : "left 1.3s ease-in-out" }} />

          {/* de kraan zelf */}
          <div aria-hidden className="absolute z-20 -translate-x-1/2" style={{ left: `${x}%`, top: `${y}%`, transition: overgang }}>
            <div className="mx-auto h-4 w-8 rounded-md bg-neutral-700" />
            <svg viewBox="0 0 48 40" className="-mt-0.5 block w-12">
              <g style={{ transformOrigin: "24px 2px", transform: open ? "rotate(28deg)" : "rotate(8deg)", transition: "transform .4s" }}>
                <path d="M24 2 L9 18 L12 34" fill="none" stroke="#525252" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <g style={{ transformOrigin: "24px 2px", transform: open ? "rotate(-28deg)" : "rotate(-8deg)", transition: "transform .4s" }}>
                <path d="M24 2 L39 18 L36 34" fill="none" stroke="#525252" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
            {gepakt !== null && (
              <div className="absolute left-1/2 top-[22px] w-[3.4rem] -translate-x-1/2">
                {PLUCHES[gepakt]!.prijs ? <PrijsKnuffel foto={inhoud.prijsFoto} naam={prijsNaam} /> : <Knuffel soort={PLUCHES[gepakt]!.soort} kleur={PLUCHES[gepakt]!.kleur} />}
              </div>
            )}
          </div>

          {/* glasreflectie */}
          <div aria-hidden className="pointer-events-none absolute -left-4 top-0 h-full w-10 rotate-12 bg-white/25" />
        </div>

        {/* bediening */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-neutral-900 p-3">
          <button type="button" {...holdProps(-1, "Naar links")} className="grid size-14 touch-none select-none place-items-center rounded-full bg-neutral-700 text-white shadow transition active:scale-90 disabled:opacity-40"><ArrowLeft aria-hidden className="size-6" /></button>
          <button type="button" aria-label="Grijp!" disabled={!kiezen} onClick={grijp} className="grid size-20 select-none place-items-center rounded-full bg-red-500 text-sm font-black uppercase tracking-wide text-white shadow-[0_6px_0_#991b1b] transition active:translate-y-1 active:shadow-[0_2px_0_#991b1b] disabled:opacity-50">Grijp!</button>
          <button type="button" {...holdProps(1, "Naar rechts")} className="grid size-14 touch-none select-none place-items-center rounded-full bg-neutral-700 text-white shadow transition active:scale-90 disabled:opacity-40"><ArrowRight aria-hidden className="size-6" /></button>
        </div>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 text-sm text-muted-foreground">{boodschap}</p>
      <p className="text-xs font-bold uppercase tracking-widest text-secondary-foreground">Poging {Math.max(1, kiezen ? pogingen + 1 : pogingen)}</p>
    </div>
  );
}

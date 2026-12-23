import { useEffect, useRef, useState } from "react";
import type { Liefdesrad } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { wheelRotation } from "./game-logic";

const DUUR = 5200; // ms dat het rad draait
const KLEUREN = ["var(--primary-glow)", "var(--secondary)", "var(--accent)", "var(--paper)"];
const SPANNING = ["Een klein momentje spanning…", "Het wordt spannend…", "Bijna daar…"];
const SPRIETEN: [number, number][] = [[-108, -78], [110, -58], [-102, 70], [106, 84], [-70, -112], [78, -108]];
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const polair = (r: number, graden: number): [number, number] => {
  const a = (graden * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)];
};
/** Verdeel een lange naam over twee regels (op een spatie), zodat hij op het vakje past. */
const naamRegels = (naam: string): string[] => {
  const w = naam.split(" ");
  if (naam.length <= 10 || w.length < 2) return [naam];
  let beste: [string, string] = [naam, ""]; let verschil = Infinity;
  for (let k = 1; k < w.length; k++) {
    const a = w.slice(0, k).join(" "), b = w.slice(k).join(" ");
    const d = Math.abs(a.length - b.length);
    if (d < verschil) { verschil = d; beste = [a, b]; }
  }
  return beste;
};
const minderBeweging = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const STIJL = `
@keyframes rad-knipper { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .2; } }
@keyframes rad-twinkel { 0%, 100% { opacity: .15; transform: scale(.5) rotate(0deg); } 50% { opacity: 1; transform: scale(1) rotate(45deg); } }
@keyframes rad-adem { 0%, 100% { opacity: .45; } 50% { opacity: .9; } }
@keyframes rad-straal { to { transform: rotate(360deg); } }
@keyframes rad-golf { 0% { transform: scale(.9); opacity: .85; } 100% { transform: scale(1.45); opacity: 0; } }
@keyframes rad-pop { 0% { transform: scale(.2) rotate(-20deg); opacity: 0; } 60% { transform: scale(1.5) rotate(8deg); opacity: 1; } 100% { transform: scale(1.25) rotate(0deg); opacity: 1; } }
@keyframes rad-flits { 0%, 100% { opacity: .05; } 50% { opacity: .5; } }
@keyframes rad-hartje { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
@keyframes rad-gloei { 0%, 100% { box-shadow: 0 6px 18px -6px var(--primary); } 50% { box-shadow: 0 0 0 7px color-mix(in oklab, var(--primary) 22%, transparent), 0 8px 26px -4px var(--primary); } }
.rad-mid { transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) { .rad-anim { animation: none !important; } }
`;

export function LiefdesradTemplate({ inhoud }: { inhoud: Liefdesrad }) {
  const [fase, setFase] = useState<"rust" | "draait" | "klaar">("rust");
  const [winnaar, setWinnaar] = useState<number | null>(null);
  const [stap, setStap] = useState(0);
  const wielRef = useRef<SVGGElement>(null);
  const wijzerRef = useRef<SVGGElement>(null);
  const hoek = useRef(0);
  const raf = useRef<number | null>(null);
  useEffect(() => () => { if (raf.current !== null) cancelAnimationFrame(raf.current); }, []);

  const aantal = inhoud.prijzen.length;
  const prijs = winnaar === null ? undefined : inhoud.prijzen[winnaar];
  if (aantal === 0) return <Card>De verrassingen worden nog uitgekozen.</Card>;
  const seg = 360 / aantal;
  const draait = fase === "draait";

  const zetWiel = (r: number) => wielRef.current?.setAttribute("transform", `rotate(${r})`);
  const zetWijzer = (a: number) => wijzerRef.current?.setAttribute("transform", `rotate(${a} 0 -102)`);
  const onderWijzer = (r: number) => Math.round((((-r % 360) + 360) % 360) / seg) % aantal;

  function draai() {
    if (draait) return;
    const index = Math.max(0, inhoud.prijzen.findIndex((p) => p.naam === inhoud.vastCadeau));
    const start = hoek.current;
    const doel = wheelRotation(start, index, aantal);
    setWinnaar(null);
    setStap(0);
    setFase("draait");
    if (minderBeweging()) { hoek.current = doel; zetWiel(doel); setWinnaar(index); setFase("klaar"); return; }
    const t0 = performance.now();
    let wijzer = 0;
    let vorig = onderWijzer(start);
    let huidigeStap = 0;
    const loop = (nu: number) => {
      const t = Math.min(1, (nu - t0) / DUUR);
      const r = start + (doel - start) * easeOut(t);
      hoek.current = r;
      zetWiel(r);
      const idx = onderWijzer(r);
      if (idx !== vorig) { vorig = idx; wijzer = -28; if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(6); }
      wijzer *= 0.8;
      zetWijzer(Math.abs(wijzer) < 0.2 ? 0 : wijzer);
      const nieuweStap = t < 0.4 ? 0 : t < 0.8 ? 1 : 2;
      if (nieuweStap !== huidigeStap) { huidigeStap = nieuweStap; setStap(nieuweStap); }
      if (t < 1) { raf.current = requestAnimationFrame(loop); return; }
      raf.current = null;
      zetWijzer(0);
      setWinnaar(index);
      setFase("klaar");
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate([40, 50, 40]);
    };
    raf.current = requestAnimationFrame(loop);
  }

  const kleurVan = (i: number) => {
    const k = i % KLEUREN.length;
    return KLEUREN[aantal > 1 && i === aantal - 1 && k === 0 ? 1 : k];
  };
  const wedgePad = (i: number) => {
    const [x0, y0] = polair(88, (i - 0.5) * seg);
    const [x1, y1] = polair(88, (i + 0.5) * seg);
    return `M0 0 L${x0} ${y0} A88 88 0 ${seg > 180 ? 1 : 0} 1 ${x1} ${y1} Z`;
  };
  const lampen = Array.from({ length: 24 }, (_, i) => ({ i, pos: polair(95, i * 15) }));
  const emojiGrootte = aantal > 8 ? 14 : aantal > 5 ? 17 : 20;

  return (
    <div className="space-y-6 text-center">
      <style>{STIJL}</style>
      <Title>{inhoud.titel}</Title>
      <p className="text-muted-foreground">{inhoud.intro}</p>

      <div className="relative mx-auto w-full max-w-[22rem]">
        <svg aria-hidden viewBox="-125 -128 250 262" className="block w-full overflow-visible" style={{ ["--p" as string]: draait ? "0.22s" : "1.1s" }}>
          <defs>
            <linearGradient id="rad-goud" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#e3ae3f" /><stop offset="1" stopColor="#fff2c2" />
            </linearGradient>
            <radialGradient id="rad-halo" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.55" stopColor="#ffe3a3" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe3a3" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* twinkelende sterretjes */}
          {SPRIETEN.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path className="rad-anim rad-mid" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#f3c24a" style={{ animation: `rad-twinkel ${2.2 + (i % 3) * 0.6}s ease-in-out ${-i * 0.5}s infinite` }} />
            </g>
          ))}

          <ellipse cx="0" cy="116" rx="72" ry="7" fill="#000" opacity="0.12" />
          <circle className="rad-anim" r="112" fill="url(#rad-halo)" style={{ animation: `rad-adem ${draait ? 0.6 : 3}s ease-in-out infinite` }} />

          {/* stralen en golf bij de winst */}
          {fase === "klaar" && (
            <>
              <g className="rad-anim" style={{ animation: "rad-straal 14s linear infinite" }} opacity="0.55">
                {Array.from({ length: 12 }, (_, i) => {
                  const [ax, ay] = polair(124, i * 30 - 6);
                  const [bx, by] = polair(124, i * 30 + 6);
                  return <path key={i} d={`M0 0 L${ax} ${ay} L${bx} ${by} Z`} fill="#ffe08a" />;
                })}
              </g>
              <circle className="rad-anim rad-mid" r="98" fill="none" stroke="#f3c24a" strokeWidth="3" style={{ animation: "rad-golf 1.4s ease-out 2" }} />
            </>
          )}

          {/* draaiend deel */}
          <g ref={wielRef}>
            <circle r="90" fill="var(--paper)" />
            {aantal === 1 ? (
              <circle r="88" fill={kleurVan(0)} />
            ) : (
              inhoud.prijzen.map((_, i) => (
                <path key={i} d={wedgePad(i)} fill={kleurVan(i)} stroke="var(--paper)" strokeWidth="1.4" style={{ opacity: fase === "klaar" && winnaar !== i ? 0.35 : 1, transition: "opacity .6s" }} />
              ))
            )}
            {inhoud.prijzen.map((p, i) => {
              const wint = fase === "klaar" && winnaar === i;
              const regels = naamRegels(p.naam);
              const langste = Math.max(...regels.map((r) => r.length));
              const dikte = (2 * Math.PI * 24) / aantal; // breedte van het vakje vlak bij het midden
              const letter = Math.max(4.6, Math.min(8.5, 38 / (langste * 0.6), dikte / (regels.length * 1.2)));
              return (
                <g key={`e${i}`} transform={`rotate(${i * seg})`} style={{ opacity: fase === "klaar" && !wint ? 0.45 : 1, transition: "opacity .6s" }}>
                  <text className={wint ? "rad-anim rad-mid" : undefined} transform="translate(0 -79)" textAnchor="middle" dominantBaseline="central" fontSize={emojiGrootte} style={wint ? { animation: "rad-pop .9s cubic-bezier(.2,.9,.3,1.2) both" } : undefined}>{p.emoji}</text>
                  <text transform="translate(0 -41) rotate(-90)" textAnchor="middle" fontSize={letter} fontWeight="700" fill="var(--secondary-foreground)">
                    {regels.map((r, k) => <tspan key={k} x="0" dy={k === 0 ? `${regels.length === 1 ? 0.35 : -0.25}em` : "1.15em"}>{r}</tspan>)}
                  </text>
                </g>
              );
            })}
            {fase === "klaar" && winnaar !== null && aantal > 1 && <path className="rad-anim" d={wedgePad(winnaar)} fill="#fff" style={{ animation: "rad-flits 1.1s ease-in-out infinite" }} />}
          </g>

          {/* vaste rand met lampjes */}
          <circle r="95" fill="none" stroke="url(#rad-goud)" strokeWidth="12" />
          <circle r="101" fill="none" stroke="#b8862b" strokeWidth="0.8" opacity="0.6" />
          <circle r="89" fill="none" stroke="#b8862b" strokeWidth="0.8" opacity="0.6" />
          {[0, 1].map((groep) => (
            <g key={groep} className="rad-anim" style={{ animation: `rad-knipper var(--p) steps(1, end) ${groep === 0 ? "0s" : "calc(var(--p) / -2)"} infinite` }}>
              {lampen.filter((l) => l.i % 2 === groep).map(({ i, pos }) => (
                <g key={i} transform={`translate(${pos[0]} ${pos[1]})`}>
                  <circle r="3.6" fill="#fff3b0" opacity="0.45" /><circle r="2" fill="#fffbe6" />
                </g>
              ))}
            </g>
          ))}

          {/* middenstuk */}
          <circle r="17" fill="url(#rad-goud)" stroke="#b8862b" strokeWidth="0.8" />
          <circle r="13" fill="var(--paper)" />
          <path className="rad-anim rad-mid" d="M0 6 C-10 -2 -9 -10 -4 -10 C-1.5 -10 0 -8 0 -7 C0 -8 1.5 -10 4 -10 C9 -10 10 -2 0 6 Z" fill="var(--primary)" style={{ animation: `rad-hartje ${draait ? 0.5 : 1.3}s ease-in-out infinite` }} />

          {/* wijzer */}
          <g ref={wijzerRef}>
            <path d="M0 -80 L-10 -101 A11 11 0 0 1 10 -101 Z" fill="var(--primary)" stroke="#fff" strokeWidth="1.6" />
            <circle cx="0" cy="-102" r="4" fill="url(#rad-goud)" stroke="#b8862b" strokeWidth="0.6" />
          </g>
        </svg>
      </div>

      <Button
        size="lg"
        className="rad-anim rounded-full"
        style={!draait && fase !== "klaar" ? { animation: "rad-gloei 1.8s ease-in-out infinite" } : undefined}
        disabled={draait}
        onClick={draai}
      >
        {draait ? "Het rad draait…" : prijs ? "Draai nog eens" : "Draai aan het rad van cadeautjes"}
      </Button>

      <div role="status" aria-live="polite">
        {prijs ? (
          <>
            <Confetti />
            <Card className="animate-pop-in">
              <div aria-hidden className="rad-anim mb-1 text-6xl" style={{ animation: "rad-pop .9s cubic-bezier(.2,.9,.3,1.2) both" }}>{prijs.emoji}</div>
              <p className="font-script text-2xl text-primary">Het rad kiest voor jou…</p>
              <h2 className="my-2 text-2xl">{prijs.naam}</h2>
              <p>{prijs.beschrijving}</p>
            </Card>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{draait ? SPANNING[stap] : "Alle vakjes hebben evenveel kans om gewonnen te worden."}</p>
        )}
      </div>
    </div>
  );
}

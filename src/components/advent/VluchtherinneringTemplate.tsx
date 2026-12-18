import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Plane, Heart, Sun } from "lucide-react";
import type { Vluchtherinnering } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { FotoVak } from "./FotoVak";
import { Confetti } from "./Confetti";

/** Vliegroute: opstijgen links, over zee, zacht landen op het strand rechts. */
const ROUTE = "M40 326 L56 326 C80 326 92 204 128 192 C164 181 202 192 240 228 C268 253 288 326 306 326 L318 326";
const DUUR = 6500; // milliseconden
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Wolk({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity="0.92">
      <ellipse cx="0" cy="0" rx="26" ry="10" />
      <ellipse cx="-12" cy="-8" rx="14" ry="11" />
      <ellipse cx="8" cy="-12" rx="16" ry="13" />
      <ellipse cx="22" cy="-3" rx="11" ry="8" />
    </g>
  );
}

function Vliegtuigje() {
  return (
    <g>
      <path d="M-24 -5 L-31 -20 L-20 -20 L-11 -6 Z" fill="#d6456a" />
      <path d="M-27 0 Q-27 -7 -14 -7 L18 -7 Q32 -7 37 0 Q32 7 18 7 L-14 7 Q-27 7 -27 0 Z" fill="#ffffff" stroke="#d6456a" strokeWidth="1.5" />
      <path d="M-4 3 L-13 11 L-1 11 L12 4 Z" fill="#e8708f" stroke="#d6456a" strokeWidth="1" />
      <circle cx="-8" cy="-1" r="1.8" fill="#8fd3ee" />
      <circle cx="-1" cy="-1" r="1.8" fill="#8fd3ee" />
      <circle cx="6" cy="-1" r="1.8" fill="#8fd3ee" />
      <path d="M25 -4 Q31 -4 33 -1 L26 -1 Z" fill="#8fd3ee" />
    </g>
  );
}

function Scene({ reduce, vertrek, bestemming, pathRef, trailRef, planeRef }: {
  reduce: boolean; vertrek: string; bestemming: string;
  pathRef: React.RefObject<SVGPathElement | null>; trailRef: React.RefObject<SVGPathElement | null>; planeRef: React.RefObject<SVGGElement | null>;
}) {
  return (
    <svg aria-hidden viewBox="0 0 360 400" className="block w-full">
      <defs>
        <linearGradient id="vl-lucht" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6ec1e4" /><stop offset="0.6" stopColor="#c4e8f3" /><stop offset="1" stopColor="#ffe6c9" />
        </linearGradient>
        <linearGradient id="vl-zee" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#47bfd0" /><stop offset="1" stopColor="#1c86ad" />
        </linearGradient>
        <linearGradient id="vl-zand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dfae" /><stop offset="1" stopColor="#e9c58a" />
        </linearGradient>
      </defs>
      <rect width="360" height="400" fill="url(#vl-lucht)" />

      {/* zon met zachte gloed */}
      <circle cx="292" cy="92" r="44" fill="#ffffff" opacity="0.4">
        {!reduce && <animate attributeName="r" values="40;50;40" dur="4s" repeatCount="indefinite" />}
      </circle>
      <circle cx="292" cy="92" r="26" fill="#ffd35c" />

      {/* wolken: ver (traag) en dichtbij (sneller), naadloos herhaald */}
      <g opacity="0.7">
        <g>
          {!reduce && <animateTransform attributeName="transform" type="translate" from="0 0" to="-360 0" dur="80s" repeatCount="indefinite" />}
          <Wolk x={40} y={70} s={0.8} /><Wolk x={210} y={150} s={0.7} /><Wolk x={400} y={70} s={0.8} /><Wolk x={570} y={150} s={0.7} />
        </g>
      </g>
      <g>
        <g>
          {!reduce && <animateTransform attributeName="transform" type="translate" from="0 0" to="-360 0" dur="40s" repeatCount="indefinite" />}
          <Wolk x={110} y={210} s={1.1} /><Wolk x={300} y={40} s={0.9} /><Wolk x={470} y={210} s={1.1} /><Wolk x={660} y={40} s={0.9} />
        </g>
      </g>

      {/* de rots van Gran Canaria en duinen */}
      <path d="M238 340 L262 292 L272 300 L284 276 L296 284 L312 300 L340 340 Z" fill="#c7a07d" />
      <path d="M238 340 L262 292 L272 300 L262 340 Z" fill="#b98f6c" />

      {/* zee */}
      <rect y="338" width="360" height="62" fill="url(#vl-zee)" />
      <g fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <g>
          {!reduce && <animateTransform attributeName="transform" type="translate" values="0 0;-14 0;0 0" dur="5s" repeatCount="indefinite" />}
          <path d="M175 360 q6 -5 12 0 t12 0" /><path d="M192 382 q6 -5 12 0 t12 0" /><path d="M215 366 q6 -5 12 0 t12 0" />
        </g>
      </g>

      {/* thuis links */}
      <path d="M0 334 H150 Q170 334 172 352 V372 H0 Z" fill="#a9d99b" />
      <rect y="334" width="86" height="4" fill="#7d838d" /><path d="M6 336 H24 M34 336 H52 M62 336 H80" stroke="#fff" strokeWidth="1.5" />
      <rect x="104" y="308" width="32" height="26" rx="2" fill="#fff" />
      <path d="M100 309 L120 291 L140 309 Z" fill="#d6456a" />
      <path d="M120 326 c-5 -4 -7 -7 -4 -10 c2 -2 4 -1 4 1 c0 -2 2 -3 4 -1 c3 3 1 6 -4 10 z" fill="#d6456a" />

      {/* eiland rechts */}
      <path d="M200 372 V356 Q204 338 232 338 H360 V372 Z" fill="url(#vl-zand)" />
      <path d="M200 350 C226 332 252 346 280 336 C310 328 340 340 360 334 V345 H200 Z" fill="#f1d296" opacity="0.9" />
      <rect x="296" y="334" width="64" height="4" fill="#7d838d" /><path d="M302 336 H318 M326 336 H342" stroke="#fff" strokeWidth="1.5" />
      <path d="M262 340 C259 318 266 298 276 280" fill="none" stroke="#8a5a3c" strokeWidth="4.5" strokeLinecap="round" />
      <g transform="translate(276 280)" fill="#3f9d5a">
        <ellipse cx="-13" cy="-3" rx="15" ry="4.5" transform="rotate(-25 -13 -3)" />
        <ellipse cx="13" cy="-3" rx="15" ry="4.5" transform="rotate(25 13 -3)" />
        <ellipse cx="-9" cy="3" rx="13" ry="4" transform="rotate(35 -9 3)" />
        <ellipse cx="9" cy="3" rx="13" ry="4" transform="rotate(-35 9 3)" />
        <ellipse cx="0" cy="-8" rx="4.5" ry="13" />
      </g>

      {/* labels */}
      <text x="86" y="362" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{vertrek}</text>
      <text x="282" y="362" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7a4a1f">{bestemming}</text>

      {/* de route (zwak), de condensstreep en het vliegtuig */}
      <path ref={pathRef} d={ROUTE} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" opacity="0.7" />
      <path ref={trailRef} d={ROUTE} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <g ref={planeRef} transform="translate(40 326)"><Vliegtuigje /></g>
    </svg>
  );
}

export function VluchtherinneringTemplate({ inhoud }: { inhoud: Vluchtherinnering }) {
  const [phase, setPhase] = useState<"ready" | "flying" | "landed">("ready");
  const [reduce, setReduce] = useState(false);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const raf = useRef<number | null>(null);

  const place = useCallback((t: number) => {
    const p = pathRef.current; const trail = trailRef.current; const plane = planeRef.current;
    if (!p || !trail || !plane || typeof p.getTotalLength !== "function") return;
    const len = p.getTotalLength();
    const l = t * len;
    const pt = p.getPointAtLength(l);
    const voor = p.getPointAtLength(Math.min(len, l + 1));
    const achter = p.getPointAtLength(Math.max(0, l - 1));
    const hoek = (Math.atan2(voor.y - achter.y, voor.x - achter.x) * 180) / Math.PI;
    plane.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${hoek})`);
    trail.style.strokeDasharray = String(len);
    trail.style.strokeDashoffset = String(len * (1 - t));
  }, []);

  const stop = () => { if (raf.current !== null) { cancelAnimationFrame(raf.current); raf.current = null; } };

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); return stop; }, []);
  useLayoutEffect(() => {
    if (phase === "ready") place(0);
    if (phase === "landed") place(1);
  }, [phase, place]);

  function depart() {
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("landed"); return; }
    setPhase("flying");
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DUUR);
      place(ease(t));
      if (t < 1) raf.current = requestAnimationFrame(step);
      else { raf.current = null; setPhase("landed"); }
    };
    raf.current = requestAnimationFrame(step);
  }

  return <div className="space-y-6 text-center"><Title>{inhoud.titel}</Title>
    <p className="font-script text-2xl text-primary">Mijn favoriete herinnering van {inhoud.maand.toLocaleLowerCase("nl")}</p>
    <section className="overflow-hidden rounded-3xl bg-paper shadow-card">
      <div className="flex items-center justify-between bg-secondary px-5 py-3 text-secondary-foreground"><span className="text-xs font-bold uppercase tracking-widest">Boarding pass · {inhoud.maand}</span><Heart aria-hidden className="size-4" /></div>
      <Scene reduce={reduce} vertrek={inhoud.vertrek} bestemming={inhoud.bestemming} pathRef={pathRef} trailRef={trailRef} planeRef={planeRef} />
      <div className="border-t border-dashed border-primary-glow px-5 py-4"><p role="status" className="mb-3 text-sm text-muted-foreground">{phase === "ready" ? "Twee plaatsen. Eén mooie herinnering." : phase === "flying" ? `Onderweg naar ${inhoud.bestemming}…` : `Geland in ${inhoud.bestemming} ♥`}</p>
        {phase === "ready" ? <Button className="rounded-full" onClick={depart}><Plane aria-hidden />Vlieg naar onze herinnering</Button> : phase === "flying" ? <Button variant="ghost" onClick={() => { stop(); setPhase("landed"); }}>Land meteen</Button> : <Button variant="ghost" onClick={() => setPhase("ready")}>Vlieg nog eens</Button>}
      </div>
    </section>
    {phase === "landed" && <Confetti />}
    {phase === "landed" && <div className="animate-fade-rise space-y-5"><FotoVak {...(inhoud.foto ? { foto: inhoud.foto } : {})} beschrijving={`Samen op ${inhoud.bestemming}`} /><Card><Sun aria-hidden className="mx-auto mb-3 size-7 text-primary" /><h2 className="mb-4 text-2xl">{inhoud.bestemming}, met jou</h2><div className="space-y-3 text-left leading-relaxed">{inhoud.verhaal.map((p, i) => <p key={i}>{p}</p>)}</div></Card></div>}
  </div>;
}

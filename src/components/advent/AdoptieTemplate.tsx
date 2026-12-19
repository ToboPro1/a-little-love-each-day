import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, FileText, Heart, Loader2, Lock, PawPrint, Stamp } from "lucide-react";
import type { Adoptie } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

type Fase = "verzegeld" | "controle" | "aanwijzingen" | "aftellen" | "onthulling" | "belofte" | "akte";

const HOUDTIJD = 1600; // ms ingedrukt houden om te ondertekenen

const minderBeweging = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Laat items één voor één verschijnen: geeft terug hoeveel er al zichtbaar zijn. */
function useDrip(totaal: number, ms: number, actief: boolean) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!actief) { setK(0); return; }
    if (minderBeweging()) { setK(totaal); return; }
    let c = 1; setK(1);
    const id = setInterval(() => { c++; setK(c); if (c >= totaal) clearInterval(id); }, ms);
    return () => clearInterval(id);
  }, [actief, totaal, ms]);
  return k;
}

const STIJL = `
@keyframes adoptie-slam { 0% { transform: scale(2.6) rotate(-20deg); opacity: 0; } 55% { transform: scale(.92) rotate(-12deg); opacity: 1; } 100% { transform: scale(1) rotate(-12deg); opacity: 1; } }
@keyframes adoptie-flash { 0% { opacity: .95; } 100% { opacity: 0; } }
@keyframes adoptie-count { 0% { transform: scale(1.7); opacity: 0; } 35% { transform: scale(1); opacity: 1; } 100% { transform: scale(.9); opacity: .25; } }
@media (prefers-reduced-motion: reduce) { .adoptie-anim { animation: none !important; transition: none !important; } }
`;

function Stempel({ tekst, className = "" }: { tekst: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`adoptie-anim inline-block rounded-lg border-4 border-primary px-4 py-1 text-center text-lg font-black uppercase tracking-[0.25em] text-primary ${className}`}
      style={{ animation: "adoptie-slam .55s cubic-bezier(.2,.9,.3,1.2) both", transform: "rotate(-12deg)" }}
    >
      {tekst}
    </div>
  );
}

export function AdoptieTemplate({ inhoud }: { inhoud: Adoptie }) {
  const [fase, setFase] = useState<Fase>("verzegeld");
  const [teller, setTeller] = useState(3);
  const [onthuld, setOnthuld] = useState(false);
  const [vraagZichtbaar, setVraagZichtbaar] = useState(false);
  const [bedenk, setBedenk] = useState<number | null>(null);
  const [bedenkGehad, setBedenkGehad] = useState(false);
  const [houdt, setHoudt] = useState(false);
  const houdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bedenkTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const controleRegels = [
    "Dossier wordt geopend…",
    `Identiteit controleren: ${inhoud.adoptant}`,
    `Getuige aanwezig: ${inhoud.getuige}`,
    "Geheimhouding gewaarborgd",
    "Inhoud van het dossier wordt gelezen…",
  ];
  const controleN = controleRegels.length;
  const controleZichtbaar = useDrip(controleN + 1, 1200, fase === "controle");
  const controleKlaar = controleZichtbaar > controleN;
  const aanwijzingN = inhoud.aanwijzingen.length + 1; // +1 voor de openingszin
  const aanwijzingZichtbaar = useDrip(aanwijzingN + 1, 2200, fase === "aanwijzingen");
  const aanwijzingenKlaar = aanwijzingZichtbaar > aanwijzingN;

  // Aftellen 3 – 2 – 1 en dan onthullen
  useEffect(() => {
    if (fase !== "aftellen") return;
    if (minderBeweging()) { setFase("onthulling"); return; }
    let c = 3; setTeller(3);
    const id = setInterval(() => { c--; if (c <= 0) { clearInterval(id); setFase("onthulling"); } else setTeller(c); }, 1000);
    return () => clearInterval(id);
  }, [fase]);

  // Scherp trekken van de foto, dan pas de vraag
  useEffect(() => {
    if (fase !== "onthulling") { setOnthuld(false); setVraagZichtbaar(false); return; }
    const reduce = minderBeweging();
    const a = setTimeout(() => setOnthuld(true), reduce ? 0 : 120);
    const b = setTimeout(() => setVraagZichtbaar(true), reduce ? 0 : 2800);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [fase]);

  useEffect(() => () => { if (houdTimer.current) clearTimeout(houdTimer.current); if (bedenkTimer.current) clearInterval(bedenkTimer.current); }, []);

  function bedenktijd() {
    let c = 3; setBedenk(3);
    bedenkTimer.current = setInterval(() => {
      c--;
      if (c <= 0) { if (bedenkTimer.current) clearInterval(bedenkTimer.current); setBedenk(null); setBedenkGehad(true); }
      else setBedenk(c);
    }, 1000);
  }

  function beginHouden() {
    if (houdTimer.current) return;
    setHoudt(true);
    houdTimer.current = setTimeout(() => { houdTimer.current = null; setHoudt(false); setFase("akte"); }, HOUDTIJD);
  }
  function stopHouden() {
    if (houdTimer.current) { clearTimeout(houdTimer.current); houdTimer.current = null; }
    setHoudt(false);
  }

  const kop = (
    <div className="mb-1 flex items-center justify-between border-b border-dashed border-primary/30 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
      <span>Dossier {inhoud.dossiernummer}</span>
      <span className="flex items-center gap-1 text-primary"><Lock aria-hidden className="size-3" />Vertrouwelijk</span>
    </div>
  );

  const foto = (
    <img
      src={inhoud.foto}
      alt={fase === "onthulling" || fase === "akte" ? inhoud.fotoBeschrijving : ""}
      width={1024}
      height={1024}
      fetchPriority="high"
      className="aspect-square w-full object-cover"
    />
  );

  // ─────────────── 1 · verzegeld dossier ───────────────
  if (fase === "verzegeld") {
    return (
      <div className="space-y-6">
        <style>{STIJL}</style>
        <Title>{inhoud.titel}</Title>
        <Card className="relative animate-fade-rise overflow-hidden border-2 border-primary/30 bg-paper px-6 pb-8 pt-6 text-center">
          {kop}
          <FileText aria-hidden className="mx-auto mb-3 mt-6 size-10 text-primary" />
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-secondary-foreground">Officiële mededeling</p>
          <p className="leading-relaxed text-foreground/80">{inhoud.intro}</p>
          <div className="my-7 flex justify-center"><Stempel tekst="Vertrouwelijk" /></div>
          <button
            type="button"
            onClick={() => setFase("controle")}
            className="mx-auto flex animate-pulse items-center gap-2 rounded-full bg-gradient-primary px-6 py-4 font-bold text-primary-foreground shadow-soft transition active:scale-95"
          >
            <Lock aria-hidden className="size-5" />Open het dossier
          </button>
          <p className="mt-5 font-script text-xl text-muted-foreground">Uitsluitend bestemd voor {inhoud.adoptant}</p>
        </Card>
      </div>
    );
  }

  // ─────────────── 2 · controle ───────────────
  if (fase === "controle") {
    return (
      <div className="space-y-6">
        <style>{STIJL}</style>
        <Title>Dossier wordt gecontroleerd</Title>
        <Card className="animate-fade-rise space-y-4 border-2 border-primary/30 bg-paper px-6 py-6">
          {kop}
          <ul className="space-y-3" aria-live="polite">
            {controleRegels.slice(0, Math.min(controleZichtbaar, controleN)).map((regel, i) => {
              const klaar = i < controleZichtbaar - 1 || controleKlaar;
              return (
                <li key={regel} className="flex animate-fade-rise items-center gap-3 text-left">
                  {klaar ? <Check aria-hidden className="size-5 shrink-0 text-success" /> : <Loader2 aria-hidden className="size-5 shrink-0 animate-spin text-primary" />}
                  <span className={klaar ? "text-foreground" : "text-muted-foreground"}>{regel}</span>
                </li>
              );
            })}
          </ul>
          {controleKlaar && (
            <button type="button" onClick={() => setFase("aanwijzingen")} className="mt-2 flex w-full animate-fade-rise items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-4 font-bold text-primary-foreground shadow-soft transition active:scale-95">
              Lees het dossier
            </button>
          )}
        </Card>
      </div>
    );
  }

  // ─────────────── 3 · aanwijzingen ───────────────
  if (fase === "aanwijzingen") {
    const regels = ["Het dossier bevat een levend wezen.", ...inhoud.aanwijzingen];
    return (
      <div className="space-y-6">
        <style>{STIJL}</style>
        <Title>Inhoud van het dossier</Title>
        <Card className="animate-fade-rise space-y-5 border-2 border-primary/30 bg-paper px-6 py-6 text-center">
          {kop}
          {regels.slice(0, Math.min(aanwijzingZichtbaar, aanwijzingN)).map((regel, i) => (
            <p key={regel} className={`animate-fade-rise leading-relaxed ${i === 0 ? "font-semibold" : "text-foreground/85"}`}>
              {i > 0 && <span className="mb-1 block text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground">Aanwijzing {i}</span>}
              {regel}
            </p>
          ))}
          {aanwijzingenKlaar ? (
            <button type="button" onClick={() => setFase("aftellen")} className="flex w-full animate-fade-rise items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-4 font-bold text-primary-foreground shadow-soft transition active:scale-95">
              <PawPrint aria-hidden className="size-5" />Onthul de inhoud
            </button>
          ) : (
            <p className="text-sm text-muted-foreground" aria-hidden>…</p>
          )}
        </Card>
      </div>
    );
  }

  // ─────────────── 4 · aftellen + 5 · onthulling ───────────────
  if (fase === "aftellen" || fase === "onthulling") {
    const klaar = fase === "onthulling";
    return (
      <div className="space-y-6 text-center">
        <style>{STIJL}</style>
        <p className="font-script text-3xl text-primary">{klaar ? "Het is…" : "De inhoud wordt onthuld in"}</p>
        <div className="relative mx-auto aspect-square w-72 max-w-full overflow-hidden rounded-3xl border-4 border-paper bg-neutral-900 shadow-soft">
          <div
            className="adoptie-anim h-full w-full"
            style={{ filter: onthuld ? "none" : "blur(26px) brightness(.25)", transition: "filter 1.8s ease-out", transform: onthuld ? "scale(1)" : "scale(1.15)" }}
          >
            {foto}
          </div>
          {!klaar && (
            <div className="absolute inset-0 grid place-items-center" role="status" aria-label={`Nog ${teller}`}>
              <span key={teller} className="adoptie-anim text-8xl font-black text-white drop-shadow-lg" style={{ animation: "adoptie-count 1s ease-out both" }}>{teller}</span>
            </div>
          )}
          {klaar && <div aria-hidden className="adoptie-anim pointer-events-none absolute inset-0 bg-white" style={{ animation: "adoptie-flash 1.2s ease-out both" }} />}
        </div>
        {klaar && (
          <div className="animate-fade-rise">
            <h2 className="text-3xl font-semibold text-primary">Een {inhoud.diersoort.toLowerCase()}!</h2>
          </div>
        )}
        {klaar && vraagZichtbaar && (
          <Card className="animate-fade-rise space-y-5 border-2 border-primary/30 bg-paper px-6 py-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground">Officiële vraag</p>
            <p className="text-xl font-semibold leading-snug">Wil jij, {inhoud.adoptant}, een {inhoud.diersoort.toLowerCase()} adopteren?</p>
            {bedenk !== null ? (
              <p role="status" className="py-3 text-lg text-muted-foreground">Bedenktijd… {bedenk}</p>
            ) : (
              <div className="space-y-3">
                {bedenkGehad && <p role="status" className="animate-fade-rise text-sm text-muted-foreground">Het aapje kijkt je hoopvol aan…</p>}
                <button type="button" onClick={() => setFase("belofte")} className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-4 font-bold text-primary-foreground shadow-soft transition active:scale-95">
                  <Heart aria-hidden className="size-5 fill-current" />Ja, ik wil!
                </button>
                <button type="button" onClick={bedenktijd} className="w-full rounded-full px-5 py-3 text-sm font-semibold text-muted-foreground transition active:scale-95">
                  Ik wil eerst even bedenktijd
                </button>
              </div>
            )}
          </Card>
        )}
      </div>
    );
  }

  // ─────────────── 6 · belofte + ondertekenen ───────────────
  if (fase === "belofte") {
    return (
      <div className="space-y-6">
        <style>{STIJL}</style>
        <div className="animate-fade-rise text-center"><Title>De plechtige belofte</Title></div>
        <Card className="animate-fade-rise space-y-6 border-2 border-primary/30 bg-paper px-6 py-7">
          <p className="text-center leading-relaxed text-foreground/85">{inhoud.verklaring}</p>
          <ul className="space-y-3">
            {inhoud.beloftes.map((belofte) => (
              <li key={belofte} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-foreground/85">
                <Heart aria-hidden className="mt-1 size-4 shrink-0 fill-primary text-primary" />
                <span>{belofte}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-center">
            <button
              type="button"
              aria-label="Houd ingedrukt om de akte te ondertekenen"
              onPointerDown={(e) => { e.preventDefault(); beginHouden(); }}
              onPointerUp={stopHouden}
              onPointerLeave={stopHouden}
              onPointerCancel={stopHouden}
              onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); beginHouden(); } }}
              onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") stopHouden(); }}
              onClick={(e) => { if (e.detail === 0) setFase("akte"); }}
              onContextMenu={(e) => e.preventDefault()}
              className="relative flex w-full touch-none select-none items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-5 font-bold text-primary-foreground shadow-soft [-webkit-touch-callout:none]"
            >
              <span
                aria-hidden
                className="adoptie-anim absolute inset-y-0 left-0 w-full origin-left bg-white/30"
                style={{ transform: houdt ? "scaleX(1)" : "scaleX(0)", transition: houdt ? `transform ${HOUDTIJD}ms linear` : "transform .2s ease-out" }}
              />
              <Stamp aria-hidden className="relative size-5" /><span className="relative">Houd ingedrukt om te ondertekenen</span>
            </button>
            <p className="text-xs text-muted-foreground">Blijf drukken tot het stempel valt.</p>
          </div>
        </Card>
      </div>
    );
  }

  // ─────────────── 7 · de akte ───────────────
  return (
    <div className="space-y-7">
      <style>{STIJL}</style>
      <Confetti />
      <div className="animate-fade-rise text-center">
        <p className="font-script text-3xl text-primary">De ceremonie is voltrokken</p>
        <Title>Officiële adoptieakte</Title>
      </div>
      <Card className="relative animate-fade-rise overflow-hidden border-2 border-primary/30 bg-paper px-6 py-7">
        {kop}
        <div className="relative mx-auto my-5 w-56 overflow-hidden rounded-2xl border-4 border-paper shadow-card">
          {foto}
        </div>
        <div className="pointer-events-none absolute right-3 top-24 z-10"><Stempel tekst="Goedgekeurd" className="bg-paper/80" /></div>
        {inhoud.naamDier && <h2 className="mb-1 text-center text-2xl font-semibold">{inhoud.naamDier}</h2>}
        <p className="mb-6 text-center leading-relaxed text-foreground/85">{inhoud.verklaring}</p>
        <dl className="mb-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 border-y border-primary/20 py-5 text-sm">
          <dt className="font-bold text-secondary-foreground">Adoptant</dt><dd className="text-right font-semibold">{inhoud.adoptant}</dd>
          <dt className="font-bold text-secondary-foreground">Diersoort</dt><dd className="text-right">{inhoud.diersoort}</dd>
          <dt className="font-bold text-secondary-foreground">Getuige</dt><dd className="text-right">{inhoud.getuige}</dd>
          <dt className="font-bold text-secondary-foreground">Datum</dt><dd className="text-right">{inhoud.datum}</dd>
          <dt className="font-bold text-secondary-foreground">Dossier</dt><dd className="text-right">{inhoud.dossiernummer}</dd>
        </dl>
        <p className="text-center font-script text-2xl text-primary">{inhoud.afsluiting}</p>
        <div role="status" className="mt-6 animate-pop-in rounded-2xl border border-primary/30 bg-secondary/50 px-5 py-5 text-center">
          <BadgeCheck aria-hidden className="mx-auto mb-2 size-8 text-primary" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary-foreground">Ondertekend door</p>
          <p className="mt-2 font-script text-4xl text-primary">{inhoud.adoptant}</p>
          <p className="mt-1 text-sm text-muted-foreground">De ceremonie is voltrokken</p>
        </div>
      </Card>
    </div>
  );
}

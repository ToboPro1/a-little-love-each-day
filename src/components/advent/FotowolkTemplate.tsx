import { createPortal } from "react-dom";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Fotowolk } from "@/content/types";
import { Card, Title } from "./Shell";
import { maakWolk } from "./wolk-layout";

const STIJL = `
@keyframes wolk-zweef { 0% { transform: translate3d(0,-7px,0) rotate(-1.6deg); } 100% { transform: translate3d(0,7px,0) rotate(1.6deg); } }
@media (prefers-reduced-motion: reduce) { .wolk-zweef { animation: none !important; } }
`;

export function FotowolkTemplate({ inhoud }: { inhoud: Fotowolk }) {
  const ext = inhoud.extensie ?? "jpg";
  const bestanden = inhoud.bestanden;
  const aantal = bestanden?.length ?? inhoud.aantal ?? 0;
  const bestandsnaam = useCallback(
    (nr: number) => (bestanden ? encodeURIComponent(bestanden[nr - 1] ?? "") : `${nr}.${ext}`),
    [bestanden, ext],
  );
  const bron = useCallback((nr: number) => `${inhoud.map}/${bestandsnaam(nr)}`, [inhoud.map, bestandsnaam]);
  // kleine versie voor in de wolk (valt terug op de grote als die niet bestaat)
  const miniBron = useCallback(
    (nr: number) => (inhoud.miniaturen ? `${inhoud.miniaturen}/${bestandsnaam(nr)}` : bron(nr)),
    [inhoud.miniaturen, bestandsnaam, bron],
  );
  const { items, wereld } = useMemo(() => maakWolk(aantal), [aantal]);
  const [open, setOpen] = useState<number | null>(null);
  const [kapot, setKapot] = useState<Set<number>>(() => new Set());
  const [miniKapot, setMiniKapot] = useState<Set<number>>(() => new Set());
  const scroller = useRef<HTMLDivElement>(null);
  const sleep = useRef({ actief: false, bewogen: false, x: 0, y: 0, sl: 0, st: 0 });
  const terug = useRef<HTMLElement | null>(null);
  const sluitKnop = useRef<HTMLButtonElement>(null);
  const swipeX = useRef<number | null>(null);

  const markeerMiniKapot = (nr: number) => setMiniKapot((s) => (s.has(nr) ? s : new Set(s).add(nr)));
  const markeerKapot = (nr: number) => setKapot((s) => (s.has(nr) ? s : new Set(s).add(nr)));
  const beschrijving = (nr: number) => inhoud.beschrijvingen?.[nr];

  // begin in het midden van de wolk
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = (wereld - el.clientWidth) / 2;
    el.scrollTop = (wereld - el.clientHeight) / 2;
  }, [wereld]);

  const toon = useCallback((nr: number) => { terug.current = document.activeElement as HTMLElement | null; setOpen(nr); }, []);
  const sluit = useCallback(() => { setOpen(null); terug.current?.focus?.(); }, []);
  const volgende = useCallback((d: number) => setOpen((o) => (o === null ? o : ((o - 1 + d + aantal) % aantal) + 1)), [aantal]);

  // laad alvast de vorige en volgende grote foto, zodat bladeren snel gaat
  useEffect(() => {
    if (open === null || aantal < 2) return;
    for (const nr of [(open % aantal) + 1, ((open - 2 + aantal) % aantal) + 1]) {
      const img = new Image();
      img.src = bron(nr);
    }
  }, [open, aantal, bron]);

  useEffect(() => {
    if (open === null) return;
    const oud = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sluitKnop.current?.focus();
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") sluit();
      else if (e.key === "ArrowRight") volgende(1);
      else if (e.key === "ArrowLeft") volgende(-1);
    };
    window.addEventListener("keydown", toets);
    return () => { document.body.style.overflow = oud; window.removeEventListener("keydown", toets); };
  }, [open, sluit, volgende]);

  // met de muis kun je de wolk ook slepen (op een gsm scroll je gewoon met je vinger)
  const sleepStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !scroller.current) return;
    sleep.current = { actief: true, bewogen: false, x: e.clientX, y: e.clientY, sl: scroller.current.scrollLeft, st: scroller.current.scrollTop };
  };
  const sleepBeweeg = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = sleep.current;
    if (!s.actief || !scroller.current) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) s.bewogen = true;
    scroller.current.scrollLeft = s.sl - dx;
    scroller.current.scrollTop = s.st - dy;
  };
  const sleepStop = () => { sleep.current.actief = false; };

  return (
    <div className="space-y-5">
      <style>{STIJL}</style>
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>
      <p className="text-center text-xs font-bold uppercase tracking-widest text-secondary-foreground">Sleep rond · tik op een foto om hem te vergroten</p>

      <div
        ref={scroller}
        onPointerDown={sleepStart}
        onPointerMove={sleepBeweeg}
        onPointerUp={sleepStop}
        onPointerLeave={sleepStop}
        onClickCapture={(e) => { if (sleep.current.bewogen) { e.stopPropagation(); e.preventDefault(); sleep.current.bewogen = false; } }}
        role="group"
        aria-label={`Fotowolk met ${aantal} foto's`}
        className="isolate -mx-5 h-[68dvh] min-h-[420px] cursor-grab overflow-auto bg-secondary/40 shadow-inner [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative" style={{ width: wereld, height: wereld }}>
          {items.map((p) => (
            <div key={p.nr} className="absolute" style={{ left: p.x, top: p.y, width: p.breedte, transform: `rotate(${p.hoek}deg)`, zIndex: Math.round(p.breedte) }}>
              <button
                type="button"
                onClick={() => toon(p.nr)}
                aria-label={`Foto ${p.nr} vergroten${beschrijving(p.nr) ? `: ${beschrijving(p.nr)}` : ""}`}
                className="wolk-zweef block w-full rounded-md bg-white p-1.5 shadow-card transition-transform duration-200 active:scale-110"
                style={{ animation: `wolk-zweef ${p.duur}s ease-in-out ${p.delay}s infinite alternate` }}
              >
                {kapot.has(p.nr) ? (
                  <span className="flex items-center justify-center rounded-sm bg-gradient-to-br from-secondary to-primary-glow/40 text-primary" style={{ height: p.hoogte }}>
                    <Camera aria-hidden className="size-7 stroke-1" />
                  </span>
                ) : (
                  <img src={miniKapot.has(p.nr) ? bron(p.nr) : miniBron(p.nr)} alt="" loading="lazy" decoding="async" draggable={false} onError={() => (inhoud.miniaturen && !miniKapot.has(p.nr) ? markeerMiniKapot(p.nr) : markeerKapot(p.nr))} className="w-full rounded-sm object-cover" style={{ height: p.hoogte }} />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {inhoud.verhaal && inhoud.verhaal.length > 0 && (
        <Card className="animate-fade-rise space-y-4 text-foreground/85">
          {inhoud.verhaal.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}
        </Card>
      )}

      {open !== null && typeof document !== "undefined" && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${open} van ${aantal}`}
          className="fixed inset-0 z-[1000] flex flex-col bg-black/90 text-white"
          onClick={(e) => { if (e.target === e.currentTarget) sluit(); }}
          onPointerDown={(e) => { swipeX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (swipeX.current === null) return;
            const dx = e.clientX - swipeX.current; swipeX.current = null;
            if (Math.abs(dx) > 60) volgende(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-4 pb-2 pt-4">
            <span className="text-sm font-semibold tabular-nums text-white/80">{open} / {aantal}</span>
            <button ref={sluitKnop} type="button" onClick={sluit} aria-label="Sluiten" className="rounded-full bg-white/15 p-2 transition active:scale-90"><X aria-hidden className="size-6" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={(e) => { if (e.target === e.currentTarget) sluit(); }}>
            {kapot.has(open) ? (
              <div role="img" aria-label={`Foto ${open} volgt`} className="flex aspect-[4/5] w-[80%] max-w-sm flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-secondary to-primary-glow/60 text-primary">
                <Camera aria-hidden className="size-12 stroke-1" /><p className="font-script text-2xl">Foto {open} volgt</p>
              </div>
            ) : (
              <img key={open} src={bron(open)} alt={beschrijving(open) ?? `Foto ${open}`} draggable={false} onError={() => markeerKapot(open)} className="max-h-full max-w-full animate-pop-in rounded-lg object-contain shadow-soft" />
            )}
            <button type="button" onClick={() => volgende(-1)} aria-label="Vorige foto" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 transition active:scale-90"><ChevronLeft aria-hidden className="size-7" /></button>
            <button type="button" onClick={() => volgende(1)} aria-label="Volgende foto" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 transition active:scale-90"><ChevronRight aria-hidden className="size-7" /></button>
          </div>
          <p className="min-h-14 px-6 pb-6 pt-3 text-center font-script text-2xl text-white/90">{beschrijving(open) ?? ""}</p>
        </div>,
        document.body,
      )}
    </div>
  );
}

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import type { Doolhof } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { beweeg, parseDoolhof } from "./game-logic";

const TOETSEN: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  ArrowRight: [1, 0],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
};

export function DoolhofTemplate({ inhoud, onWin }: { inhoud: Doolhof; onWin?: () => void }) {
  const veld = useMemo(() => parseDoolhof(inhoud.raster), [inhoud.raster]);
  const [positie, setPositie] = useState(veld.start);
  const [stappen, setStappen] = useState(0);
  const [fotoFout, setFotoFout] = useState(false);
  const gewonnen = positie.x === veld.einde.x && positie.y === veld.einde.y;
  useEffect(() => { if (gewonnen) onWin?.(); }, [gewonnen, onWin]);

  function zetStap(dx: number, dy: number) {
    if (gewonnen) return;
    const volgende = beweeg(positie, dx, dy, veld);
    if (volgende.x === positie.x && volgende.y === positie.y) return;
    setPositie(volgende);
    setStappen(s => s + 1);
  }

  function opToets(event: KeyboardEvent<HTMLDivElement>) {
    const stap = TOETSEN[event.key];
    if (!stap) return;
    event.preventDefault();
    zetStap(stap[0] ?? 0, stap[1] ?? 0);
  }

  function herstart() {
    setPositie(veld.start);
    setStappen(0);
  }

  return (
    <div className="space-y-5">
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>

      <div
        tabIndex={0}
        onKeyDown={opToets}
        aria-label="Doolhof. Gebruik de pijltjestoetsen of de knoppen hieronder."
        className="rounded-3xl bg-card p-4 shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div aria-hidden className="grid gap-1" style={{ gridTemplateColumns: `repeat(${veld.breedte}, minmax(0, 1fr))` }}>
          {veld.muren.map((rij, y) =>
            rij.map((muur, x) => {
              const isSpeler = positie.x === x && positie.y === y;
              const isEinde = veld.einde.x === x && veld.einde.y === y;
              return (
                <div
                  key={`${x}-${y}`}
                  className={`flex aspect-square items-center justify-center rounded-md text-base leading-none ${muur ? "bg-primary/85" : "bg-secondary/70"}`}
                >
                  {isSpeler ? "💗" : isEinde ? "🎁" : ""}
                </div>
              );
            }),
          )}
        </div>
      </div>

      <div className="mx-auto grid w-44 grid-cols-3 gap-2" role="group" aria-label="Beweeg het hartje">
        <span aria-hidden />
        <button type="button" aria-label="Een stap omhoog" disabled={gewonnen} onClick={() => zetStap(0, -1)} className="rounded-xl bg-gradient-primary py-3 text-lg font-bold text-primary-foreground shadow-soft active:scale-95 disabled:opacity-40">↑</button>
        <span aria-hidden />
        <button type="button" aria-label="Een stap naar links" disabled={gewonnen} onClick={() => zetStap(-1, 0)} className="rounded-xl bg-gradient-primary py-3 text-lg font-bold text-primary-foreground shadow-soft active:scale-95 disabled:opacity-40">←</button>
        <span aria-hidden />
        <button type="button" aria-label="Een stap naar rechts" disabled={gewonnen} onClick={() => zetStap(1, 0)} className="rounded-xl bg-gradient-primary py-3 text-lg font-bold text-primary-foreground shadow-soft active:scale-95 disabled:opacity-40">→</button>
        <span aria-hidden />
        <button type="button" aria-label="Een stap omlaag" disabled={gewonnen} onClick={() => zetStap(0, 1)} className="rounded-xl bg-gradient-primary py-3 text-lg font-bold text-primary-foreground shadow-soft active:scale-95 disabled:opacity-40">↓</button>
        <span aria-hidden />
      </div>

      {gewonnen ? (
        <>
          <Confetti />
          <Card className="animate-pop-in text-center">
            {inhoud.foto && !fotoFout && (
              <figure className="mx-auto mb-5 w-[85%] -rotate-2 rounded-2xl bg-paper p-3 pb-8 shadow-card">
                <img src={inhoud.foto} alt={inhoud.fotoBeschrijving ?? ""} width={800} height={800} onError={() => setFotoFout(true)} className="aspect-square w-full rounded-lg object-cover" />
              </figure>
            )}
            <div aria-hidden className="mb-3 text-5xl">💞</div>
            <p role="status" className="font-script text-3xl text-primary">{inhoud.winnaar}</p>
          </Card>
          <div className="text-center">
            <button type="button" onClick={herstart} className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4">Loop nog een keer</button>
          </div>
        </>
      ) : (
        <p role="status" className="text-center text-sm font-semibold text-secondary-foreground">
          Het hartje staat op rij {positie.y + 1}, kolom {positie.x + 1} · {stappen} {stappen === 1 ? "stap" : "stappen"}
        </p>
      )}
    </div>
  );
}

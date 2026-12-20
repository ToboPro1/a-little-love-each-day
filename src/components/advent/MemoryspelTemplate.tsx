import { useEffect, useState } from "react";
import type { Memoryspel } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { EMPTY_MEMORY, flipMemory, memoryDeck, type MemoryState } from "./memory-logic";

export function MemoryspelTemplate({ inhoud, onWin }: { inhoud: Memoryspel; onWin?: () => void }) {
  const [deck, setDeck] = useState<number[]>([]);
  const [spel, setSpel] = useState<MemoryState>(EMPTY_MEMORY);
  const gestart = deck.length > 0;
  const klaar = gestart && spel.gevonden.length === inhoud.paren.length;
  const mis = spel.open.length === 2;
  useEffect(() => { if (klaar) onWin?.(); }, [klaar, onWin]);

  function start() {
    setDeck(memoryDeck(inhoud.paren.length));
    setSpel(EMPTY_MEMORY);
  }

  return (
    <div className="space-y-5">
      <Title>{inhoud.titel}</Title>
      <p className="text-center leading-relaxed text-muted-foreground">{inhoud.intro}</p>
      {!gestart ? (
        <Card className="animate-fade-rise text-center">
          <div aria-hidden className="mb-4 text-6xl">🃏</div>
          <p className="mb-2 font-script text-3xl text-primary">Ons perfecte paar</p>
          <p className="mb-6 text-muted-foreground">{inhoud.paren.length} paren, een heleboel liefde. Neem rustig de tijd.</p>
          <button type="button" disabled={inhoud.paren.length === 0} onClick={start} className="rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-soft active:scale-95">Start het memoryspel</button>
        </Card>
      ) : (
        <>
          <p role="status" className="text-center text-sm font-semibold text-secondary-foreground">{spel.gevonden.length} van {inhoud.paren.length} paren · {spel.beurten} beurten</p>
          <div className="grid grid-cols-3 gap-3" role="group" aria-label="Memorykaartjes">
            {deck.map((pair, index) => {
              const kaart = inhoud.paren[pair];
              if (!kaart) return null;
              const gevonden = spel.gevonden.includes(pair);
              const open = gevonden || spel.open.includes(index);
              return (
                <button key={index} type="button" aria-label={`Kaart ${index + 1}${open ? `: ${kaart.naam}${gevonden ? ", gevonden" : ""}` : ": omdraaien"}`} aria-pressed={open} disabled={open || mis || klaar} onClick={() => setSpel(s => flipMemory(s, deck, index))} className={`relative flex aspect-[4/5] min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border p-2 text-center shadow-card transition duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:scale-95 ${open ? "border-primary/30 bg-card text-foreground" : "border-primary/10 bg-gradient-primary text-primary-foreground"}`}>
                  <span aria-hidden className="text-3xl">{open ? kaart.emoji : "♥"}</span>
                  <span className="text-[11px] font-bold leading-tight">{open ? kaart.naam : "wij twee"}</span>
                  {gevonden && <span aria-hidden className="absolute right-2 top-1 text-xs text-primary">✓</span>}
                </button>
              );
            })}
          </div>
          {mis && (
            <div className="text-center">
              <p className="mb-3 text-sm text-muted-foreground">Nog geen paar. Onthoud deze twee kaartjes!</p>
              <button type="button" onClick={() => setSpel(s => ({ ...s, open: [] }))} className="rounded-full bg-secondary px-5 py-3 font-bold text-secondary-foreground active:scale-95">Probeer een ander paar</button>
            </div>
          )}
          {klaar && (
            <>
              <Confetti />
              <Card className="animate-pop-in text-center">
                <p className="mb-2 font-script text-3xl text-primary">Wij horen bij elkaar</p>
                <p role="status" className="leading-relaxed">{inhoud.beloning}</p>
              </Card>
            </>
          )}
          <div className="text-center"><button type="button" onClick={start} className="rounded-full px-5 py-3 text-sm font-semibold text-primary underline underline-offset-4">{klaar ? "Speel nog eens" : "Begin opnieuw"}</button></div>
        </>
      )}
    </div>
  );
}
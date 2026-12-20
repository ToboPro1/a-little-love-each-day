import { useEffect, useState } from "react";
import type { Fotopuzzel } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";
import { START_PUZZLE, puzzleSolved, swapPieces } from "./game-logic";

export function FotopuzzelTemplate({ inhoud, onWin }: { inhoud: Fotopuzzel; onWin?: () => void }) {
  const [pieces, setPieces] = useState([...START_PUZZLE]);
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [preview, setPreview] = useState(false);
  const solved = puzzleSolved(pieces);
  useEffect(() => { if (solved) onWin?.(); }, [solved, onWin]);
  function choose(index: number) {
    if (selected === null) { setSelected(index); return; }
    if (selected !== index) { setPieces(swapPieces(pieces, selected, index)); setMoves(moves + 1); }
    setSelected(null);
  }
  return <div className="space-y-5 text-center">
    <Title>{inhoud.titel}</Title><p className="text-muted-foreground">{inhoud.intro}</p>
    <div className="rounded-2xl bg-paper p-3 shadow-card">
      {solved || preview ? <img src={inhoud.foto} alt={inhoud.fotoBeschrijving} width={600} height={600} fetchPriority="high" className="aspect-square w-full rounded-xl object-cover" /> : <div className="grid grid-cols-3 gap-1" aria-label="Fotopuzzel met negen stukjes">
        {pieces.map((piece, index) => <button type="button" key={index} onClick={() => choose(index)} aria-label={`Puzzelstuk ${index + 1}`} aria-pressed={selected === index} className={`relative aspect-square overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-primary ${selected === index ? "ring-4 ring-primary" : ""}`}>
          <img src={inhoud.foto} alt="" draggable={false} width={600} height={600} fetchPriority={index === 0 ? "high" : "auto"} className="pointer-events-none absolute max-w-none object-cover" style={{ width: "300%", height: "300%", left: `${-(piece % 3) * 100}%`, top: `${-Math.floor(piece / 3) * 100}%` }} />
          <span className="absolute bottom-1 right-1 rounded-full bg-paper/90 px-2 text-xs font-bold text-primary">{index + 1}</span>
        </button>)}
      </div>}
      <p role="status" className="mt-3 font-script text-2xl text-primary">{solved ? "Alle stukjes op hun plek!" : preview ? "Zo hoort ons moment eruit te zien" : selected !== null ? "Kies nu een tweede stukje" : `${moves} wissels · samen wordt het compleet`}</p>
    </div>
    {solved ? <><Confetti /><Card className="animate-fade-rise"><p className="text-xl">{inhoud.boodschap}</p></Card><Button variant="outline" onClick={() => { setPieces([...START_PUZZLE]); setMoves(0); setSelected(null); setPreview(false); }}>Opnieuw puzzelen</Button></> : <Button variant="ghost" onClick={() => { setPreview(!preview); setSelected(null); }}>{preview ? "Terug naar de puzzel" : "Bekijk de voorbeeldfoto"}</Button>}
  </div>;
}
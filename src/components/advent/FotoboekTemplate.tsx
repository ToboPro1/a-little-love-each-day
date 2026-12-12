import { useRef, useState } from "react";
import { BookHeart, ChevronLeft, ChevronRight } from "lucide-react";
import type { Fotoboek } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Title } from "./Shell";
import { FotoVak } from "./FotoVak";

export function FotoboekTemplate({ inhoud }: { inhoud: Fotoboek }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const touchX = useRef(0);
  const page = inhoud.paginas[index];
  function turn(delta: number) { setIndex((i) => Math.max(0, Math.min(inhoud.paginas.length - 1, i + delta))); }
  return <div className="space-y-5 text-center"><Title>{inhoud.titel}</Title>
    {!open ? <><button type="button" aria-label="Open ons fotoboek" onClick={() => setOpen(true)} className="relative mx-auto flex aspect-[3/4] w-[90%] flex-col items-center justify-center gap-6 rounded-r-3xl rounded-l-lg border-l-8 border-primary bg-secondary px-7 shadow-soft transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-primary">
      <BookHeart aria-hidden className="size-14 stroke-1 text-primary" /><p className="font-script text-5xl text-primary">{inhoud.titel}</p><span className="h-px w-16 bg-primary-glow" /><p className="text-secondary-foreground">{inhoud.ondertitel}</p><span className="mt-5 text-xs font-bold uppercase tracking-widest text-primary">Gemaakt met liefde · tik om te openen</span>
    </button><p className="text-sm text-muted-foreground">Een paar bladzijden om samen te bewaren.</p></> : page ? <>
      <article key={index} onTouchStart={(e) => { touchX.current = e.changedTouches[0]?.clientX ?? 0; }} onTouchEnd={(e) => { const delta = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current; if (Math.abs(delta) > 60) turn(delta < 0 ? 1 : -1); }} className="animate-fade-rise rounded-r-2xl rounded-l-md border-l-4 border-accent bg-paper p-4 shadow-card">
        <FotoVak {...(page.foto ? { foto: page.foto } : {})} beschrijving={page.fotoBeschrijving} />
        <h2 className="mb-3 mt-5 font-script text-3xl text-primary">{page.titel}</h2><p className="leading-relaxed text-foreground/85">{page.tekst}</p><p className="mt-4 text-xs text-muted-foreground">{index + 1} · {inhoud.paginas.length}</p>
      </article>
      <div className="flex items-center justify-between gap-2"><Button size="icon" variant="outline" aria-label="Vorige pagina" disabled={index === 0} onClick={() => turn(-1)}><ChevronLeft aria-hidden /></Button><p role="status" className="text-sm text-muted-foreground">Pagina {index + 1} van {inhoud.paginas.length}</p><Button size="icon" variant="outline" aria-label="Volgende pagina" disabled={index === inhoud.paginas.length - 1} onClick={() => turn(1)}><ChevronRight aria-hidden /></Button></div>
      <Button variant="ghost" onClick={() => { setOpen(false); setIndex(0); }}>Sluit het fotoboek</Button>
    </> : <p>De bladzijden worden nog gevuld.</p>}
  </div>;
}
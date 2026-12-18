import { useState } from "react";
import type { Herinnering } from "@/content/types";
import { Card, Title } from "./Shell";
import { FotoVak } from "./FotoVak";

export function HerinneringTemplate({ inhoud }: { inhoud: Herinnering }) {
  const [fotoFout, setFotoFout] = useState(false);
  return (
    <div className="space-y-6">
      <figure className="mx-auto w-[88%] -rotate-2 animate-fade-rise rounded-2xl bg-paper p-3 pb-10 shadow-card">
        {inhoud.foto && !fotoFout ? (
          <img src={inhoud.foto} alt={inhoud.fotoBeschrijving} width={1152} height={1440} fetchPriority="high" onError={() => setFotoFout(true)} className="aspect-[4/5] w-full rounded-lg object-cover" />
        ) : (
          <FotoVak beschrijving={inhoud.fotoBeschrijving} />
        )}
        <figcaption className="mt-3 text-center font-script text-2xl text-secondary-foreground">{inhoud.datum}</figcaption>
      </figure>
      <Card className="animate-fade-rise [animation-delay:200ms]">
        <Title>{inhoud.titel}</Title>
        <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
          {inhoud.verhaal.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Card>
    </div>
  );
}

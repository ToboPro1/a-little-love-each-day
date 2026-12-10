import type { Herinnering } from "@/content/types";
import { Card, Title } from "./Shell";

export function HerinneringTemplate({ inhoud }: { inhoud: Herinnering }) {
  return (
    <div className="space-y-6">
      <figure className="mx-auto w-[88%] -rotate-2 animate-fade-rise rounded-2xl bg-paper p-3 pb-10 shadow-card">
        <img src={inhoud.foto} alt={inhoud.fotoBeschrijving} width={1152} height={1440} fetchPriority="high" className="aspect-[4/5] w-full rounded-lg object-cover" />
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

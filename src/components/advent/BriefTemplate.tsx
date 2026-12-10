import { useState } from "react";
import type { Brief } from "@/content/types";
import { Title } from "./Shell";

export function BriefTemplate({ inhoud }: { inhoud: Brief }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-6">
      <Title>{inhoud.titel}</Title>
      {!open ? (
        <div className="flex flex-col items-center gap-5 animate-fade-rise">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open de envelop" className="relative h-48 w-72 overflow-hidden rounded-2xl bg-secondary shadow-soft transition active:scale-95">
            <span className="absolute inset-x-0 top-0 h-0 w-0 border-x-[144px] border-t-[110px] border-x-transparent border-t-primary-glow" />
            <span className="absolute bottom-0 left-0 h-0 w-0 border-b-[110px] border-r-[144px] border-b-secondary border-r-transparent brightness-95" />
            <span className="absolute bottom-0 right-0 h-0 w-0 border-b-[110px] border-l-[144px] border-b-secondary border-l-transparent brightness-95" />
            <span className="absolute left-1/2 top-[88px] grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-primary text-xl text-primary-foreground shadow-soft">♥</span>
          </button>
          <p className="text-muted-foreground">Tik op de envelop om je brief te openen.</p>
        </div>
      ) : (
        <article className="animate-pop-in rotate-1 rounded-2xl bg-paper px-6 py-8 shadow-card">
          <p className="mb-4 font-script text-3xl text-primary">{inhoud.aanhef}</p>
          <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
            {inhoud.alineas.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <p className="mt-6 text-foreground/80">{inhoud.afsluiting}</p>
          <p className="font-script text-4xl text-primary">{inhoud.afzender}</p>
        </article>
      )}
    </div>
  );
}

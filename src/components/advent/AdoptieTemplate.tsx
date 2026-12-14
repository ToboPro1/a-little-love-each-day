import { useState } from "react";
import { BadgeCheck, Crown, Feather, Heart, ScrollText, Sparkles } from "lucide-react";
import type { Adoptie } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

export function AdoptieTemplate({ inhoud }: { inhoud: Adoptie }) {
  const [fase, setFase] = useState<"verzegeld" | "geopend" | "aanvaard">("verzegeld");

  if (fase === "verzegeld") {
    return (
      <div className="space-y-6">
        <Title>{inhoud.titel}</Title>
        <Card className="relative animate-fade-rise overflow-hidden border border-accent/70 bg-paper px-6 pb-8 pt-10 text-center">
          <Sparkles aria-hidden className="absolute left-5 top-5 size-5 text-accent" />
          <Sparkles aria-hidden className="absolute bottom-5 right-5 size-5 text-accent" />
          <Crown aria-hidden className="mx-auto mb-4 size-10 text-accent-foreground" />
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-secondary-foreground">Bij koninklijke beschikking</p>
          <h2 className="mb-4 text-2xl font-semibold">Een plechtige aankondiging</h2>
          <p className="leading-relaxed text-foreground/80">{inhoud.intro}</p>
          <div className="mx-auto my-8 h-px w-2/3 bg-accent/70" />
          <button
            type="button"
            onClick={() => setFase("geopend")}
            className="group mx-auto flex flex-col items-center gap-4 rounded-2xl font-bold text-primary transition active:scale-95"
            aria-label="Verbreek het zegel en open de adoptieakte"
          >
            <span className="grid size-24 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft ring-4 ring-primary/15">
              <Heart aria-hidden className="size-9 fill-current" />
            </span>
            <span className="rounded-full bg-secondary px-5 py-2 text-sm text-secondary-foreground">Verbreek het zegel</span>
          </button>
          <p className="mt-5 font-script text-xl text-muted-foreground">Uitsluitend bestemd voor {inhoud.adoptant}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {fase === "aanvaard" && <Confetti />}
      <div className="animate-fade-rise text-center">
        <p className="font-script text-3xl text-primary">De koninklijke</p>
        <Title>Adoptieceremonie</Title>
      </div>

      <figure className="relative mx-auto max-w-xs animate-fade-rise px-3 pb-9">
        <div className="absolute inset-x-0 bottom-3 top-4 rounded-t-[10rem] border border-accent/70" aria-hidden />
        <div className="relative overflow-hidden rounded-t-[9rem] border-4 border-accent bg-royal p-2 shadow-soft">
          <img
            src={inhoud.foto}
            alt={inhoud.fotoBeschrijving}
            width={1024}
            height={1024}
            fetchPriority="high"
            className="aspect-square w-full rounded-t-[8rem] object-cover"
          />
        </div>
        <figcaption className="absolute inset-x-8 bottom-0 rounded-xl bg-royal px-4 py-3 text-center text-royal-foreground shadow-card">
          <Crown aria-hidden className="mx-auto mb-1 size-5 text-accent" />
          <p className="font-display text-xl font-semibold">{inhoud.vorstelijkeTitel}</p>
          <p className="text-xs uppercase tracking-[0.18em] opacity-80">{inhoud.diersoort}</p>
        </figcaption>
      </figure>

      <Card className="relative animate-fade-rise overflow-hidden border-2 border-accent/70 bg-paper px-6 py-8 [animation-delay:120ms]">
        <span aria-hidden className="absolute left-3 top-3 text-xl text-accent">✦</span>
        <span aria-hidden className="absolute bottom-3 right-3 text-xl text-accent">✦</span>
        <header className="mb-6 text-center">
          <ScrollText aria-hidden className="mx-auto mb-3 size-8 text-primary" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground">Officiële adoptieakte</p>
          <h2 className="mt-2 text-2xl font-semibold">{inhoud.vorstelijkeTitel}</h2>
        </header>

        <p className="mb-6 text-center leading-relaxed text-foreground/85">{inhoud.verklaring}</p>

        <dl className="mb-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 border-y border-accent/50 py-5 text-sm">
          <dt className="font-bold text-secondary-foreground">Adoptant</dt>
          <dd className="text-right font-semibold">{inhoud.adoptant}</dd>
          <dt className="font-bold text-secondary-foreground">Diersoort</dt>
          <dd className="text-right">{inhoud.diersoort}</dd>
          <dt className="font-bold text-secondary-foreground">Getuige</dt>
          <dd className="text-right">{inhoud.getuige}</dd>
          <dt className="font-bold text-secondary-foreground">Datum</dt>
          <dd className="text-right">{inhoud.datum}</dd>
        </dl>

        <h3 className="mb-4 text-center text-xl font-semibold">De plechtige belofte</h3>
        <ul className="space-y-3">
          {inhoud.beloftes.map((belofte) => (
            <li key={belofte} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-foreground/85">
              <Heart aria-hidden className="mt-1 size-4 shrink-0 fill-primary text-primary" />
              <span>{belofte}</span>
            </li>
          ))}
        </ul>
        <p className="my-7 text-center font-script text-2xl text-primary">{inhoud.afsluiting}</p>

        {fase === "geopend" ? (
          <button
            type="button"
            onClick={() => setFase("aanvaard")}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-5 py-4 text-center font-bold text-primary-foreground shadow-soft transition active:scale-95"
          >
            <Feather aria-hidden className="size-5 shrink-0" />
            Ik aanvaard deze adoptie plechtig
          </button>
        ) : (
          <div role="status" className="animate-pop-in rounded-2xl border border-accent bg-secondary/50 px-5 py-5 text-center">
            <BadgeCheck aria-hidden className="mx-auto mb-2 size-8 text-primary" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary-foreground">De ceremonie is voltrokken</p>
            <p className="mt-2 font-script text-4xl text-primary">{inhoud.adoptant}</p>
            <p className="mt-1 text-sm text-muted-foreground">Officieel aanvaard met liefde</p>
          </div>
        )}
      </Card>
    </div>
  );
}

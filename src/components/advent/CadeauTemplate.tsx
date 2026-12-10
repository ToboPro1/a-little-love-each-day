import { useState } from "react";
import type { Cadeau } from "@/content/types";
import { Card, Title } from "./Shell";
import { Confetti } from "./Confetti";

export function CadeauTemplate({ inhoud }: { inhoud: Cadeau }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-6">
      <Title>{inhoud.titel}</Title>
      {!open ? (
        <div className="flex flex-col items-center gap-6">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open het cadeau" className="relative mt-4 animate-wiggle transition active:scale-90">
            <div className="relative h-44 w-48">
              <div className="absolute inset-x-0 bottom-0 h-32 rounded-2xl bg-gradient-primary shadow-soft" />
              <div className="absolute -inset-x-2 top-4 h-10 rounded-xl bg-primary shadow-soft" />
              <div className="absolute inset-y-4 left-1/2 w-6 -translate-x-1/2 bg-accent" />
              <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 gap-0">
                <span className="block h-10 w-12 -rotate-12 rounded-full border-8 border-accent" />
                <span className="block h-10 w-12 rotate-12 rounded-full border-8 border-accent" />
              </div>
            </div>
          </button>
          <p className="text-center text-muted-foreground">{inhoud.intro}</p>
        </div>
      ) : (
        <>
          <Confetti />
          <Card className="animate-pop-in text-center">
            <div className="mb-3 text-7xl">{inhoud.cadeau.emoji}</div>
            <p className="font-script text-2xl text-primary">Jouw cadeau</p>
            <h2 className="mb-3 text-2xl font-semibold">{inhoud.cadeau.naam}</h2>
            <p className="text-lg leading-relaxed text-foreground/85">{inhoud.cadeau.beschrijving}</p>
          </Card>
        </>
      )}
    </div>
  );
}

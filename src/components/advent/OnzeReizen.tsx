import type { ReactNode } from "react";
import { reizen } from "@/content/reizen";
import { ReisKaart } from "./ReisKaart";

const BELGIE = { lat: 50.6, lng: 4.5 };
const WERELD = { lat: 30, lng: 10 };

export function OnzeReizen() {
  const belgie = reizen.filter((r) => r.kaart === "belgie");
  const wereld = reizen.filter((r) => r.kaart === "wereld");
  return (
    <section className="mt-14 space-y-8">
      <div className="text-center">
        <p className="font-script text-3xl text-primary">samen op pad</p>
        <h2 className="text-3xl font-semibold">Onze reizen</h2>
        <p className="mt-2 text-muted-foreground">Tik op een hartje om de herinnering te zien.</p>
      </div>
      <Blok titel="In België" aantal={belgie.length}>
        <ReisKaart reizen={belgie} centrum={BELGIE} zoom={7} label="Kaart van België met onze reizen" />
      </Blok>
      <Blok titel="In de wereld" aantal={wereld.length}>
        <ReisKaart reizen={wereld} centrum={WERELD} zoom={1} label="Wereldkaart met onze reizen" />
      </Blok>
    </section>
  );
}

function Blok({ titel, aantal, children }: { titel: string; aantal: number; children: ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between px-1">
        <h3 className="text-xl font-semibold">{titel}</h3>
        <span className="text-sm text-muted-foreground">{aantal} {aantal === 1 ? "bestemming" : "bestemmingen"}</span>
      </div>
      {children}
    </div>
  );
}

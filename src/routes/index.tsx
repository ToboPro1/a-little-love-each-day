import { createFileRoute, Link } from "@tanstack/react-router";
import { kalender, naamVanHaar } from "@/content/kalender";
import { FloatingHearts } from "@/components/advent/FloatingHearts";
import { OnzeReizen } from "@/components/advent/OnzeReizen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "De adventkalender die je in 1 keer mag openen!" },
      { name: "description", content: "Cadeautjes en herinneringen" },
      { property: "og:title", content: "De adventkalender die je in 1 keer mag openen!" },
      { property: "og:description", content: "Cadeautjes en herinneringen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const ICON = { herinnering: "📷", cadeau: "🎁", spel: "🧩", muziek: "🎵", brief: "💌", kraskaart: "✨", liefdesrad: "🎡", fotopuzzel: "🧩", speurtocht: "🔎", vluchtherinnering: "✈️", fotoboek: "📖", adoptie: "👑", memoryspel: "🃏", deuren: "🚪", doolhof: "🌀", boterkaaseneieren: "⭕", jijofik: "🤔", tijdlijn: "🗓️", fotowolk: "📸", simon: "🎮", grijpkraan: "🕹️" } as const;

function Index() {
  const dagen = Array.from({ length: 25 }, (_, i) => i + 1);
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <FloatingHearts />
      <main className="relative mx-auto max-w-md px-5 pb-14 pt-10">
        <header className="mb-8 animate-fade-rise text-center">
          <p className="font-script text-3xl text-primary">Voor Romy}</p>
          <h1 className="text-4xl font-semibold leading-tight">De adventkalender die je in 1 keer mag openen!</h1>
          <p className="mt-3 text-muted-foreground">Elk vakje een ander cadeautje of herinnering</p>
        </header>
        <div className="grid grid-cols-5 gap-2.5">
          {dagen.map((d, i) => {
            const inhoud = kalender[d];
            const id = String(d).padStart(2, "0");
            return (
              <Link
                key={d}
                to="/$dag"
                params={{ dag: id }}
                style={{ animationDelay: `${i * 25}ms` }}
                className={`relative flex aspect-square animate-fade-rise flex-col items-center justify-center rounded-2xl shadow-card transition active:scale-90 ${
                  inhoud ? "bg-card text-foreground" : "bg-secondary/60 text-secondary-foreground/60"
                } ${d % 5 === 0 ? "rotate-2" : d % 3 === 0 ? "-rotate-2" : ""}`}
              >
                <span className="font-display text-2xl font-semibold">{d}</span>
                <span className="text-xs" aria-hidden>{inhoud ? ICON[inhoud.template] : "♥"}</span>
              </Link>
            );
          })}
        </div>
        <OnzeReizen />
      </main>
    </div>
  );
}

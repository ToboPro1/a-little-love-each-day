import type { Muziek } from "@/content/types";
import { Card, Title } from "./Shell";

function spotifyEmbed(link?: string) {
  const m = link?.match(/open\.spotify\.com\/(track|album|playlist)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator` : null;
}

export function MuziekTemplate({ inhoud }: { inhoud: Muziek }) {
  const embed = spotifyEmbed(inhoud.spotifyLink);
  return (
    <div className="space-y-6">
      <Title>{inhoud.titel}</Title>
      <div className="flex flex-col items-center animate-fade-rise">
        <div className="relative grid h-48 w-48 place-items-center rounded-full bg-foreground shadow-soft animate-spin-slow">
          <div className="absolute inset-3 rounded-full border border-background/15" />
          <div className="absolute inset-8 rounded-full border border-background/10" />
          <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-primary text-2xl text-primary-foreground">♥</div>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{inhoud.nummer}</h2>
        <p className="text-muted-foreground">{inhoud.artiest}</p>
      </div>
      {embed && (
        <iframe title={`${inhoud.nummer} op Spotify`} src={embed} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" className="h-[152px] w-full rounded-2xl border-0" />
      )}
      <Card className="animate-fade-rise [animation-delay:200ms]">
        <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
          {inhoud.boodschap.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Card>
    </div>
  );
}

import { Camera, Heart } from "lucide-react";

export function FotoVak({ foto, beschrijving }: { foto?: string; beschrijving: string }) {
  return foto ? <img src={foto} alt={beschrijving} width={600} height={750} fetchPriority="high" className="aspect-[4/5] w-full rounded-xl object-cover" /> : <div role="img" aria-label={`Fotovak: ${beschrijving}`} className="relative flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-primary-glow/50 bg-secondary/40 px-6 text-center text-secondary-foreground">
    <Camera aria-hidden className="size-10 stroke-1" /><p className="font-script text-2xl">Hier komt onze foto</p><p className="text-sm">{beschrijving}</p><Heart aria-hidden className="absolute bottom-5 right-5 size-5 -rotate-12 text-primary-glow" />
  </div>;
}
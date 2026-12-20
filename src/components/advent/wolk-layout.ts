export type WolkItem = { nr: number; x: number; y: number; breedte: number; hoogte: number; hoek: number; duur: number; delay: number };

const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Plaatst n foto's als een wolk (zonnebloem-spiraal): dicht in het midden, losser aan de rand. Altijd dezelfde uitkomst voor dezelfde n. */
export function maakWolk(n: number, spreiding = 78): { items: WolkItem[]; wereld: number } {
  const rand = rng(n * 7919 + 13);
  const raw = Array.from({ length: n }, (_, i) => {
    const r = spreiding * Math.sqrt(i + 0.6);
    const hoek = i * 2.399963; // gouden hoek
    const breedte = 92 + rand() * 66;
    const ratio = [1, 0.8, 1.25][Math.floor(rand() * 3)] ?? 1;
    return {
      nr: i + 1,
      x: Math.cos(hoek) * r + (rand() - 0.5) * 22,
      y: Math.sin(hoek) * r + (rand() - 0.5) * 22,
      breedte,
      hoogte: breedte / ratio,
      hoek: (rand() - 0.5) * 18,
      duur: 5 + rand() * 5,
      delay: -rand() * 10,
    };
  });
  const rand2 = Math.max(0, ...raw.map((p) => Math.max(Math.abs(p.x) + p.breedte, Math.abs(p.y) + p.hoogte)));
  const wereld = Math.max(760, Math.ceil(rand2 * 2 + 80));
  const items = raw.map((p) => ({ ...p, x: wereld / 2 + p.x - p.breedte / 2, y: wereld / 2 + p.y - p.hoogte / 2 }));
  return { items, wereld };
}

export function wheelRotation(previous: number, index: number, count: number): number {
  if (count < 1) return previous;
  return (Math.floor(previous / 360) + 5) * 360 - index * (360 / count);
}

export const START_PUZZLE = [1, 0, 2, 3, 5, 4, 6, 8, 7];

export function swapPieces(pieces: number[], first: number, second: number): number[] {
  const result = [...pieces];
  const a = pieces[first];
  const b = pieces[second];
  if (a !== undefined && b !== undefined) { result[first] = b; result[second] = a; }
  return result;
}

export function puzzleSolved(pieces: number[]): boolean {
  return pieces.length === 9 && pieces.every((piece, index) => piece === index);
}

export function codeMatches(answer: string, code: string): boolean {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleUpperCase("nl");
  return normalize(code).length > 0 && normalize(answer) === normalize(code);
}

// ── Doolhof ──────────────────────────────────────────────────────────────
export type Positie = { x: number; y: number };
export type DoolhofRaster = {
  muren: boolean[][];
  start: Positie;
  einde: Positie;
  breedte: number;
  hoogte: number;
};

export function parseDoolhof(raster: string[]): DoolhofRaster {
  const hoogte = raster.length;
  const breedte = raster.reduce((max, rij) => Math.max(max, rij.length), 0);
  const muren: boolean[][] = [];
  let start: Positie = { x: 0, y: 0 };
  let einde: Positie = { x: 0, y: 0 };
  raster.forEach((rij, y) => {
    const regel: boolean[] = [];
    for (let x = 0; x < breedte; x++) {
      const teken = rij[x] ?? "#";
      if (teken === "S") start = { x, y };
      if (teken === "E") einde = { x, y };
      regel.push(teken === "#");
    }
    muren.push(regel);
  });
  return { muren, start, einde, breedte, hoogte };
}

export function beweeg(pos: Positie, dx: number, dy: number, raster: DoolhofRaster): Positie {
  const x = pos.x + dx;
  const y = pos.y + dy;
  if (x < 0 || y < 0 || y >= raster.hoogte || x >= raster.breedte) return pos;
  if (raster.muren[y]?.[x]) return pos;
  return { x, y };
}

/** Controleert of het hartje van S naar E kan geraken. */
export function doolhofOplosbaar(raster: string[]): boolean {
  const veld = parseDoolhof(raster);
  const bezocht = new Set<string>([`${veld.start.x},${veld.start.y}`]);
  const wachtrij: Positie[] = [veld.start];
  while (wachtrij.length > 0) {
    const huidige = wachtrij.shift();
    if (!huidige) break;
    if (huidige.x === veld.einde.x && huidige.y === veld.einde.y) return true;
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]] as const) {
      const volgende = beweeg(huidige, dx, dy, veld);
      if (volgende.x === huidige.x && volgende.y === huidige.y) continue;
      const sleutel = `${volgende.x},${volgende.y}`;
      if (!bezocht.has(sleutel)) {
        bezocht.add(sleutel);
        wachtrij.push(volgende);
      }
    }
  }
  return false;
}

// ── Boter-kaas-en-eieren ─────────────────────────────────────────────────
export type Speler = "jou" | "tibo";
export type Vak = Speler | null;
export const LEEG_BORD: Vak[] = Array.from({ length: 9 }, () => null);

const LIJNEN: number[][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function winnaarVan(bord: Vak[]): Speler | "gelijk" | null {
  for (const lijn of LIJNEN) {
    const a = bord[lijn[0] ?? -1];
    const b = bord[lijn[1] ?? -1];
    const c = bord[lijn[2] ?? -1];
    if (a && a === b && a === c) return a;
  }
  return bord.every(vak => vak !== null) ? "gelijk" : null;
}

function dreigendeLijn(bord: Vak[], speler: Speler): number | null {
  for (const lijn of LIJNEN) {
    const waarden = lijn.map(index => bord[index] ?? null);
    if (waarden.filter(vak => vak === speler).length === 2 && waarden.includes(null)) {
      return lijn[waarden.indexOf(null)] ?? null;
    }
  }
  return null;
}

/** Tibo wint als hij kan, blokkeert anders jouw dreiging, kiest anders eerst het midden. */
export function tiboZet(bord: Vak[], random: () => number = Math.random): number {
  const vrij = bord.map((vak, index) => (vak === null ? index : -1)).filter(index => index >= 0);
  if (vrij.length === 0) return -1;
  const winnen = dreigendeLijn(bord, "tibo");
  if (winnen !== null) return winnen;
  const blokkeren = dreigendeLijn(bord, "jou");
  if (blokkeren !== null) return blokkeren;
  if (bord[4] === null) return 4;
  const hoeken = [0, 2, 6, 8].filter(index => bord[index] === null);
  const kandidaten = hoeken.length > 0 ? hoeken : vrij;
  return kandidaten[Math.floor(random() * kandidaten.length)] ?? kandidaten[0] ?? -1;
}

export function verplaatsMoment(volgorde: number[], index: number, richting: -1 | 1): number[] {
  const doel = index + richting;
  if (index < 0 || index >= volgorde.length || doel < 0 || doel >= volgorde.length) return volgorde;
  return swapPieces(volgorde, index, doel);
}

export function tijdlijnKlopt(volgorde: number[], aantal: number): boolean {
  return aantal > 0 && volgorde.length === aantal && volgorde.every((moment, index) => moment === index);
}

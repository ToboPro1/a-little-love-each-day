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
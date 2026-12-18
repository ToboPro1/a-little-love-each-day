export type MemoryState = { open: number[]; gevonden: number[]; beurten: number };
export const EMPTY_MEMORY: MemoryState = { open: [], gevonden: [], beurten: 0 };

export function memoryDeck(count: number, random: () => number = Math.random): number[] {
  const deck = Array.from({ length: count * 2 }, (_, i) => i % count);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = deck[i]; const b = deck[j];
    if (a !== undefined && b !== undefined) { deck[i] = b; deck[j] = a; }
  }
  return deck;
}

export function flipMemory(state: MemoryState, deck: number[], index: number): MemoryState {
  const pair = deck[index];
  if (pair === undefined || state.open.length >= 2 || state.open.includes(index) || state.gevonden.includes(pair)) return state;
  const first = state.open[0];
  if (first === undefined) return { ...state, open: [index] };
  const match = deck[first] === pair;
  return {
    open: match ? [] : [first, index],
    gevonden: match ? [...state.gevonden, pair] : state.gevonden,
    beurten: state.beurten + 1,
  };
}
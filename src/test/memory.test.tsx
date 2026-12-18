import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EMPTY_MEMORY, flipMemory, memoryDeck } from "@/components/advent/memory-logic";
import { MemoryspelTemplate } from "@/components/advent/MemoryspelTemplate";
import type { Memoryspel } from "@/content/types";

afterEach(cleanup);

describe("Memory rules", () => {
  it("deals exactly two cards per pair without changing the pair count", () => {
    const deck = memoryDeck(6, () => 0.3);
    expect(deck).toHaveLength(12);
    for (let pair = 0; pair < 6; pair++) expect(deck.filter(p => p === pair)).toHaveLength(2);
    expect(deck).not.toEqual([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]);
  });
  it("never counts the same card twice or accepts an invalid card", () => {
    const state = flipMemory(EMPTY_MEMORY, [0, 1, 0, 1], 0);
    expect(flipMemory(state, [0, 1, 0, 1], 0)).toBe(state);
    expect(flipMemory(state, [0, 1, 0, 1], 8)).toBe(state);
    expect(state.beurten).toBe(0);
  });
  it("keeps a mismatch open and blocks a third card until dismissed", () => {
    const deck = [0, 1, 0, 1];
    const state = flipMemory(flipMemory(EMPTY_MEMORY, deck, 0), deck, 1);
    expect(state.open).toEqual([0, 1]);
    expect(state.gevonden).toEqual([]);
    expect(state.beurten).toBe(1);
    expect(flipMemory(state, deck, 2)).toBe(state);
    expect(flipMemory({ ...state, open: [] }, deck, 2).open).toEqual([2]);
  });
  it("counts each matched pair once and leaves it revealed", () => {
    const deck = [0, 1, 0, 1];
    const state = flipMemory(flipMemory(EMPTY_MEMORY, deck, 0), deck, 2);
    expect(state.gevonden).toEqual([0]);
    expect(state.open).toEqual([]);
    expect(state.beurten).toBe(1);
    expect(flipMemory(state, deck, 0)).toBe(state);
  });
  it("rewards only after all pairs and fully resets a new game", () => {
    const inhoud: Memoryspel = { template: "memoryspel", titel: "Memory", intro: "Vind de paren", paren: [{ emoji: "♥", naam: "Samen" }], beloning: "Een knuffel" };
    render(<MemoryspelTemplate inhoud={inhoud} />);
    fireEvent.click(screen.getByRole("button", { name: "Start het memoryspel" }));
    fireEvent.click(screen.getByRole("button", { name: "Kaart 1: omdraaien" }));
    expect(screen.queryByText(inhoud.beloning)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Kaart 2: omdraaien" }));
    expect(screen.getByText(inhoud.beloning)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Kaart 1: Samen, gevonden" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Speel nog eens" }));
    expect(screen.queryByText(inhoud.beloning)).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("0 van 1 paren · 0 beurten");
    expect(screen.getByRole("button", { name: "Kaart 1: omdraaien" })).toBeEnabled();
  });
});
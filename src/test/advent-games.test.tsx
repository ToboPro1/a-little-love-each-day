import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { codeMatches, puzzleSolved, START_PUZZLE, swapPieces, wheelRotation } from "@/components/advent/game-logic";
import { vind } from "./vind";
import type { Fotoboek } from "@/content/types";
import { SpeurtochtTemplate } from "@/components/advent/SpeurtochtTemplate";
import { FotoboekTemplate } from "@/components/advent/FotoboekTemplate";
import { LiefdesradTemplate } from "@/components/advent/LiefdesradTemplate";
import { AdoptieTemplate } from "@/components/advent/AdoptieTemplate";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Interactive calendar rules", () => {
  it("always awards the configured gift on repeated spins, including a non-first gift", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    const inhoud = vind("liefdesrad");
    if (inhoud?.template !== "liefdesrad") throw Error("Missing wheel");
    expect(inhoud.prijzen.some(p => p.naam === inhoud.vastCadeau)).toBe(true);
        render(<LiefdesradTemplate inhoud={inhoud} />);
    for (let spin = 0; spin < 4; spin++) {
      fireEvent.click(screen.getByRole("button", { name: spin === 0 ? "Draai het liefdesrad" : "Draai nog eens" }));
      expect(screen.getByRole("button", { name: "Het rad draait…" })).toBeDisabled();
      act(() => { vi.advanceTimersByTime(2700); });
      expect(screen.getByRole("status")).toHaveTextContent(inhoud.vastCadeau);
      const ander = inhoud.prijzen.find(p => p.naam !== inhoud.vastCadeau);
      if (ander) expect(screen.getByRole("status")).not.toHaveTextContent(ander.naam);
    }
  });
  it("aligns every selected prize with the top pointer, even on a repeat spin", () => {
    for (let count = 1; count <= 8; count++) {
      for (let index = 0; index < count; index++) {
        const rotation = wheelRotation(1372, index, count);
        expect(rotation).toBeGreaterThan(1372 + 360 * 3);
        expect((rotation + index * 360 / count) % 360).toBeCloseTo(0);
      }
    }
  });
  it("reveals a puzzle only when all nine pieces are in place", () => {
    expect(puzzleSolved(START_PUZZLE)).toBe(false);
    const pieces = swapPieces(swapPieces(swapPieces(START_PUZZLE, 0, 1), 4, 5), 7, 8);
    expect(puzzleSolved(pieces)).toBe(true);
    expect(START_PUZZLE).toEqual([1, 0, 2, 3, 5, 4, 6, 8, 7]);
    expect(puzzleSolved([])).toBe(false);
    expect(puzzleSolved([0, 1])).toBe(false);
  });
  it("gives the photo puzzle a photo path", () => {
    const puzzle = vind("fotopuzzel");
    if (puzzle?.template !== "fotopuzzel") throw Error("Missing puzzle");
    expect(puzzle.foto).toMatch(/^\/fotos\//);
  });
  it("accepts a correct hunt code regardless of casing and surrounding whitespace", () => {
    expect(codeMatches("  kussen ", "KUSSEN")).toBe(true);
    expect(codeMatches("verkeerd", "KUSSEN")).toBe(false);
    expect(codeMatches("", "KUSSEN")).toBe(false);
    expect(codeMatches("", "")).toBe(false);
  });
  it("keeps a wrong hunt answer on the same step and rewards only after all codes", () => {
    const inhoud = vind("speurtocht");
    if (inhoud?.template !== "speurtocht") throw Error("Missing hunt");
    render(<SpeurtochtTemplate inhoud={inhoud} />);
    fireEvent.change(screen.getByLabelText("De code op het briefje"), { target: { value: "VERKEERD" } });
    fireEvent.click(screen.getByRole("button", { name: "Controleer de code" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Aanwijzing 1")).toBeInTheDocument();
    expect(screen.queryByText(inhoud.beloning)).not.toBeInTheDocument();
    for (const step of inhoud.stappen) {
      fireEvent.change(screen.getByLabelText("De code op het briefje"), { target: { value: step.code.toLowerCase() } });
      fireEvent.click(screen.getByRole("button", { name: "Controleer de code" }));
    }
    expect(screen.getByText(inhoud.beloning)).toBeInTheDocument();
  });
  it("walks through the suspenseful adoption ceremony", () => {
    vi.useFakeTimers();
    try {
      const inhoud = vind("adoptie");
      if (inhoud?.template !== "adoptie") throw Error("Missing adoption ceremony");
      render(<AdoptieTemplate inhoud={inhoud} />);
      expect(screen.queryByText("Officiële adoptieakte")).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Open het dossier" }));
      act(() => { vi.advanceTimersByTime(10000); });
      fireEvent.click(screen.getByRole("button", { name: "Lees het dossier" }));
      act(() => { vi.advanceTimersByTime(14000); });
      fireEvent.click(screen.getByRole("button", { name: "Onthul de inhoud" }));
      act(() => { vi.advanceTimersByTime(3100); });
      act(() => { vi.advanceTimersByTime(3000); });
      expect(screen.getByText(/adopteren\?/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Ja, ik wil!" }));
      fireEvent.click(screen.getByRole("button", { name: "Houd ingedrukt om de akte te ondertekenen" }));
      expect(screen.getByText("Officiële adoptieakte")).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent(inhoud.adoptant);
    } finally { vi.useRealTimers(); }
  });
  it("bounds photo-book navigation and resets on closing", () => {
    const inhoud: Fotoboek = {
      template: "fotoboek", titel: "Ons album", ondertitel: "Herinneringen",
      paginas: [1, 2, 3, 4].map((n) => ({ titel: `Pagina ${n}`, tekst: `Tekst ${n}`, fotoBeschrijving: `Foto ${n}` })),
    };
    render(<FotoboekTemplate inhoud={inhoud} />);
    fireEvent.click(screen.getByRole("button", { name: "Open ons fotoboek" }));
    expect(screen.getByRole("button", { name: "Vorige pagina" })).toBeDisabled();
    for (let i = 1; i < inhoud.paginas.length; i++) fireEvent.click(screen.getByRole("button", { name: "Volgende pagina" }));
    expect(screen.getByRole("button", { name: "Volgende pagina" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Sluit het fotoboek" }));
    fireEvent.click(screen.getByRole("button", { name: "Open ons fotoboek" }));
    expect(screen.getByRole("status")).toHaveTextContent("Pagina 1 van 4");
  });
});
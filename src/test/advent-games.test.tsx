import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { codeMatches, puzzleSolved, START_PUZZLE, swapPieces, wheelRotation } from "@/components/advent/game-logic";
import { kalender } from "@/content/kalender";
import { SpeurtochtTemplate } from "@/components/advent/SpeurtochtTemplate";
import { FotoboekTemplate } from "@/components/advent/FotoboekTemplate";

afterEach(cleanup);

describe("Interactive calendar rules", () => {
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
  it("reuses the exact photo from day one for the puzzle", () => {
    const day = kalender[1]; const puzzle = kalender[8];
    if (day?.template !== "herinnering" || puzzle?.template !== "fotopuzzel") throw Error("Missing examples");
    expect(puzzle.foto).toBe(day.foto);
  });
  it("accepts a correct hunt code regardless of casing and surrounding whitespace", () => {
    expect(codeMatches("  kussen ", "KUSSEN")).toBe(true);
    expect(codeMatches("verkeerd", "KUSSEN")).toBe(false);
    expect(codeMatches("", "KUSSEN")).toBe(false);
    expect(codeMatches("", "")).toBe(false);
  });
  it("keeps a wrong hunt answer on the same step and rewards only after all codes", () => {
    const inhoud = kalender[9];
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
  it("bounds photo-book navigation and resets on closing", () => {
    const inhoud = kalender[11];
    if (inhoud?.template !== "fotoboek") throw Error("Missing album");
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
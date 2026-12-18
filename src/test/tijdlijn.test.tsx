import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { TijdlijnTemplate } from "@/components/advent/TijdlijnTemplate";
import { tijdlijnKlopt, verplaatsMoment } from "@/components/advent/game-logic";
import type { Tijdlijn } from "@/content/types";

afterEach(cleanup);
it("moves one moment without losing others and respects both ends", () => {
  expect(verplaatsMoment([2, 1, 0], 1, -1)).toEqual([1, 2, 0]);
  expect(verplaatsMoment([2, 1, 0], 0, -1)).toEqual([2, 1, 0]);
  expect(verplaatsMoment([2, 1, 0], 2, 1)).toEqual([2, 1, 0]);
});
it("requires all moments in chronological order", () => {
  expect(tijdlijnKlopt([0, 1, 2, 3, 4], 5)).toBe(true);
  expect(tijdlijnKlopt([0, 2, 1, 3, 4], 5)).toBe(false);
  expect(tijdlijnKlopt([0, 1], 5)).toBe(false);
  expect(tijdlijnKlopt([], 0)).toBe(false);
});
it("allows retries, reveals the reward only on success and resets", () => {
  const inhoud: Tijdlijn = { template: "tijdlijn", titel: "Tijdlijn", intro: "Schik", momenten: [
    { emoji: "☕", titel: "Eerst", toelichting: "Eerste moment" },
    { emoji: "♥", titel: "Daarna", toelichting: "Tweede moment" },
  ], beloning: "Goed gesch ikt!" };
  render(<TijdlijnTemplate inhoud={inhoud} />);
  expect(screen.getByRole("button", { name: "Daarna eerder plaatsen" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Controleer de tijdlijn" }));
  expect(screen.getByRole("status")).toHaveTextContent("Nog niet helemaal");
  expect(screen.queryByText(inhoud.beloning)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Eerst eerder plaatsen" }));
  fireEvent.click(screen.getByRole("button", { name: "Controleer de tijdlijn" }));
  expect(screen.getByRole("status")).toHaveTextContent(inhoud.beloning);
  fireEvent.click(screen.getByRole("button", { name: "Schik nog eens" }));
  expect(screen.queryByText(inhoud.beloning)).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Daarna eerder plaatsen" })).toBeDisabled();
});
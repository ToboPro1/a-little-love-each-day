import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SimonTemplate } from "@/components/advent/SimonTemplate";
import type { Simon } from "@/content/types";

afterEach(() => { cleanup(); vi.useRealTimers(); });

const inhoud: Simon = {
  template: "simon", titel: "Simon Says", intro: "Onthoud de kleuren", rondes: 2, levens: 2,
  herinnering: { template: "herinnering", titel: "Experience Factory", datum: "Zomer", foto: "/fotos/dag-11.jpg", fotoBeschrijving: "Wij twee", verhaal: ["Wat een dag."] },
};
const tijd = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const tik = (naam: string) => fireEvent.pointerDown(screen.getByRole("button", { name: naam }));

describe("Simon Says", () => {
  it("toont vier knoppen in vier kleuren die pas reageren in jouw beurt", () => {
    vi.useFakeTimers();
    render(<SimonTemplate inhoud={inhoud} willekeur={() => 0} />);
    for (const k of ["Groen", "Rood", "Geel", "Blauw"]) expect(screen.getByRole("button", { name: k })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Start Simon" }));
    expect(screen.getByRole("button", { name: "Groen" })).toBeDisabled(); // computer toont eerst de reeks
    tijd(3000);
    expect(screen.getByRole("button", { name: "Groen" })).toBeEnabled();
  });

  it("wint na het halen van alle rondes en toont dan de herinnering", () => {
    vi.useFakeTimers();
    render(<SimonTemplate inhoud={inhoud} willekeur={() => 0} />);
    fireEvent.click(screen.getByRole("button", { name: "Start Simon" }));
    tijd(3000);
    tik("Groen");                // ronde 1: één kleur
    tijd(1000); tijd(4000);      // volgende ronde wordt getoond
    tik("Groen"); tik("Groen");  // ronde 2: twee kleuren
    expect(screen.queryByText("Experience Factory")).not.toBeInTheDocument();
    tijd(1000);
    expect(screen.getByText("Gewonnen!")).toBeInTheDocument();
    expect(screen.getByText("Experience Factory")).toBeInTheDocument();
  });

  it("verliest een leven bij een fout en herhaalt dezelfde reeks", () => {
    vi.useFakeTimers();
    render(<SimonTemplate inhoud={inhoud} willekeur={() => 0} />);
    fireEvent.click(screen.getByRole("button", { name: "Start Simon" }));
    tijd(3000);
    expect(screen.getByLabelText("2 levens over")).toBeInTheDocument();
    tik("Rood"); // fout
    expect(screen.getByLabelText("1 levens over")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Dat was fout");
    tijd(1300 + 3000); // dezelfde reeks wordt opnieuw getoond, daarna ben je weer aan de beurt
    expect(screen.getByRole("button", { name: "Groen" })).toBeEnabled();
  });

  it("begint opnieuw als alle levens op zijn", () => {
    vi.useFakeTimers();
    render(<SimonTemplate inhoud={inhoud} willekeur={() => 0} />);
    fireEvent.click(screen.getByRole("button", { name: "Start Simon" }));
    tijd(3000); tik("Rood");
    tijd(1300); tijd(3000); tik("Rood");
    tijd(1000);
    expect(screen.getByRole("button", { name: "Opnieuw proberen" })).toBeInTheDocument();
  });
});

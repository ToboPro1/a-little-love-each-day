import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GrijpkraanTemplate, START_X, STAP } from "@/components/advent/GrijpkraanTemplate";
import type { Grijpkraan } from "@/content/types";

afterEach(() => { cleanup(); vi.useRealTimers(); });

const inhoud: Grijpkraan = {
  template: "grijpkraan", titel: "De grijpkraan", intro: "Vang hem", prijsNaam: "Piplup",
  herinnering: { template: "herinnering", titel: "Samen afgestudeerd", datum: "Zomer", foto: "/fotos/dag-17.jpg", fotoBeschrijving: "Wij twee", verhaal: ["Wat een dag."] },
};
const tijd = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const rechts = (n: number) => { for (let i = 0; i < n; i++) fireEvent.click(screen.getByRole("button", { name: "Naar rechts" })); };

describe("Grijpkraan", () => {
  it("laat de kraan eerst misgrijpen en daarna opnieuw proberen", () => {
    vi.useFakeTimers();
    render(<GrijpkraanTemplate inhoud={inhoud} />);
    fireEvent.click(screen.getByRole("button", { name: "Grijp!" }));
    expect(screen.getByRole("button", { name: "Grijp!" })).toBeDisabled(); // tijdens het grijpen
    tijd(2600);
    expect(screen.getByRole("status")).toHaveTextContent(/Bijna|Mis/);
    tijd(1000);
    expect(screen.getByRole("button", { name: "Grijp!" })).toBeEnabled();
    expect(screen.getByText("Poging 2")).toBeInTheDocument();
    expect(screen.queryByText("Samen afgestudeerd")).not.toBeInTheDocument();
  });

  it("vangt de knuffel als de kraan er recht boven staat en toont dan de herinnering", () => {
    vi.useFakeTimers();
    render(<GrijpkraanTemplate inhoud={inhoud} />);
    rechts(Math.round((62 - START_X) / STAP)); // 62% is waar de knuffel ligt
    fireEvent.click(screen.getByRole("button", { name: "Grijp!" }));
    tijd(2600);
    expect(screen.getByRole("status")).toHaveTextContent("Hij zit vast");
    tijd(2200);
    expect(screen.getByText("Gevangen!")).toBeInTheDocument();
    expect(screen.getByText("Samen afgestudeerd")).toBeInTheDocument();
  });

  it("maakt het na een paar missers makkelijker", () => {
    vi.useFakeTimers();
    render(<GrijpkraanTemplate inhoud={inhoud} />);
    for (let i = 0; i < 3; i++) { // drie keer net te ver naar links grijpen
      fireEvent.click(screen.getByRole("button", { name: "Grijp!" }));
      tijd(3500);
    }
    rechts(1); // 56%: iets verder dan normaal van de knuffel
    fireEvent.click(screen.getByRole("button", { name: "Grijp!" }));
    tijd(2600);
    expect(screen.getByRole("status")).toHaveTextContent("Hij zit vast");
  });
});

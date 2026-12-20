import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CadeauSpelTemplate } from "@/components/advent/CadeauSpelTemplate";
import { doolhofOplosbaar } from "@/components/advent/game-logic";
import { kalender } from "@/content/kalender";
import { spelletjes } from "@/content/spelletjes";
import type { Cadeau, Spel } from "@/content/types";

afterEach(cleanup);

const cadeau: Cadeau = { template: "cadeau", titel: "Cadeau", intro: "Tik", cadeau: { emoji: "🧃", naam: "Geheim cadeau", beschrijving: "Lekker" } };
const quiz: Spel = {
  template: "spel", titel: "Quiz", intro: "Win", beloning: "Gewonnen",
  vragen: [{ vraag: "Eén plus één?", opties: ["Twee", "Drie"], juisteAntwoord: 0 }],
};

describe("Cadeau met spelletje", () => {
  it("verbergt het cadeau tot het spelletje is gewonnen", () => {
    render(<CadeauSpelTemplate cadeau={cadeau} spel={quiz} />);
    expect(screen.queryByText("Geheim cadeau")).not.toBeInTheDocument();
    expect(screen.getByText("Een cadeau wacht op je")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Drie" }));
    fireEvent.click(screen.getByRole("button", { name: "Bekijk resultaat" }));
    expect(screen.queryByText("Geheim cadeau")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Opnieuw" }));
    fireEvent.click(screen.getByRole("button", { name: "Twee" }));
    fireEvent.click(screen.getByRole("button", { name: "Bekijk resultaat" }));
    expect(screen.getByText("Geheim cadeau")).toBeInTheDocument();
    expect(screen.getByText("Verdiend!")).toBeInTheDocument();
  });

  it("houdt het cadeau open als ze het spelletje nog eens speelt", () => {
    render(<CadeauSpelTemplate cadeau={cadeau} spel={quiz} />);
    fireEvent.click(screen.getByRole("button", { name: "Twee" }));
    fireEvent.click(screen.getByRole("button", { name: "Bekijk resultaat" }));
    expect(screen.getByText("Geheim cadeau")).toBeInTheDocument();
  });

  it("koppelt elk spelletje aan een echt cadeau in de kalender", () => {
    for (const [dag, spel] of Object.entries(spelletjes)) {
      expect(kalender[Number(dag)]?.template, `dag ${dag} moet een cadeau zijn`).toBe("cadeau");
      expect(spel).toBeDefined();
    }
  });

  it("heeft alleen oplosbare doolhoven", () => {
    for (const spel of Object.values(spelletjes)) {
      if (spel?.template === "doolhof") expect(doolhofOplosbaar(spel.raster)).toBe(true);
    }
  });
});

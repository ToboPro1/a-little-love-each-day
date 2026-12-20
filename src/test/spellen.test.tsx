import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  LEEG_BORD,
  beweeg,
  doolhofOplosbaar,
  parseDoolhof,
  tiboZet,
  winnaarVan,
  type Vak,
} from "@/components/advent/game-logic";
import { vind } from "./vind";
import type { BoterKaasEnEieren, Doolhof, JijOfIk } from "@/content/types";
import { KiesDeurTemplate } from "@/components/advent/KiesDeurTemplate";
import { DoolhofTemplate } from "@/components/advent/DoolhofTemplate";
import { BoterKaasEnEierenTemplate } from "@/components/advent/BoterKaasEnEierenTemplate";
import { JijOfIkTemplate } from "@/components/advent/JijOfIkTemplate";

afterEach(cleanup);

describe("Kies een deur", () => {
  it("reveals only the chosen door and points at the configured gift", () => {
    const inhoud = vind("deuren");
    if (inhoud?.template !== "deuren") throw Error("Missing doors");
    const cadeau = inhoud.deuren[inhoud.juisteDeur];
    if (!cadeau) throw Error("Gift door is out of range");

    render(<KiesDeurTemplate inhoud={inhoud} />);
    expect(screen.getByRole("status")).toHaveTextContent(`0 van ${inhoud.deuren.length} deuren geopend`);

    fireEvent.click(screen.getByRole("button", { name: `Deur ${inhoud.juisteDeur + 1}, nog gesloten. Open deze deur.` }));
    expect(screen.getByRole("status")).toHaveTextContent(`1 van ${inhoud.deuren.length} deuren geopend`);
    expect(screen.getByText(cadeau.beschrijving)).toBeInTheDocument();
    expect(screen.getByText("Dit was jouw cadeautje! ♥")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Deur 1, nog gesloten. Open deze deur." }));
    expect(screen.getByRole("status")).toHaveTextContent(`2 van ${inhoud.deuren.length} deuren geopend`);

    fireEvent.click(screen.getByRole("button", { name: "Doe alle deuren weer dicht" }));
    expect(screen.getByRole("status")).toHaveTextContent(`0 van ${inhoud.deuren.length} deuren geopend`);
    expect(screen.queryByText(cadeau.beschrijving)).not.toBeInTheDocument();
  });
});

describe("Doolhof", () => {
  it("blocks moves into walls and off the grid", () => {
    const veld = parseDoolhof(["S#E"]);
    expect(veld.start).toEqual({ x: 0, y: 0 });
    expect(veld.einde).toEqual({ x: 2, y: 0 });
    expect(beweeg(veld.start, 1, 0, veld)).toEqual({ x: 0, y: 0 });
    expect(beweeg(veld.start, 0, 1, veld)).toEqual({ x: 0, y: 0 });
    expect(beweeg(veld.start, -1, 0, veld)).toEqual({ x: 0, y: 0 });
  });

  it("only calls a maze solvable when the heart can reach the gift", () => {
    expect(doolhofOplosbaar(["S#E"])).toBe(false);
    expect(doolhofOplosbaar(["S.E"])).toBe(true);
    const dag = vind("doolhof");
    if (dag?.template !== "doolhof") throw Error("Missing maze");
    expect(dag.raster.join("").split("").filter(teken => teken === "S")).toHaveLength(1);
    expect(dag.raster.join("").split("").filter(teken => teken === "E")).toHaveLength(1);
    expect(doolhofOplosbaar(dag.raster)).toBe(true);
  });

  it("counts steps, rewards on arrival and resets on a new run", () => {
    const inhoud: Doolhof = {
      template: "doolhof",
      titel: "Doolhof",
      intro: "Loop naar het cadeautje",
      raster: ["S.E"],
      winnaar: "Aankomst!",
    };
    render(<DoolhofTemplate inhoud={inhoud} />);
    expect(screen.getByRole("status")).toHaveTextContent("rij 1, kolom 1 · 0 stappen");

    fireEvent.click(screen.getByRole("button", { name: "Een stap naar rechts" }));
    expect(screen.getByRole("status")).toHaveTextContent("kolom 2 · 1 stap");
    expect(screen.queryByText(inhoud.winnaar)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Een stap naar rechts" }));
    expect(screen.getByRole("status")).toHaveTextContent(inhoud.winnaar);
    expect(screen.getByRole("button", { name: "Een stap naar rechts" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Loop nog een keer" }));
    expect(screen.getByRole("status")).toHaveTextContent("rij 1, kolom 1 · 0 stappen");
    expect(screen.getByRole("button", { name: "Een stap naar rechts" })).toBeEnabled();
  });
});

describe("Boter-kaas-en-eieren", () => {
  it("lets Tibo win when he can and block when you are one away", () => {
    const dreigingVanJou: Vak[] = ["jou", "jou", null, "tibo", null, null, null, null, null];
    expect(tiboZet(dreigingVanJou)).toBe(2);
    const dreigingVanTibo: Vak[] = ["tibo", "tibo", null, "jou", null, null, null, null, null];
    expect(tiboZet(dreigingVanTibo)).toBe(2);
    expect(tiboZet(LEEG_BORD)).toBe(4);
    expect(tiboZet(["jou", "tibo", "jou", "jou", "tibo", "tibo", "tibo", "jou", "jou"])).toBe(-1);
  });

  it("reports a winner only on a real line and a draw on a full board", () => {
    expect(winnaarVan(LEEG_BORD)).toBeNull();
    expect(winnaarVan(["jou", "jou", "jou", null, null, null, null, null, null])).toBe("jou");
    expect(winnaarVan(["tibo", null, null, null, "tibo", null, null, null, "tibo"])).toBe("tibo");
    expect(winnaarVan(["jou", "tibo", "jou", "jou", "tibo", "tibo", "tibo", "jou", "jou"])).toBe("gelijk");
  });

  it("answers every move, ignores filled cells and clears on a new game", () => {
    const inhoud: BoterKaasEnEieren = { template: "boterkaaseneieren", titel: "Boter-kaas-en-eieren", intro: "Jij speelt ♥, ik speel ✦.", jouWint: "Jij wint!", tiboWint: "Ik win.", gelijk: "Gelijkspel." };
    render(<BoterKaasEnEierenTemplate inhoud={inhoud} />);
    expect(screen.getByRole("status")).toHaveTextContent("Jij bent aan zet");

    fireEvent.click(screen.getByRole("button", { name: "Vak 1: leeg" }));
    expect(screen.getByRole("button", { name: "Vak 1: jouw hartje" })).toBeDisabled();
    expect(screen.getAllByRole("button", { name: /van Tibo$/ })).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Vak 1: jouw hartje" }));
    expect(screen.getAllByRole("button", { name: /van Tibo$/ })).toHaveLength(1);

    for (let i = 0; i < 9 && !/win|Gelijkspel/.test(screen.getByRole("status").textContent ?? ""); i++) {
      const leeg = screen.queryAllByRole("button", { name: /leeg$/ });
      const volgende = leeg[0];
      if (!volgende) break;
      fireEvent.click(volgende);
    }
    expect(screen.getByRole("status")).toHaveTextContent(/win|Gelijkspel/);

    fireEvent.click(screen.getByRole("button", { name: "Speel nog een potje" }));
    expect(screen.getByRole("status")).toHaveTextContent("Jij bent aan zet");
    expect(screen.queryAllByRole("button", { name: /leeg$/ })).toHaveLength(9);
  });
});

describe("Jij of ik", () => {
  it("walks through every statement, tallies the answers and can start over", () => {
    const inhoud: JijOfIk = { template: "jijofik", titel: "Jij of ik?", intro: "Eerlijk zijn.", stellingen: ["Wie slaapt het lekkerst uit?", "Wie kookt het best?", "Wie is het vaakst te laat?"], afsluiting: "Samen zijn we het beste team." };
    render(<JijOfIkTemplate inhoud={inhoud} />);
    expect(screen.getByRole("status")).toHaveTextContent(`Stelling 1 van ${inhoud.stellingen.length}`);

    fireEvent.click(screen.getByRole("button", { name: "Jij ♥" }));
    expect(screen.getByRole("status")).toHaveTextContent(`Stelling 2 van ${inhoud.stellingen.length}`);
    fireEvent.click(screen.getByRole("button", { name: "Een antwoord terugdraaien" }));
    expect(screen.getByRole("status")).toHaveTextContent(`Stelling 1 van ${inhoud.stellingen.length}`);

    for (let i = 0; i < inhoud.stellingen.length; i++) {
      fireEvent.click(screen.getByRole("button", { name: i % 2 === 0 ? "Jij ♥" : "Ik ✦" }));
    }
    const jou = Math.ceil(inhoud.stellingen.length / 2);
    expect(screen.getByRole("status")).toHaveTextContent(`${jou} × jij · ${inhoud.stellingen.length - jou} × ik`);
    expect(screen.getByText(inhoud.afsluiting)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Speel nog eens" }));
    expect(screen.getByRole("status")).toHaveTextContent(`Stelling 1 van ${inhoud.stellingen.length}`);
    expect(screen.queryByText(inhoud.afsluiting)).not.toBeInTheDocument();
  });
});

describe("Doolhof foto", () => {
  it("toont de foto pas na het bereiken van het einde", () => {
    const inhoud: Doolhof = { template: "doolhof", titel: "Mol", intro: "Wandel", raster: ["S.E"], winnaar: "Gevonden!", foto: "/fotos/dag-07.jpg", fotoBeschrijving: "Onze wandeling in Mol" };
    render(<DoolhofTemplate inhoud={inhoud} />);
    expect(screen.queryByAltText("Onze wandeling in Mol")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Een stap naar rechts" }));
    fireEvent.click(screen.getByRole("button", { name: "Een stap naar rechts" }));
    expect(screen.getByAltText("Onze wandeling in Mol")).toBeInTheDocument();
  });
});

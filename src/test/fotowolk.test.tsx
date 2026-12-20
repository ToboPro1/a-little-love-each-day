import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { maakWolk } from "@/components/advent/wolk-layout";
import { FotowolkTemplate } from "@/components/advent/FotowolkTemplate";
import type { Fotowolk } from "@/content/types";
import { vind } from "./vind";

afterEach(cleanup);

const voorbeeld: Fotowolk = { template: "fotowolk", titel: "Parijs", intro: "Kijk rond", map: "/fotos/parijs", aantal: 5, beschrijvingen: { 2: "De Eiffeltoren" } };

describe("Fotowolk", () => {
  it("plaatst alle foto's binnen de wereld, altijd op dezelfde plek", () => {
    const a = maakWolk(60); const b = maakWolk(60);
    expect(a.items).toHaveLength(60);
    expect(b).toEqual(a);
    for (const p of a.items) {
      expect(p.x).toBeGreaterThanOrEqual(0); expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.x + p.breedte).toBeLessThanOrEqual(a.wereld); expect(p.y + p.hoogte).toBeLessThanOrEqual(a.wereld);
    }
  });

  it("vergroot een foto, bladert door en sluit weer", () => {
    render(<FotowolkTemplate inhoud={voorbeeld} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Foto 2 vergroten: De Eiffeltoren" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Foto 2 van 5");
    expect(screen.getByAltText("De Eiffeltoren")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Volgende foto" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Foto 3 van 5");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("toont het vergrote scherm los van de wolk, bovenop alles", () => {
    const { container } = render(<FotowolkTemplate inhoud={voorbeeld} />);
    fireEvent.click(screen.getByRole("button", { name: "Foto 1 vergroten" }));
    const dialoog = screen.getByRole("dialog");
    expect(container.contains(dialoog)).toBe(false);
    expect(dialoog.parentElement).toBe(document.body);
    expect(dialoog.className).toContain("z-[1000]");
  });

  it("gaat rond van de eerste naar de laatste foto", () => {
    render(<FotowolkTemplate inhoud={voorbeeld} />);
    fireEvent.click(screen.getByRole("button", { name: "Foto 1 vergroten" }));
    fireEvent.click(screen.getByRole("button", { name: "Vorige foto" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Foto 5 van 5");
  });

  it("gebruikt een lijst met echte bestandsnamen (ook met spaties of hoofdletters)", () => {
    const inhoud: Fotowolk = { template: "fotowolk", titel: "Parijs", intro: "Kijk rond", map: "/fotos/parijs", bestanden: ["IMG_4611.JPEG", "Mijn foto.JPEG", "IMG_4613.JPEG"] };
    const { container } = render(<FotowolkTemplate inhoud={inhoud} />);
    const bronnen = Array.from(container.querySelectorAll("img")).map((i) => i.getAttribute("src"));
    expect(bronnen).toEqual(["/fotos/parijs/IMG_4611.JPEG", "/fotos/parijs/Mijn%20foto.JPEG", "/fotos/parijs/IMG_4613.JPEG"]);
    fireEvent.click(screen.getByRole("button", { name: "Foto 3 vergroten" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Foto 3 van 3");
  });

  it("toont kleine versies in de wolk en de grote foto bij vergroten", () => {
    const inhoud: Fotowolk = { template: "fotowolk", titel: "Parijs", intro: "Kijk rond", map: "/fotos/Parijs", miniaturen: "/fotos/Parijs/klein", bestanden: ["IMG_1.JPEG", "IMG_2.JPEG"] };
    const { container } = render(<FotowolkTemplate inhoud={inhoud} />);
    expect(Array.from(container.querySelectorAll("img")).map((i) => i.getAttribute("src"))).toEqual(["/fotos/Parijs/klein/IMG_1.JPEG", "/fotos/Parijs/klein/IMG_2.JPEG"]);
    fireEvent.click(screen.getByRole("button", { name: "Foto 1 vergroten" }));
    expect(screen.getByAltText("Foto 1")).toHaveAttribute("src", "/fotos/Parijs/IMG_1.JPEG");
  });

  it("valt terug op de grote foto als de kleine ontbreekt", () => {
    const inhoud: Fotowolk = { template: "fotowolk", titel: "Parijs", intro: "Kijk rond", map: "/fotos/Parijs", miniaturen: "/fotos/Parijs/klein", bestanden: ["IMG_1.JPEG"] };
    const { container } = render(<FotowolkTemplate inhoud={inhoud} />);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toHaveAttribute("src", "/fotos/Parijs/IMG_1.JPEG");
  });

  it("staat als dag in de kalender", () => {
    expect(vind("fotowolk")?.template).toBe("fotowolk");
  });
});

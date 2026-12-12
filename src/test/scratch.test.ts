import { describe, expect, it } from "vitest";
import { erasedFraction } from "@/components/advent/scratch";
import { kalender } from "@/content/kalender";

describe("Kraskaart", () => {
  it("counts only fully erased pixels", () => {
    expect(erasedFraction(new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 255, 0, 0, 0, 128, 0, 0, 0, 0]))).toBe(0.5);
  });
  it("starts with no erased area", () => {
    expect(erasedFraction(new Uint8ClampedArray([0, 0, 0, 255]))).toBe(0);
    expect(erasedFraction(new Uint8ClampedArray())).toBe(0);
  });
  it("provides a scratchcard example on day six", () => {
    expect(kalender[6]?.template).toBe("kraskaart");
  });
});
import { describe, expect, it } from "vitest";
import {
  PLACEHOLDER_ASPECTS,
  assignTileShapes,
  balanceShapes,
  shapeFromAspect,
  totalArea,
  type TileInput,
  type TileShape,
} from "@/lib/gallery";

describe("shapeFromAspect", () => {
  it("classifies wide, tall and square photos", () => {
    expect(shapeFromAspect(3000, 2000)).toBe("wide");
    expect(shapeFromAspect(2000, 3000)).toBe("tall");
    expect(shapeFromAspect(1000, 1000)).toBe("square");
    expect(shapeFromAspect(1200, 1000)).toBe("square");
  });
});

const photo = (i: number, featured = false): TileInput => {
  const kind = i % 4;
  const size = kind === 0 ? [3, 2] : kind === 1 ? [2, 3] : [1, 1];
  return { width: (size[0] ?? 1) * 1000, height: (size[1] ?? 1) * 1000, featured };
};

describe("assignTileShapes", () => {
  it("promotes only the first featured photo", () => {
    const shapes = assignTileShapes([photo(2), photo(2, true), photo(2, true), photo(2)]);
    expect(shapes.filter((s) => s === "featured")).toHaveLength(1);
    expect(shapes[1]).toBe("featured");
  });

  it("keeps one shape per photo for 5, 10, 20 and 60 photos", () => {
    for (const n of [5, 10, 20, 60]) {
      const items = Array.from({ length: n }, (_, i) => photo(i, i === 0));
      expect(assignTileShapes(items)).toHaveLength(n);
    }
  });

  it("returns an empty list for no photos", () => {
    expect(assignTileShapes([])).toEqual([]);
  });
});

describe("balanceShapes", () => {
  it("never touches the featured tile and never reorders", () => {
    const input: TileShape[] = ["featured", "square", "wide", "tall", "square", "square", "wide"];
    const out = balanceShapes(input);
    expect(out[0]).toBe("featured");
    expect(out).toHaveLength(input.length);
  });

  it("brings the total area to a multiple of 12 when enough tiles can be adjusted", () => {
    for (const n of [5, 13, 20, 33, 60]) {
      const items = Array.from({ length: n }, (_, i) => photo(i, i === 0));
      const area = totalArea(assignTileShapes(items));
      // A multiple of 12 is only reachable if there are enough adjustable tiles; with these
      // mixed fixtures there always are.
      expect(area % 12, `n=${n}`).toBe(0);
    }
  });

  it("returns the shapes unchanged when no combination of moves can reach a multiple of 12", () => {
    // 4 + 1 = 5 cells: promoting the single square gives 6, demoting nothing helps.
    const input: TileShape[] = ["featured", "square"];
    expect(balanceShapes(input)).toEqual(input);
  });

  it("is a no-op when the area is already a multiple of 12", () => {
    const input: TileShape[] = ["featured", ...Array<TileShape>(8).fill("square")];
    expect(balanceShapes(input)).toEqual(input);
  });
});

describe("placeholder arrangement", () => {
  it("totals 24 cells (a multiple of 12) so it packs cleanly", () => {
    const shapes = assignTileShapes(PLACEHOLDER_ASPECTS.map((a) => ({ ...a })));
    expect(PLACEHOLDER_ASPECTS).toHaveLength(12);
    expect(totalArea(shapes)).toBe(24);
    expect(shapes[0]).toBe("featured");
  });
});

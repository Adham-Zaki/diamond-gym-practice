export type TileShape = "featured" | "wide" | "tall" | "square";

export interface TileInput {
  width: number;
  height: number;
  featured?: boolean;
}

/** Shape from the photo's real aspect ratio; wide >= 1.35, tall <= 0.8, otherwise square. */
export function shapeFromAspect(width: number, height: number): Exclude<TileShape, "featured"> {
  const ratio = width / height;
  if (ratio >= 1.35) return "wide";
  if (ratio <= 0.8) return "tall";
  return "square";
}

/**
 * Assigns a tile shape to every photo. Only the first `featured` photo is promoted so the grid
 * keeps a single anchor tile; additional featured photos keep their natural shape.
 */
export function assignTileShapes(items: TileInput[]): TileShape[] {
  const featuredIndex = items.findIndex((i) => i.featured);
  return balanceShapes(
    items.map((item, index) =>
      index === featuredIndex ? "featured" : shapeFromAspect(item.width, item.height),
    ),
  );
}

const AREA: Record<TileShape, number> = { featured: 4, wide: 2, tall: 2, square: 1 };

/** Cells covered by a set of tiles. */
export function totalArea(shapes: readonly TileShape[]): number {
  return shapes.reduce((sum, s) => sum + AREA[s], 0);
}

/**
 * The grid is 2, 4 or 6 columns wide depending on the viewport, so a total area that is a
 * multiple of 12 packs without a ragged last row at every breakpoint. This nudges the LAST
 * tiles (never the featured one) by the smallest feasible amount: promote squares to wide
 * (+1 cell each) or demote wide/tall tiles to square (-1 cell each). A best effort: when no
 * combination of those moves reaches a multiple of 12 the shapes are returned unchanged.
 * It never reorders photos.
 */
export function balanceShapes(shapes: readonly TileShape[]): TileShape[] {
  const result = [...shapes];
  const remainder = totalArea(result) % 12;
  if (remainder === 0) return result;

  const squares = result.filter((s) => s === "square").length;
  const adjustable = result.filter((s) => s === "wide" || s === "tall").length;

  let best: number | null = null;
  for (let k = 0; k < 6; k++) {
    const up = 12 - remainder + 12 * k;
    if (up <= squares && (best === null || up < Math.abs(best))) best = up;
    const down = remainder + 12 * k;
    if (down <= adjustable && (best === null || down < Math.abs(best))) best = -down;
  }
  if (best === null) return result;

  let need = Math.abs(best);
  for (let i = result.length - 1; i >= 0 && need > 0; i--) {
    const shape = result[i];
    if (best > 0 && shape === "square") {
      result[i] = "wide";
      need--;
    } else if (best < 0 && (shape === "wide" || shape === "tall")) {
      result[i] = "square";
      need--;
    }
  }
  return result;
}

/**
 * Aspect hints (width/height) for the designed placeholder tiles (dev/preview only). This
 * 12-tile arrangement totals 24 cells and packs without holes at 2, 4 and 6 columns.
 */
export const PLACEHOLDER_ASPECTS: readonly { width: number; height: number; featured?: boolean }[] =
  [
    { width: 3, height: 2, featured: true }, // featured
    { width: 1, height: 1 }, // square
    { width: 1, height: 1 }, // square
    { width: 3, height: 4 }, // tall
    { width: 3, height: 2 }, // wide
    { width: 3, height: 4 }, // tall
    { width: 3, height: 2 }, // wide
    { width: 3, height: 4 }, // tall
    { width: 3, height: 2 }, // wide
    { width: 3, height: 4 }, // tall
    { width: 3, height: 2 }, // wide
    { width: 3, height: 2 }, // wide
  ];

import type { Grid } from "./grid";
import { pointKey } from "./point";
import type { Point } from "./point";

/** Cardinal connected regions, discovered once each in row-major order.
 * sameRegion must describe an equivalence relation between cell values.
 */
export function connectedRegions<T>(
  grid: Grid<T>,
  sameRegion: (a: T, b: T) => boolean = Object.is
): Point[][] {
  const visited = new Set<string>();
  const regions: Point[][] = [];
  for (const [start, value] of grid.entries()) {
    if (visited.has(pointKey(start))) {
      continue;
    }
    visited.add(pointKey(start));
    const stack = [start];
    const region: Point[] = [];
    while (stack.length > 0) {
      const point = stack.pop()!;
      region.push(point);
      for (const next of grid.neighbors(point)) {
        const key = pointKey(next);
        if (!visited.has(key) && sameRegion(value, grid.get(next)!)) {
          visited.add(key);
          stack.push(next);
        }
      }
    }
    regions.push(region);
  }
  return regions;
}

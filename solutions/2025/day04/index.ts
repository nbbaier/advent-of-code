import { defineSolution } from "@nbbaier/rudolph";

import { Grid } from "@/utils";
import type { Point } from "@/utils";

function getRemovableRolls(grid: Grid): Point[] {
  return [...grid.entries()]
    .filter(
      ([point, value]) =>
        value !== "." &&
        grid.neighbors(point, true).filter((p) => grid.get(p) !== ".").length <
          4
    )
    .map(([point]) => point);
}
function p1(input: string): number {
  return getRemovableRolls(Grid.fromInput(input)).length;
}
function p2(input: string): number {
  const grid = Grid.fromInput(input);
  let totalRemoved = 0;
  let removable = getRemovableRolls(grid);
  while (removable.length > 0) {
    totalRemoved += removable.length;
    for (const point of removable) {
      grid.set(point, ".");
    }
    removable = getRemovableRolls(grid);
  }
  return totalRemoved;
}
export default defineSolution({ p1, p2 });

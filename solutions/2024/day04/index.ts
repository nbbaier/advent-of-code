import { defineSolution } from "@nbbaier/rudolph";

import { CARDINALS, DIAGONALS, Grid, move } from "@/utils";
import type { Direction, Point } from "@/utils";

function checkXMAS(grid: Grid, start: Point, direction: Direction): boolean {
  return [..."XMAS"].every(
    (char, index) => grid.get(move(start, direction, index)) === char
  );
}
function checkCorners(grid: Grid, start: Point): boolean {
  const diagonals = [
    [DIAGONALS.ur, DIAGONALS.dl],
    [DIAGONALS.ul, DIAGONALS.dr],
  ];
  return diagonals.every(([a, b]) =>
    ["MS", "SM"].includes(
      `${grid.get(move(start, a))}${grid.get(move(start, b))}`
    )
  );
}
function p1(input: string): number {
  const grid = Grid.fromInput(input);
  const directions = [...Object.values(CARDINALS), ...Object.values(DIAGONALS)];
  let total = 0;
  for (const start of grid.findAll("X")) {
    for (const direction of directions) {
      total += Number(checkXMAS(grid, start, direction));
    }
  }
  return total;
}
function p2(input: string): number {
  const grid = Grid.fromInput(input);
  return grid.findAll("A").filter((start) => checkCorners(grid, start)).length;
}
export default defineSolution({ p1, p2 });

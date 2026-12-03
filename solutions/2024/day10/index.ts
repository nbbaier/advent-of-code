import { charGrid, defineSolution } from "@nbbaier/rudolph";

import { countPaths, Grid, pointKey, reachable } from "@/utils";
import type { Point } from "@/utils";

function solve(input: string, countAllPaths: boolean): number {
  const grid = new Grid(charGrid(input).map((row) => row.map(Number)));
  const next = (point: Point) =>
    grid.neighbors(point).filter((p) => grid.get(p) === grid.get(point)! + 1);
  const isEnd = (point: Point) => grid.get(point) === 9;
  let total = 0;
  for (const start of grid.findAll(0)) {
    total += countAllPaths
      ? countPaths(start, next, isEnd, pointKey)
      : [...reachable(start, next, pointKey)].filter(isEnd).length;
  }
  return total;
}
export default defineSolution({
  p1: (input) => solve(input, false),
  p2: (input) => solve(input, true),
});

import { defineSolution, lines } from "@nbbaier/rudolph";

import type { Point } from "@/utils";
import { findShortestGridPath, Grid, parsePointKey, pointKey } from "@/utils";

function p1(input: string): number | string {
  const bytes = lines(input).flatMap((line) => parsePointKey(line));
  const grid = Grid.fromDimensions(71, 71, () => ".");

  for (const byte of bytes.slice(0, 1024)) {
    grid.set(byte, "#");
  }

  const start = { x: 0, y: 0 };
  const end = { x: grid.cols - 1, y: grid.rows - 1 };
  const canEnter = (point: Point) => grid.get(point) !== "#";
  const path = findShortestGridPath(grid, start, end, canEnter);

  return path ? path.length - 1 : 0;
}

function p2(input: string): number | string {
  const bytes = lines(input).flatMap((line) => parsePointKey(line));
  const grid = Grid.fromDimensions(71, 71, () => ".");
  const start = { x: 0, y: 0 };
  const end = { x: grid.cols - 1, y: grid.rows - 1 };
  const canEnter = (point: Point) => grid.get(point) !== "#";

  for (const byte of bytes) {
    grid.set(byte, "#");
    const path = findShortestGridPath(grid, start, end, canEnter);
    if (!path) {
      return pointKey(byte);
    }
  }

  return pointKey(bytes.at(-1)!);
}

export default defineSolution({ p1, p2 });

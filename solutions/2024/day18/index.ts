import { defineSolution, lines } from "@nbbaier/rudolph";

import { Grid, parsePointKey } from "@/utils";
import type { Point } from "@/utils";

export function findShortestGridPath<T>(
  grid: Grid<T>,
  start: Point,
  end: Point,
  canEnter: (point: Point) => boolean = () => true
): Point[] | null {
  const { rows, cols } = grid;

  if (!grid.inBounds(start) || !grid.inBounds(end)) {
    return null;
  }

  const parent = new Int32Array(rows * cols).fill(-1);
  const toIndex = (point: Point) => point.y * cols + point.x;
  const toPoint = (idx: number): Point => ({
    x: idx % cols,
    y: Math.floor(idx / cols),
  });

  const startIdx = toIndex(start);
  const endIdx = toIndex(end);

  const queue: number[] = [startIdx];
  parent[startIdx] = startIdx;

  let head = 0;
  while (head < queue.length) {
    const currentIdx = queue[head++];

    if (currentIdx === endIdx) {
      const path: Point[] = [];
      let curr = endIdx;
      while (curr !== startIdx) {
        path.push(toPoint(curr));
        curr = parent[curr];
      }
      path.push(start);
      return path.reverse();
    }

    for (const next of grid.neighbors(toPoint(currentIdx))) {
      if (!canEnter(next)) {
        continue;
      }
      const nextIdx = toIndex(next);
      if (parent[nextIdx] === -1) {
        parent[nextIdx] = currentIdx;
        queue.push(nextIdx);
      }
    }
  }

  return null;
}

function solve(
  input: string,
  gridSize: number,
  limit: number
): number | string {
  const bytes = lines(input).flatMap((line) => parsePointKey(line));
  const grid = Grid.fromDimensions(gridSize, gridSize, () => ".");

  for (const byte of bytes.slice(0, limit)) {
    console.log(byte);
    grid.set(byte, "#");
  }

  const start = { x: 0, y: 0 };
  const end = { x: grid.cols - 1, y: grid.rows - 1 };
  const canEnter = (point: Point) => grid.get(point) !== "#";
  const path = findShortestGridPath(grid, start, end, canEnter);

  return path ? path.length - 1 : 0;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({
  p1: (input: string) => solve(input, 71, 1024),
  p2,
});

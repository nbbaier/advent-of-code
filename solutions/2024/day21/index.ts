import { defineSolution, lines } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { checkOutOfBounds, createGrid, getNeighbors } from "@/utils";

const _numPad = createGrid("789\n456\n123\n.0A", (cell) => cell !== ".");
const _dirPad = createGrid(".^A\n<v>", (cell) => cell !== ".");

function p1(input: string): number | string {
  const codes = lines(input);

  return codes[0];
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

function _findPaths(
  start: Point,
  end: Point,
  rows: number,
  cols: number
): Point[][] {
  const paths: Point[][] = [];
  const visited = new Set<string>();

  function dfs(current: Point, path: Point[]) {
    const key = JSON.stringify(current);

    if (current.x === end.x && current.y === end.y) {
      paths.push([...path]);
      return;
    }

    visited.add(key);

    const neighbors = getNeighbors(current).filter(
      (p) =>
        !checkOutOfBounds(p.x, p.y, rows, cols) &&
        !visited.has(JSON.stringify(p))
    );

    for (const next of neighbors) {
      path.push(next);
      dfs(next, path);
      path.pop();
    }

    visited.delete(key);
  }

  dfs(start, [start]);

  return paths;
}

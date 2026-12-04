import type { Grid } from "./grid";
import type { Point } from "./point";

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

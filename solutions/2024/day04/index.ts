import { charGrid, defineSolution } from "@nbbaier/rudolph";

import type { Direction, Point } from "@/types";
import { Grid, pointToString, stringToPoint } from "@/utils";

const directions = {
  r: { dx: 1, dy: 0 }, // right
  l: { dx: -1, dy: 0 }, // left
  d: { dx: 0, dy: 1 }, // down
  u: { dx: 0, dy: -1 }, // up
  ur: { dx: 1, dy: -1 }, // up-right
  dl: { dx: -1, dy: 1 }, // down-left
  dr: { dx: 1, dy: 1 }, // down-right
  ul: { dx: -1, dy: -1 }, // up-left
};

export function checkXMAS(grid: Grid, start: Point, dir: Direction): boolean {
  const target = "XMAS";

  const end = { x: start.x + dir.dx, y: start.y + dir.dy };
  const endKey = pointToString(end);
  if (grid.checkOutOfBounds(endKey)) {
    return false;
  }
  for (let i = 0; i < target.length; i++) {
    const current = { x: start.x + dir.dx * i, y: start.y + dir.dy * i };
    const currentKey = pointToString(current);
    if (grid.checkOutOfBounds(currentKey)) {
      return false;
    }
    if (grid.getPointValue(currentKey) !== target[i]) {
      return false;
    }
  }

  return true;
}

export function checkCorners(grid: Grid, start: Point): boolean {
  const corners = Object.fromEntries(
    Object.entries(directions).filter(([k, _v]) => k.length === 2)
  );

  for (const corner of Object.entries(corners)) {
    const end = { x: start.x + corner[1].dx, y: start.y + corner[1].dy };
    const endKey = pointToString(end);
    if (grid.checkOutOfBounds(endKey)) {
      return false;
    }
  }

  const ur: Point = { x: start.x + corners.ur.dx, y: start.y + corners.ur.dy };
  const ul: Point = { x: start.x + corners.ul.dx, y: start.y + corners.ul.dy };
  const dr: Point = { x: start.x + corners.dr.dx, y: start.y + corners.dr.dy };
  const dl: Point = { x: start.x + corners.dl.dx, y: start.y + corners.dl.dy };

  const lrDiag = `${grid.getPointValue(ur)}${grid.getPointValue(dl)}`;
  const rlDiag = `${grid.getPointValue(ul)}${grid.getPointValue(dr)}`;

  return ["MS", "SM"].includes(lrDiag) && ["MS", "SM"].includes(rlDiag);
}

function p1(input: string): number | string {
  const grid = new Grid(input);

  let xmasCount = 0;

  for (const point of grid.points.keys()) {
    for (const dir of Object.values(directions)) {
      if (checkXMAS(grid, stringToPoint(point), dir)) {
        xmasCount += 1;
      }
    }
  }

  return xmasCount;
}

function p2(input: string): number | string {
  const grid = new Grid(input);

  let xmasCount = 0;

  for (const point of grid.points.keys()) {
    if (grid.getPointValue(point) === "A") {
      xmasCount += checkCorners(grid, stringToPoint(point)) ? 1 : 0;
    }
  }

  return xmasCount;
}

export default defineSolution({ p1, p2 });

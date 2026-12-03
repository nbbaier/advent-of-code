import { defineSolution, charGrid } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { Grid } from "@/utils/grid";

function stringToPoint(key: string): Point {
  return { x: Number(key.split(",")[0]), y: Number(key.split(",")[1]) };
}

function p1(input: string): number | string {
  const grid = new Grid(input);
  const trees = grid.getPointsWithValue("#");
  let squareCount = 0;
  for (const tree of trees) {
    for (let i = 1; i < grid.rows && i < grid.cols; i++) {
      const topLeft = stringToPoint(tree);
      const topRight = { x: topLeft.x + i, y: topLeft.y };
      const bottomLeft = { x: topLeft.x, y: topLeft.y + i };
      const bottomRight = { x: topLeft.x + i, y: topLeft.y + i };

      if (
        grid.getPointValue(topRight) === "#" &&
        grid.getPointValue(bottomLeft) === "#" &&
        grid.getPointValue(bottomRight) === "#"
      ) {
        squareCount++;
      }
    }
  }
  console.log(grid.data, squareCount);

  return squareCount;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

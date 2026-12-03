import { defineSolution } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { Grid, pairs } from "@/utils";

function getGridAlignedSquares(tree: Point, grid: Grid) {
  const squares: Record<string, Point>[] = [];
  for (let i = 1; i < grid.rows && i < grid.cols; i++) {
    const topLeft = tree;
    const topRight = { x: topLeft.x + i, y: topLeft.y };
    const bottomLeft = { x: topLeft.x, y: topLeft.y + i };
    const bottomRight = { x: topLeft.x + i, y: topLeft.y + i };

    if (
      grid.get(topRight) === "#" &&
      grid.get(bottomLeft) === "#" &&
      grid.get(bottomRight) === "#"
    ) {
      squares.push({ topLeft, topRight, bottomLeft, bottomRight });
    }
  }
  return squares;
}

function p1(input: string): number | string {
  const grid = Grid.fromInput(input);
  const trees = grid.findAll("#");
  let squareCount = 0;
  for (const tree of trees) {
    const squares = getGridAlignedSquares(tree, grid);
    squareCount += squares.length;
  }

  return squareCount;
}

function getRotatedSquares(A: Point, B: Point, grid: Grid) {
  const squares: Record<string, Point>[] = [];
  const vec = { x: B.y - A.y, y: -(B.x - A.x) };

  const perpSideOne = [
    { x: A.x + vec.x, y: A.y + vec.y },
    { x: B.x + vec.x, y: B.y + vec.y },
  ];
  const perpSideTwo = [
    { x: A.x - vec.x, y: A.y - vec.y },
    { x: B.x - vec.x, y: B.y - vec.y },
  ];

  for (const side of [perpSideOne, perpSideTwo]) {
    if (grid.get(side[0]) === "#" && grid.get(side[1]) === "#") {
      squares.push({ A, B, C: side[0], D: side[1] });
    }
  }

  return squares;
}

function p2(input: string): number | string {
  const grid = Grid.fromInput(input);
  const trees = grid.findAll("#");
  const pointPairs = [...pairs(trees)];

  let squareCount = 0;

  for (const pair of pointPairs) {
    const A = pair[0];
    const B = pair[1];

    const squares = getRotatedSquares(A, B, grid);
    squareCount += squares.length;
  }

  return squareCount / 4;
}

export default defineSolution({ p1, p2 });

import { defineSolution, lines } from "@nbbaier/rudolph";

import { Grid, pointKey } from "@/utils";
import type { Point } from "@/utils";

type Orientation = (r: number, c: number, max: number) => [number, number];

function parse(input: string): [number, number][] {
  const pairs: [number, number][] = [];
  for (const line of lines(input)) {
    const [from, to] = line.split("-");
    for (const n of to.split(",")) {
      pairs.push([Number.parseInt(from, 10), Number.parseInt(n, 10)]);
    }
  }
  return pairs;
}

function addNeighbor(
  from: number,
  to: number,
  map: Map<number, number[]>
): void {
  const neighbors = map.get(from);

  if (neighbors === undefined) {
    map.set(from, [to]);
  } else {
    neighbors.push(to);
  }
}

function placeLights(side: number, adj: Map<number, number[]>): Grid<number> {
  const grid = Grid.fromDimensions(side, side, () => 0);
  const placed = new Set<number>();
  const topLeft = [...adj.entries()].find(
    ([_, neighbors]) => neighbors.length === 2
  );

  if (topLeft === undefined) {
    throw new Error("No top left found");
  }

  grid.set({ x: 0, y: 0 }, topLeft[0]);
  placed.add(topLeft[0]);

  for (let x = 1; x < side; x++) {
    const prevLight = grid.get({ x: x - 1, y: 0 });

    if (prevLight === undefined) {
      throw new Error("No prevLight found");
    }

    const nextLight = adj
      .get(prevLight)
      ?.find((l) => !placed.has(l) && adj.get(l)!.length <= 3);

    grid.set({ x, y: 0 }, nextLight!);
    placed.add(nextLight!);
  }

  for (let y = 1; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const aboveLight = grid.get({ x, y: y - 1 });

      if (aboveLight === undefined) {
        throw new Error("No aboveLight found");
      }

      const belowLight = adj.get(aboveLight)?.find((l) => !placed.has(l));

      grid.set({ x, y }, belowLight!);
      placed.add(belowLight!);
    }
  }

  return grid;
}

function reflect<T>(grid: Grid<T>): Grid<T> {
  const { cols, rows } = grid;
  const newGrid = Grid.fromDimensions(rows, cols, () => undefined as T);
  for (const point of grid.getPoints()) {
    newGrid.set(
      { x: Math.abs(cols - point.x - 1), y: Math.abs(rows - point.y - 1) },
      grid.get(point)!
    );
  }
  return newGrid;
}

function p1(input: string): number | string {
  const instructions = parse(input);
  const adj = new Map<number, number[]>();

  for (const [from, to] of instructions) {
    addNeighbor(from, to, adj);
    addNeighbor(to, from, adj);
  }

  const side = Math.sqrt([...adj.keys()].length);
  const grid = reflect(placeLights(side, adj));

  return grid.get({ x: Math.floor(side / 2), y: Math.floor(side / 2) })!;
}

function generateOrientations<T>(
  max: number,
  grid: Grid<T>,
  orientation: Orientation
) {
  const newGrids: T[][] = [];

  const { rows, cols } = grid;
  const cells = grid.getCells();

  const newGrid = Grid.fromDimensions(rows, cols, () => undefined as T);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const [r, c] = orientation(row, col, max);
      const value = cells[row][col];
      newGrid.set({ x: c, y: r }, value);
    }
  }
  return newGrid;
}

function p2(input: string): number | string {
  const instructions = parse(input);
  const adj = new Map<number, number[]>();

  for (const [from, to] of instructions) {
    addNeighbor(from, to, adj);
    addNeighbor(to, from, adj);
  }

  const orientations: Orientation[] = [
    (r: number, c: number, max: number) => [r, c],
    (r: number, c: number, max: number) => [r, max - c],
    (r: number, c: number, max: number) => [max - r, c],
    (r: number, c: number, max: number) => [max - r, max - c],
    (r: number, c: number, max: number) => [c, r],
    (r: number, c: number, max: number) => [c, max - r],
    (r: number, c: number, max: number) => [max - c, r],
    (r: number, c: number, max: number) => [max - c, max - r],
  ];

  const side = Math.sqrt([...adj.keys()].length);
  const grid = reflect(placeLights(side, adj));
  const targetValue = 2026;
  const targets: Record<number, Point> = {
    1: { x: 47, y: 30 },
    2: { x: 29, y: 59 },
    3: { x: 56, y: 35 },
  };

  let targetCoordinates: Point = { x: 0, y: 0 };

  for (const orientation of orientations) {
    const newGrid = generateOrientations(side - 1, grid, orientation);

    const { x: x1, y: y1 } = targets[1];
    const { x: x2, y: y2 } = targets[2];
    const { x: x3, y: y3 } = targets[3];

    const lightOne = newGrid.findAll((c) => c === 1)[0];
    const lightTwo = newGrid.findAll((c) => c === 2)[0];
    const lightThree = newGrid.findAll((c) => c === 3)[0];
    const targetLight = newGrid.findAll((c) => c === targetValue)[0];

    const offsetX = x1 - lightOne.y;
    const offsetY = y1 - lightOne.x;

    if (
      lightTwo.y + offsetX === x2 &&
      lightTwo.x + offsetY === y2 &&
      lightThree.y + offsetX === x3 &&
      lightThree.x + offsetY === y3
    ) {
      const targetX = targetLight.y + offsetX;
      const targetY = targetLight.x + offsetY;

      targetCoordinates = { x: targetX, y: targetY };
      break;
    }
  }

  return pointKey(targetCoordinates);
}

export default defineSolution({ p1, p2 });

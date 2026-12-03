import { defineSolution } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { Grid, pointKey, pairs } from "@/utils";

function groupAntennae(grid: Grid): Point[][] {
  const groups = new Map<string, Point[]>();
  for (const [point, value] of grid.entries()) {
    if (value === "." || value === "#") {
      continue;
    }
    const group = groups.get(value) ?? [];
    group.push(point);
    groups.set(value, group);
  }
  return [...groups.values()];
}

function findAntinodes(a1: Point, a2: Point): Point[] {
  const dx = a2.x - a1.x;
  const dy = a2.y - a1.y;

  const antinode1 = {
    x: Math.round(a2.x + dx),
    y: Math.round(a2.y + dy),
  };

  const antinode2 = {
    x: Math.round(a1.x - dx),
    y: Math.round(a1.y - dy),
  };

  return [antinode1, antinode2];
}

function p1(input: string): string | number {
  const grid = Grid.fromInput(input);

  const antennae = groupAntennae(grid);

  const antinodeSet = new Set<string>();

  for (const freqArray of antennae) {
    const pointPairs = pairs(freqArray);

    for (const pair of pointPairs) {
      const a1 = pair[0];
      const a2 = pair[1];

      const potentialAntinodes = findAntinodes(a1, a2);

      for (const antinode of potentialAntinodes) {
        if (grid.inBounds(antinode)) {
          antinodeSet.add(pointKey(antinode));
        }
      }
    }
  }

  return antinodeSet.size;
}

function isCollinear(p1: Point, p2: Point, p3: Point): boolean {
  return (p2.y - p1.y) * (p3.x - p1.x) === (p3.y - p1.y) * (p2.x - p1.x);
}

function p2(input: string): string | number {
  const grid = Grid.fromInput(input);

  const antennae = groupAntennae(grid);

  const antinodeSet = new Set<string>();
  const { rows, cols } = grid;

  for (const freqArray of antennae) {
    const pointPairs = pairs(freqArray);

    for (const pair of pointPairs) {
      const p1 = pair[0];
      const p2 = pair[1];

      const potentialAntinodes: Point[] = [];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const p3 = { x, y };
          if (isCollinear(p1, p2, p3)) {
            potentialAntinodes.push(p3);
          }
        }
      }

      for (const antinode of potentialAntinodes) {
        if (grid.inBounds(antinode)) {
          antinodeSet.add(pointKey(antinode));
        }
      }
    }
  }

  return antinodeSet.size;
}

export default defineSolution({ p1, p2 });

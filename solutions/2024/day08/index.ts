import { defineSolution } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { Grid, stringToPoint, createPairs } from "@/utils";

interface Antenna {
  frequency: string;
  position: Point;
}

interface Antinode {
  position: Point;
}

function getAntennae(freq: string, grid: Grid): Antenna[] {
  const antennae: Antenna[] = [];
  const pointMap = grid.points;

  for (const [point, value] of grid.points) {
    if (value === freq) {
      const { x, y } = stringToPoint(point);
      antennae.push({
        frequency: freq,
        position: { x, y },
      });
    }
  }

  return antennae;
}

function findAntinodes(a1: Point, a2: Point): Point[] {
  const antinodes: Point[] = [];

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
  const grid = new Grid(input);

  const freqs = [
    ...new Set(grid.points.values().filter((v) => v !== "." && v !== "#")),
  ];
  const antennae: Record<string, Antenna[]> = {};

  for (const freq of freqs) {
    antennae[freq] = getAntennae(freq, grid);
  }

  const antinodeSet = new Set<string>();
  const { rows, cols } = grid;

  for (const freq of Object.keys(antennae)) {
    const freqArray = antennae[freq];
    const pairs = createPairs(freqArray);

    for (const pair of pairs) {
      const a1 = pair[0].position;
      const a2 = pair[1].position;

      const potentialAntinodes = findAntinodes(a1, a2);

      for (const antinode of potentialAntinodes) {
        if (!grid.checkOutOfBounds(antinode)) {
          antinodeSet.add(`${antinode.x},${antinode.y}`);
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
  const grid = new Grid(input);

  const freqs = [
    ...new Set(grid.points.values().filter((v) => v !== "." && v !== "#")),
  ];
  const antennae: Record<string, Antenna[]> = {};

  for (const freq of freqs) {
    antennae[freq] = getAntennae(freq, grid);
  }

  const antinodeSet = new Set<string>();
  const { rows, cols } = grid;

  for (const freq of Object.keys(antennae)) {
    const freqArray = antennae[freq];
    const pairs = createPairs(freqArray);

    for (const pair of pairs) {
      const p1 = pair[0].position;
      const p2 = pair[1].position;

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
        if (!grid.checkOutOfBounds(antinode)) {
          antinodeSet.add(`${antinode.x},${antinode.y}`);
        }
      }
    }
  }

  return antinodeSet.size;
}

export default defineSolution({ p1, p2 });

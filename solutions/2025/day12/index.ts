// oxlint-disable max-classes-per-file
import {
  defineSolution,
  blocks as splitBlocks,
  charGrid,
  lines,
  ints,
} from "@nbbaier/rudolph";

import { chars } from "@/utils";

class Shape {
  size: number;
  variants: string[] = [];

  constructor(input: string) {
    this.size = chars(input).filter((c) => c === "#").length;
    this.variants = this.getPatternVariants(input);
  }

  operations: ((input: string) => string)[] = [
    this.rotateClockwise.bind(this),
    this.rotateCounterClockwise.bind(this),
    this.flipHorizontal.bind(this),
    this.flipVertical.bind(this),
  ];

  rotateClockwise(input: string): string {
    const grid = charGrid(input);
    const size = grid.length;
    return grid
      .map((_, row) => grid.map((_, col) => grid[size - 1 - col][row]).join(""))
      .join("\n");
  }

  rotateCounterClockwise(input: string): string {
    const grid = charGrid(input);
    const size = grid.length;
    return grid
      .map((_, row) => grid.map((_, col) => grid[col][size - 1 - row]).join(""))
      .join("\n");
  }

  flipHorizontal(input: string): string {
    return lines(input)
      .map((line) => [...line].reverse().join(""))
      .join("\n");
  }

  flipVertical(input: string): string {
    return lines(input).toReversed().join("\n");
  }

  getPatternVariants(input: string): string[] {
    const trimmed = input.trim();
    const rawVariants = [];
    for (const operation of this.operations) {
      const variant = operation(trimmed);
      rawVariants.push(variant);
    }

    return [...new Set(rawVariants)];
  }
}

class Region {
  height: number;
  width: number;
  area: number;
  lowerBound: number;
  presents: number[];

  constructor(height: number, width: number, presents: number[]) {
    this.height = height;
    this.width = width;
    this.area = height * width;
    this.lowerBound = Math.floor(height / 3) * Math.floor(width / 3);
    this.presents = presents;
  }
}

// •	If the total cell area of the presents is larger than W × H, it can't fit.	•	If ⌊W/3⌋ × ⌊H/3⌋ ≥ total number of presents, it definitely fits, because you can put each 3×3 shape in its own 3×3 tile.

function totalPresentAreaTooBig(
  region: Region,
  shapeMap: Map<number, Shape>
): boolean {
  const totalPresentArea = region.presents.map((count, index) => {
    if (count === 0) {
      return 0;
    }
    const shapeSize = shapeMap.get(index)?.size ?? 0;
    return count * shapeSize;
  });

  return totalPresentArea.reduce((acc, curr) => acc + curr, 0) > region.area;
}

function definitelyFits(region: Region, shapeMap: Map<number, Shape>): boolean {
  const totalPresentCount = region.presents.reduce(
    (acc, curr) => acc + curr,
    0
  );

  return region.lowerBound >= totalPresentCount;
}

function p1(input: string): number | string {
  const blocks = splitBlocks(input);
  const shapes = blocks.slice(0, -1).map((l): [number, Shape] => {
    const [code, pattern] = l.split(":");
    return [Number.parseInt(code, 10), new Shape(pattern)];
  });
  const regions: Region[] = lines(blocks.at(-1) ?? "").map((l) => {
    const [dimensions, presents] = l.split(": ");

    const [height, width] = dimensions.split("x").map(Number);
    return new Region(height, width, ints(presents));
  });

  const shapeMap = new Map<number, Shape>(shapes);

  const validRegions = regions.filter(
    (region) =>
      definitelyFits(region, shapeMap) &&
      !totalPresentAreaTooBig(region, shapeMap)
  );
  return validRegions.length;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

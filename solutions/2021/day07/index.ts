import { defineSolution } from "@nbbaier/rudolph";

import { getMiddleIndex } from "@/utils";

function solve(input: string, fn: (n: number) => number): number {
  const positions = input.trim().split(",").map(Number);
  const sortedPositions = positions.sort((a, b) => a - b);
  const middleIndex = getMiddleIndex(positions);
  if (middleIndex === null) {
    return 0;
  }
  const target = positions[middleIndex];
  const fuelCost = positions.reduce(
    (acc, position) => acc + fn(Math.abs(position - target)),
    0
  );
  return fuelCost;
}

export default defineSolution({
  p1: (input) => solve(input, (n) => n),
  p2: (input) => solve(input, (n) => (n * (n + 1)) / 2),
});

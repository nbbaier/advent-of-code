import { defineSolution } from "@nbbaier/rudolph";

import { chars } from "@/utils";

const pattern = ["r", "o", "y", "g", "b", "v"];

function circularDistance<T>(items: readonly T[], from: T, to: T): number {
  const start = items.indexOf(from);
  const end = items.indexOf(to);

  if (start === -1 || end === -1) {
    throw new Error("Both values must exist in the array");
  }

  const distance = (end - start + items.length) % items.length;
  return distance === 0 ? items.length : distance;
}

function p1(input: string): number | string {
  const program = chars(input);

  const start = "r";
  let currentPosition = start;
  let totalDistance = 0;

  for (const instruction of program) {
    const distance = circularDistance(pattern, currentPosition, instruction);
    totalDistance += distance;
    currentPosition = instruction;
  }

  return totalDistance;
}

function p2(input: string): number | string {
  const program = chars(input);

  const start = "r";
  let currentPosition = start;
  let totalDistance = 0;

  const sorted = program.sort(
    (a, b) =>
      circularDistance(pattern, start, b) - circularDistance(pattern, start, a)
  );

  for (const instruction of sorted) {
    const distance = circularDistance(pattern, currentPosition, instruction);
    totalDistance += distance;
    currentPosition = instruction;
  }

  return totalDistance;
}

export default defineSolution({ p1, p2 });

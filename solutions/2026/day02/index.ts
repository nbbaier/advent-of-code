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

function execute(program: string[]): number {
  let position = "r";
  let total = 0;
  for (const instruction of program) {
    total += circularDistance(pattern, position, instruction);
    position = instruction;
  }
  return total;
}
export default defineSolution({
  p1: (input) => execute(chars(input)),
  p2: (input) =>
    execute(
      chars(input).sort(
        (a, b) =>
          circularDistance(pattern, "r", b) - circularDistance(pattern, "r", a)
      )
    ),
});

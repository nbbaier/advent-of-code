import { defineSolution } from "@nbbaier/rudolph";

export function solve(input: string, steps: number): number {
  const digits = input.trim().split("").map(Number);
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    const current = digits[i];
    const next = digits[(i + steps) % digits.length];
    if (current === next) {
      total += current;
    }
  }
  return total;
}

export default defineSolution({
  p1: (input) => solve(input, 1),
  p2: (input) => solve(input, Math.floor(input.length / 2)),
});

import { defineSolution } from "@nbbaier/rudolph";

function solve(input: string): number {
  const digits = input.trim().split("").map(Number);
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    if (i === digits.length - 1) {
      if (digits[0] === digits[i]) {
        total += digits[i];
      }
      continue;
    }
    if (input[i] === input[i + 1]) {
      total += Number(input[i]);
    }
  }
  return total;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({
  p1: (input) => solve(input),
  //   p2: (input) => solve(input),
});

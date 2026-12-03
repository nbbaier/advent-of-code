import { defineSolution } from "@nbbaier/rudolph";

const TIMER_COUNT = 9;
const RESET_TIMER = 6;

function solve(input: string, days: number): number {
  const counts = Array.from({ length: TIMER_COUNT }, () => 0);
  for (const timer of input.trim().split(",").map(Number)) {
    counts[timer]++;
  }

  for (let day = 0; day < days; day++) {
    const spawning = counts.shift() ?? 0;
    counts.push(spawning);
    counts[RESET_TIMER] += spawning;
  }

  return counts.reduce((total, count) => total + count, 0);
}

export default defineSolution({
  p1: (input) => solve(input, 80),
  p2: (input) => solve(input, 256),
});

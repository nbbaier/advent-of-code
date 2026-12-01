import { defineSolution } from "@nbbaier/rudolph";

import { inputToArray } from "@/utils/solutions";

function p1(input: string): number | string {
  const numbers = inputToArray(input, (s) => Number.parseInt(s, 10));
  const counts = new Map<number, number>();

  for (const n of numbers) {
    const count = counts.getOrInsert(n, 0);
    counts.set(n, count + 1);
  }

  const sortedCounts = [...counts.entries()]
    .sort(([, a], [, b]) => b - a)
    .map(([key]) => key);

  const topThree = sortedCounts.slice(0, 3);

  return sortedCounts
    .slice(0, 3)
    .reduce((previous, current) => previous * current, 1);
}

function p2(input: string): number | string {
  const numbers = inputToArray(input, (s) => Number.parseInt(s, 10));
  const counts = new Map<number, number>();

  for (const n of numbers) {
    const count = counts.getOrInsert(n, 0);
    counts.set(n, count + 1);
  }

  const sortedCounts = [...counts.entries()]
    .sort(([, a], [, b]) => a - b)
    .map(([key]) => key);

  const topThree = sortedCounts.slice(0, 3);

  return sortedCounts
    .slice(0, 3)
    .reduce((previous, current) => previous * current, 1);
}

export default defineSolution({ p1, p2 });

import { defineSolution, lines } from "@nbbaier/rudolph";

import {
  chars,
  frequencies,
  leastFrequent,
  mostFrequent,
  transpose,
} from "@/utils";

function p1(input: string): number | string {
  const matrix = lines(input).map((line) => chars(line).map(Number));
  const bitCounts = transpose(matrix);
  const bitFreuquencies = bitCounts.map((r) => frequencies(r));
  const gammaRate = bitCounts.map((column) => mostFrequent(column)).join("");
  const epsilonRate = bitCounts.map((column) => leastFrequent(column)).join("");
  return Number.parseInt(gammaRate, 2) * Number.parseInt(epsilonRate, 2);
}

function getRating<T>(
  matrix: T[][],
  tieBreaker: T,
  filter: <T>(items: Iterable<T>) => T
): T[] {
  let current = matrix;
  let index = 0;

  while (current.length > 1) {
    const bits = transpose(current);
    const column = index;
    const bit =
      new Set(frequencies(bits[column]).values()).size === 1
        ? tieBreaker
        : filter(bits[column]);

    current = current.filter((row) => row[column] === bit);
    index++;
  }

  return current[0];
}

function p2(input: string): number | string {
  const matrix = lines(input).map((line) => chars(line).map(Number));

  const oxygenGeneratorRating = getRating(matrix, 1, mostFrequent).join("");
  const co2ScrubberRating = getRating(matrix, 0, leastFrequent).join("");

  return (
    Number.parseInt(oxygenGeneratorRating, 2) *
    Number.parseInt(co2ScrubberRating, 2)
  );
}

export default defineSolution({ p1, p2 });

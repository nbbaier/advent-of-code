import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars, frequencies, transpose } from "@/utils";

function p1(input: string): number | string {
  const matrix = lines(input).map((line) => chars(line).map(Number));
  const bitCounts = transpose(matrix);
  const bitFreuquencies = bitCounts.map((r) => frequencies(r));
  const gammaRate = bitFreuquencies
    .map((r) => [...r.entries()].sort((a, b) => b[1] - a[1])[0][0])
    .join("");
  const epsilonRate = bitFreuquencies
    .map((r) => [...r.entries()].sort((a, b) => a[1] - b[1])[0][0])
    .join("");
  return Number.parseInt(gammaRate, 2) * Number.parseInt(epsilonRate, 2);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

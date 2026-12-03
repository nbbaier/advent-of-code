import { lines, ints } from "@nbbaier/rudolph";

import { chars, frequencies, transpose } from "@/utils";

const input = `00100
11110
10110
10111
10101
01111
00111
11100
10000
11001
00010
01010`;

const matrix = lines(input).map((line) => chars(line).map(Number));
const bitCounts = transpose(matrix);
const bitFreuquencies = bitCounts.map((r) => frequencies(r));
const gammaRate = bitFreuquencies
  .map((r) => [...r.entries()].sort((a, b) => b[1] - a[1])[0][0])
  .join("");
const epsilonRate = bitFreuquencies
  .map((r) => [...r.entries()].sort((a, b) => a[1] - b[1])[0][0])
  .join("");
console.log(
  gammaRate,
  epsilonRate,
  Number.parseInt(gammaRate, 2) * Number.parseInt(epsilonRate, 2)
);

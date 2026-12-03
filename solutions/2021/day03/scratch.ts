import { lines, ints } from "@nbbaier/rudolph";
import { frequency } from "typescript-collections/dist/lib/arrays";

import {
  chars,
  frequencies,
  leastFrequent,
  mostFrequent,
  transpose,
} from "@/utils";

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

function getRating<T>(
  matrix: T[][],
  tieBreaker: T,
  filter: <T>(items: Iterable<T>) => T
): T[] {
  let current = matrix;
  let index = 0;

  while (current.length > 1) {
    console.log(
      index,
      current.length,
      current.map((row) => row.join(""))
    );
    const bits = transpose(current);
    const column = index;
    const tied = new Set(frequencies(bits[column]).values()).size === 1;
    const bit = tied ? tieBreaker : filter(bits[column]);
    console.log(bit);
    current = current.filter((row) => row[column] === bit);
    index++;
  }
  console.log(
    index,
    current.length,
    current.map((row) => row.join(""))
  );
  return current[0];
}

const matrix = lines(input).map((line) => chars(line).map(Number));
const oxygenGeneratorRating = getRating(matrix, 1, mostFrequent).join("");
const co2ScrubberRating = getRating(matrix, 0, leastFrequent).join("");
console.log(
  Number.parseInt(oxygenGeneratorRating, 2) *
    Number.parseInt(co2ScrubberRating, 2)
);
console.log(oxygenGeneratorRating, co2ScrubberRating);

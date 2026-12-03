import { defineSolution, ints, lines } from "@nbbaier/rudolph";

import { frequencies, sum } from "@/utils";

/**
 * Parses a string of data into two lists of numbers.
 *
 * @param data - A string containing pairs of numbers separated by whitespace, with each pair on a new line.
 * @returns An object containing two arrays: `left` and `right`. Each array contains the numbers from the respective positions in the pairs.
 */
function createLists(data: string): {
  left: number[];
  right: number[];
} {
  const pairs = lines(data);

  const left: number[] = [];
  const right: number[] = [];

  for (const pair of pairs) {
    const [a, b] = ints(pair);
    left.push(a);
    right.push(b);
  }

  return { left, right };
}

function p1(input: string): number | string {
  const { left, right } = createLists(input);

  const leftSorted = left.sort();
  const rightSorted = right.sort();
  const absoluteDifferences = leftSorted.map((num, index) =>
    Math.abs(num - rightSorted[index])
  );

  const totalDifference = absoluteDifferences.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0
  );

  return totalDifference;
}

function p2(input: string): number | string {
  const { left, right } = createLists(input);

  const counts = frequencies(right);
  const total = sum(left.map((n) => n * (counts.get(n) ?? 0)));

  return total;
}

export default defineSolution({ p1, p2 });

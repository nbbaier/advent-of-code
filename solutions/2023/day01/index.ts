import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars, sum } from "@/utils";

const DIGIT_MAP = new Map<string, number>([
  ["zero", 0],
  ["one", 1],
  ["two", 2],
  ["three", 3],
  ["four", 4],
  ["five", 5],
  ["six", 6],
  ["seven", 7],
  ["eight", 8],
  ["nine", 9],
]);

const DIGIT_REGEX = new RegExp(
  `(?=(${[...DIGIT_MAP.entries()].map(([word, number]) => `${word}|${number}`).join("|")}))`,
  "g"
);

function p1(input: string): number | string {
  const values = lines(input).map((line) => {
    const numbers = chars(line)
      .map(Number)
      .filter((n) => !Number.isNaN(n));
    return Number(`${numbers[0]}${numbers.at(-1)}`);
  });
  return sum(values);
}

function p2(input: string): number | string {
  const values = lines(input).map((line) => {
    const numbers = [...line.matchAll(DIGIT_REGEX)].map(
      ([, match]) => DIGIT_MAP.get(match!) ?? Number(match)
    );
    return Number(`${numbers[0]}${numbers.at(-1)}`);
  });

  return sum(values);
}

export default defineSolution({ p1, p2 });

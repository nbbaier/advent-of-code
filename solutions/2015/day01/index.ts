import { defineSolution } from "@nbbaier/rudolph";

import { chars } from "@/utils";

const symbolMap = new Map([
  ["(", 1],
  [")", -1],
]);

function p1(input: string): number | string {
  return chars(input)
    .map((sym) => symbolMap.get(sym) ?? 0)
    .reduce((a, c) => a + c, 0);
}

function p2(input: string): number | string {
  const instructions = chars(input).map((sym) => symbolMap.get(sym) ?? 0);

  let floor = 0;
  let answer = 0;

  for (let i = 0; i < instructions.length; i++) {
    floor += instructions[i];
    if (floor === -1) {
      answer = i;
      break;
    }
  }

  return answer + 1;
}

export default defineSolution({ p1, p2 });

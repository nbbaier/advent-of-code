import { defineSolution, ints } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const arr = ints(input);
  const target = 2020;
  const answer: number[] = [];
  for (const n of arr) {
    const diff = target - n;
    if (arr.includes(diff)) {
      answer.push(n, diff);
      break;
    }
  }
  return answer.reduce((a, c) => a * c, 1);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

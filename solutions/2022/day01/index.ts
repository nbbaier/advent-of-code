import { defineSolution, blocks, lines } from "@nbbaier/rudolph";
import { max, sort, sum } from "mathjs";

function p1(input: string): number | string {
  const elves = blocks(input).map((b) => sum(lines(b).map(Number)));
  return max(elves);
}

function p2(input: string): number | string {
  const elves = blocks(input).map((b) => sum(lines(b).map(Number)));
  return sum(sort(elves, "desc").slice(0, 3));
}

export default defineSolution({ p1, p2 });

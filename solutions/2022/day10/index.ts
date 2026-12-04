import { defineSolution, lines } from "@nbbaier/rudolph";

import { sum } from "@/utils";

function p1(input: string): number | string {
  const instructions = lines(input)
    .flatMap((l) => l.split(" "))
    .map((n) => (Number.isNaN(Number(n)) ? 0 : Number(n)));

  const cycles = [20, 60, 100, 140, 180, 220];
  const samples: number[] = [];

  for (const cycle of cycles) {
    const x = 1 + sum(instructions.slice(0, cycle - 1));
    samples.push(cycle * x);
  }
  return sum(samples);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

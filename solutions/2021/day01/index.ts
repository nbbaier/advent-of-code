import { defineSolution, ints } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const measurements = ints(input);

  let count = 0;

  for (let i = 1; i < measurements.length; i++) {
    const current = measurements[i];
    const previous = measurements[i - 1];
    count += current > previous ? 1 : 0;
  }
  return count;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

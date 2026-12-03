import { defineSolution, ints } from "@nbbaier/rudolph";

import { pairwise, sum, windows } from "@/utils";

function countIncreases(items: Iterable<number>): number {
  let count = 0;
  for (const [a, b] of pairwise(items)) {
    count += Number(b > a);
  }
  return count;
}
export default defineSolution({
  p1: (input) => countIncreases(ints(input)),
  p2: (input) => countIncreases([...windows(ints(input), 3)].map(sum)),
});

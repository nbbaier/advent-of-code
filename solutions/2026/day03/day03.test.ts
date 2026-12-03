import { blocks } from "@nbbaier/rudolph";
import { runTests } from "@nbbaier/rudolph/test";

const oneSquare = blocks(
  `
#...#
.....
.....
.....
#...#

.#..#
.....
.....
.#..#
.....

.....
.....
.##..
.##..
.....

#.###
.##.#
##.##
.#.#.
.##.#
`.trim()
).map((block) => ({ input: block, output: 1 }));

await runTests({
  p1: [...oneSquare],
});

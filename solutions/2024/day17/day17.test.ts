import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: "4,6,3,5,6,3,5,2,1,0",
  p2: [{ file: "sample2.txt", output: "0,3,5,4,3,0" }],
});

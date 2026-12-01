import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { file: "sample.txt", output: 0 },
    { file: "sample2.txt", output: 0 },
  ],
  p2: 0,
});

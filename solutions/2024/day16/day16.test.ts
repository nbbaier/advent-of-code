import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { file: "sample.txt", output: 7036 },
    { file: "sample2.txt", output: 11_048 },
  ],
  p2: 0,
});

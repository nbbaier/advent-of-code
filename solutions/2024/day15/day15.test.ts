import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { file: "sample-small.txt", output: 2028 },
    { file: "sample.txt", output: 10_092 },
  ],
});

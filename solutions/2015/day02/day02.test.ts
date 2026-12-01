import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "2x3x4", output: 58 },
    { input: "1x1x10", output: 43 },
  ],
  p2: [
    { input: "2x3x4", output: 10 + 24 },
    { input: "1x1x10", output: 4 + 10 },
  ],
});

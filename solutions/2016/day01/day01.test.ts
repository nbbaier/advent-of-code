import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "R2, L3", output: 5 },
    { input: "R2, R2, R2", output: 2 },
    { input: "R5, L5, R5, R3", output: 12 },
  ],
  p2: [{ input: "R8, R4, R4, R8", output: 0 }],
});

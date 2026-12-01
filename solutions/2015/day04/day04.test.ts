import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "abcdef", output: 609_043 },
    { input: "pqrstuv", output: 1_048_970 },
  ],
});

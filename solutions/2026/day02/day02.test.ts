import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "roygbv", output: 11 },
    { input: "obbvb", output: 16 },
    { input: "vbgyor", output: 30 },
    { input: "vvvvvv", output: 35 },
  ],
});

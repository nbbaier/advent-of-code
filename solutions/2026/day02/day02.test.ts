import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "roygbv", output: 11 },
    { input: "obbvb", output: 16 },
    { input: "vbgyor", output: 30 },
    { input: "vvvvvv", output: 35 },
  ],
  p2: [
    { input: "rybryb", output: 32 },
    { input: "vrvbvg", output: 33 },
    { input: "groovyyoyo", output: 55 },
    { input: "roygbvroygbvroygbv", output: 103 },
  ],
});

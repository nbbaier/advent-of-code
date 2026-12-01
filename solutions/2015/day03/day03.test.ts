import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: ">", output: 2 },
    { input: "^>v<", output: 4 },
    { input: "^v^v^v^v^v", output: 2 },
  ],
  p2: [
    { input: "^v", output: 3 },
    { input: "^>v<", output: 3 },
    { input: "^v^v^v^v^v", output: 11 },
  ],
});

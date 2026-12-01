import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "", output: 0 },
    { input: "()()", output: 0 },
    { input: "(((", output: 3 },
    { input: "(()(()(", output: 3 },
    { input: "))(((((", output: 3 },
    { input: "())", output: -1 },
    { input: "))(", output: -1 },
    { input: ")))", output: -3 },
    { input: ")())())", output: -3 },
  ],
  p2: [
    { input: ")", output: 1 },
    { input: "()())", output: 5 },
  ],
});

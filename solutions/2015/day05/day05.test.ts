import { runTests } from "@nbbaier/rudolph/test";

await runTests({
  p1: [
    { input: "ugknbfddgicrmopn", output: 1 },
    { input: "aaa", output: 1 },
    { input: "jchzalrnumimnmhp", output: 0 },
    { input: "haegwjzuvuyypxyu", output: 0 },
    { input: "dvszwmarrgswjxmb", output: 0 },
  ],
  p2: [
    { input: "qjhvhtzxzqqjkmpb", output: 1 },
    { input: "xxyxx", output: 1 },
    { input: "uurcxstgmygtbstg", output: 0 },
    { input: "ieodomkazucvgmuy", output: 0 },
  ],
});

import { defineSolution, lines } from "@nbbaier/rudolph";

import { frequencies, product } from "@/utils";

function solve(input: string, order: "most" | "least"): number {
  const counts = frequencies(lines(input).map((s) => Number.parseInt(s, 10)));
  const ranked = [...counts].sort(([, a], [, b]) =>
    order === "most" ? b - a : a - b
  );
  return product(ranked.slice(0, 3).map(([value]) => value));
}
export default defineSolution({
  p1: (input) => solve(input, "most"),
  p2: (input) => solve(input, "least"),
});

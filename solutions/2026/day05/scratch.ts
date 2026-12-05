import { cartesianProduct } from "@/utils";

const input = "[9] [*9] [/2] [1->9] [oct] [bksp]";
const buttons = [...new Set(input.trim().split(/\s+/))];
const result: string[][] = [];

for (let i = 1; i <= 3; i++) {
  const pools = Array.from({ length: i }, () => buttons);
  result.push(...cartesianProduct(pools));
}

for (const combination of result) {
  console.log(combination.join(" "));
}

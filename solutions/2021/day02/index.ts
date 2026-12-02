import { defineSolution, lines } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const instructions = lines(input);

  let horizontal = 0;
  let depth = 0;

  for (const instruction of instructions) {
    const [direction, amount] = instruction.split(" ");
    if (direction === "forward") {
      horizontal += Number(amount);
    }
    if (direction === "down") {
      depth += Number(amount);
    }
    if (direction === "up") {
      depth += -Number(amount);
    }
  }

  return horizontal * depth;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

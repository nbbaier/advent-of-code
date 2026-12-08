import { defineSolution, lines } from "@nbbaier/rudolph";

const blockStart = (step: number) => (step * (step - 1)) / 2;

function stepForOffset(offset: number): number {
  let stepNumber = Math.floor((1 + Math.sqrt(1 + 8 * offset)) / 2);

  while (blockStart(stepNumber) > offset) {
    stepNumber--;
  }
  while (blockStart(stepNumber + 1) <= offset) {
    stepNumber++;
  }

  return stepNumber;
}

function charAt(seed: string, pos: number): string {
  const seedLength = seed.length;
  let currentPos = pos;

  while (currentPos >= seedLength) {
    const offset = currentPos - seedLength;
    const stepNumber = stepForOffset(offset);
    const offsetInBlock = offset - (stepNumber * (stepNumber - 1)) / 2;
    currentPos = 2 * stepNumber - 2 - offsetInBlock;
  }

  return seed[currentPos];
}

function solve(input: string, padding: number = 0): string {
  const [seedLine, startLine, lengthLine] = lines(input);
  const seed = seedLine.split(": ")[1];
  const passwordStart = Number.parseInt(startLine.split(": ")[1], 10) + padding;
  const passwordLength = Number.parseInt(lengthLine.split(": ")[1], 10);

  return Array.from({ length: passwordLength }, (_, index) =>
    charAt(seed, passwordStart - 1 + index)
  ).join("");
}

export default defineSolution({
  p1: (input) => solve(input, 0),
  p2: (input) => solve(input, 100_000_000_000_000),
});

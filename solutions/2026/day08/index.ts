import { defineSolution, lines } from "@nbbaier/rudolph";

const reverse = (str: string): string => [...str].reverse().join("");

function step(input: string, n: number): string {
  const index = n - 1;
  const substring = input.slice(index, index + n);
  return input + reverse(substring);
}

function p1(_input: string): number | string {
  const [seedLine, startLine, lengthLine] = lines(_input);
  let seed = seedLine.split(": ")[1];
  const passwordStart = Number.parseInt(startLine.split(": ")[1], 10);
  const passwordLength = Number.parseInt(lengthLine.split(": ")[1], 10);
  const reqLength = passwordStart + passwordLength - 1;

  let stepNumber = 1;

  while (seed.length < reqLength) {
    seed = step(seed, stepNumber);
    stepNumber++;
  }
  return seed.slice(passwordStart - 1, passwordStart + passwordLength - 1);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

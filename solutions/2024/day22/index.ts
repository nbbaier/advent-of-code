import { defineSolution, lines } from "@nbbaier/rudolph";
import { sum } from "mathjs";

const mix = (sn: number, value: number) => Number(BigInt(sn) ^ BigInt(value));
const prune = (sn: number) => sn % 16_777_216;

const stepOne = (sn: number) => prune(mix(sn, sn * 64));
const stepTwo = (sn: number) => prune(mix(sn, Math.floor(sn / 32)));
const stepThree = (sn: number) => prune(mix(sn, sn * 2048));

const evolveSn = (sn: number) => stepThree(stepTwo(stepOne(sn)));

function p1(input: string): number | string {
  const buyers = lines(input).map(Number);
  const rounds = 2000;
  const lastNumbers: number[] = [];

  for (const buyer of buyers) {
    const numbers: number[] = [];

    let sn = numbers.length > 0 ? numbers.at(-1) : buyer;

    for (let i = 0; i < rounds; i++) {
      if (!sn) {
        throw new Error("Secret number is undefined");
      }
      sn = evolveSn(sn);
      numbers.push(sn);
    }
    lastNumbers.push(numbers.at(-1) ?? 0);
  }

  return sum(lastNumbers);
}

function p2(input: string): number | string {
  const buyers = lines(input).map(Number);
  const rounds = 2000;
  const lastNumbers: number[] = [];

  for (const buyer of buyers) {
    const numbers: number[] = [];

    let sn = numbers.length > 0 ? numbers.at(-1) : buyer;

    for (let i = 0; i < rounds; i++) {
      if (!sn) {
        throw new Error("Secret number is undefined");
      }
      sn = evolveSn(sn);
      numbers.push(sn);
    }
    lastNumbers.push(numbers.at(-1) ?? 0);
  }
  return 0;
}

export default defineSolution({ p1, p2 });

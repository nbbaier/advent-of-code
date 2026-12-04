import { defineSolution, lines } from "@nbbaier/rudolph";

const mix = (sn: number, value: number) => Number(BigInt(sn) ^ BigInt(value));
const prune = (sn: number) => sn % 16_777_216;
const stepOne = (sn: number) => prune(mix(sn, sn * 64));
const stepTwo = (sn: number) => prune(mix(sn, Math.floor(sn / 32)));
const stepThree = (sn: number) => prune(mix(sn, sn * 2048));

function evolveSn(sn: number): number {
  return stepThree(stepTwo(stepOne(sn)));
}

function p1(input: string): number | string {
  const buyers = lines(input).map(Number);
  const rounds = 2000;
  let total = 0;

  for (const buyer of buyers) {
    let sn = buyer;
    for (let i = 0; i < rounds; i++) {
      sn = evolveSn(sn);
    }
    total += sn;
  }

  return total;
}

function sequenceKey(changes: number[]): number {
  return changes.reduce((key, change) => key * 19 + (change + 9), 0);
}

function p2(input: string): number | string {
  const buyers = lines(input).map(Number);
  const rounds = 2000;
  const bananas = new Map<number, number>();

  for (const buyer of buyers) {
    const seen = new Set<number>();
    const changes: number[] = [];
    let sn = buyer;
    let price = sn % 10;

    for (let i = 0; i < rounds; i++) {
      const next = evolveSn(sn);
      const nextPrice = next % 10;
      changes.push(nextPrice - price);
      sn = next;
      price = nextPrice;
      if (changes.length < 4) {
        continue;
      }

      const key = sequenceKey(changes.slice(-4));
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      bananas.set(key, (bananas.get(key) ?? 0) + price);
    }
  }

  return Math.max(0, ...bananas.values());
}

export default defineSolution({ p1, p2 });

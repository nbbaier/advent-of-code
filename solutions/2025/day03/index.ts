import { charGrid, defineSolution } from "@nbbaier/rudolph";

const hasLargerDigits = (array: number[], n: number): boolean =>
  array.some((element) => element > n);

function p1(input: string): number | string {
  const banks = charGrid(input).map((line) => line.map(Number));

  let total = 0;

  for (const bank of banks) {
    const firstDigit = bank.slice(0, -1).sort((a, b) => b - a)[0];
    const secondDigit = bank
      .slice(bank.indexOf(firstDigit) + 1)
      .sort((a, b) => b - a)[0];
    const pair = Number(`${firstDigit}${secondDigit}`);
    total += pair;
  }

  return total;
}

function p2(input: string): number | string {
  const banks = charGrid(input).map((line) => line.map(Number));

  const joltages: string[] = [];

  for (const bank of banks) {
    const chosenDigits: number[] = [];
    for (let i = 0; i < bank.length; i++) {
      if (chosenDigits.length === 0) {
        chosenDigits.push(bank[i]);

        continue;
      }
      let lastDigit = chosenDigits.at(-1) ?? 0;
      const newDigit = bank[i];
      const availableDigits = bank.slice(i).length;

      while (
        lastDigit < newDigit &&
        availableDigits > 12 - chosenDigits.length
      ) {
        chosenDigits.pop();
        if (chosenDigits.length === 0) {
          break;
        }
        lastDigit = chosenDigits.at(-1) as number;
      }
      if (chosenDigits.length < 12) {
        chosenDigits.push(newDigit);
      }
    }
    console.log(chosenDigits.join(""), chosenDigits.length);
    joltages.push(chosenDigits.join(""));
  }

  return joltages.reduce((a, c) => a + Number(c), 0);
}

export default defineSolution({ p1, p2 });

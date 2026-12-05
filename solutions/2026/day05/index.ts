import { defineSolution } from "@nbbaier/rudolph";
import { match, P } from "ts-pattern";

import { cartesianProduct, sum } from "@/utils";

const appendRegex = /\[(?<value>\d+)\]/;
const multiplyRegex = /\[\*(?<value>\d+)\]/;
const divideRegex = /\[\/(?<value>\d+)\]/;
const replaceRegex = /\[(?<from>\d+)->(?<to>\d+)\]/;
const octRegex = /\[oct\]/;
const bkspRegex = /\[bksp\]/;

export const append = (input: string, value: string) => {
  const result = input === "0" ? value : input + value;
  return result;
};
export const multiply = (input: string, value: string) => {
  const result = String(Number(input) * Number(value));
  return result;
};
export const divide = (input: string, value: string) => {
  const result = String(Math.floor(Number(input) / Number(value)));
  return result;
};
export const replace = (input: string, from: string, to: string) => {
  const result = input.replaceAll(from, to);
  return result;
};
export const oct = (input: string) => {
  const result = Number(input).toString(8);
  return result;
};
export const bksp = (input: string) => {
  const result = input.slice(0, -1);
  return result;
};

export function pushButton(input: string, button: string): string {
  return match(button)
    .with(P.string.regex(appendRegex), () =>
      append(input, button.match(appendRegex)!.groups!.value!)
    )
    .with(P.string.regex(multiplyRegex), () =>
      multiply(input, button.match(multiplyRegex)!.groups!.value!)
    )
    .with(P.string.regex(divideRegex), () =>
      divide(input, button.match(divideRegex)!.groups!.value!)
    )
    .with(P.string.regex(replaceRegex), () =>
      replace(
        input,
        button.match(replaceRegex)!.groups!.from!,
        button.match(replaceRegex)!.groups!.to!
      )
    )
    .with(P.string.regex(octRegex), () => oct(input))
    .with(P.string.regex(bkspRegex), () => bksp(input))
    .otherwise(() => "other button");
}

export function applyCombination(input: string, combo: string[]): string {
  return combo.reduce((acc, btn) => pushButton(acc, btn), input);
}

function generateCombinations(btns: string[], size: number): string[][] {
  const result: string[][] = [];

  for (let i = 1; i <= size; i++) {
    const pools = Array.from({ length: i }, () => btns);
    result.push(...cartesianProduct(pools));
  }

  return result;
}

function p1(input: string): number | string {
  const btns = input.trim().split(" ");
  const combos = generateCombinations(btns, 3);

  const numbers = new Set<number>();
  for (const combo of combos) {
    const result = applyCombination("0", combo);
    if (result !== "") {
      numbers.add(Number(result));
    }
  }
  //   console.log(numbers.size);

  return sum(numbers);
}

function p2(input: string): number | string {
  const btns = input.trim().split(" ");
  const reached = new Set<string>(["0"]);
  const queue = ["0"];

  while (queue.length > 0) {
    const current = queue.pop()!;

    for (const btn of btns) {
      const next = pushButton(current, btn);
      const display = next === "" ? "0" : next;

      if (display.length > 4 || reached.has(display)) {
        continue;
      }

      reached.add(display);
      queue.push(display);
    }
  }

  const sum = [...reached].reduce((total, value) => total + Number(value), 0);
  return sum;
}
export default defineSolution({ p1, p2 });

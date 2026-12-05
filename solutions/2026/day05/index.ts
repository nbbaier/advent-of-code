import { defineSolution } from "@nbbaier/rudolph";
import { match, P } from "ts-pattern";

import { cartesianProduct, sum } from "@/utils";

const appendRegex = /\[(?<value>\d+)\]/;
const multiplyRegex = /\[\*(?<value>\d+)\]/;
const divideRegex = /\[\/(?<value>\d+)\]/;
const replaceRegex = /\[(?<from>\d+)->(?<to>\d+)\]/;
const octRegex = /\[oct\]/;
const bkspRegex = /\[bksp\]/;

const append = (input: string, value: string) =>
  input === "0" ? value : input + value;
const multiply = (input: string, value: string) =>
  String(Number(input) * Number(value));
const divide = (input: string, value: string) =>
  String(Math.floor(Number(input) / Number(value)));
const replace = (input: string, from: string, to: string) =>
  input.replaceAll(from, to);
const oct = (input: string) => Number(input).toString(8);
const bksp = (input: string) => input.slice(0, -1);

function pushButton(input: string, button: string): string {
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

function generateCombinations(btns: string[], size: number): string[][] {
  const result: string[][] = [];

  for (let i = 1; i <= 3; i++) {
    const pools = Array.from({ length: i }, () => btns);
    result.push(...cartesianProduct(pools));
  }

  return result;
}

function applyCombination(input: string, combo: string[]): string {
  return combo.reduce((acc, btn) => pushButton(acc, btn), input);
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

  return sum(numbers);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

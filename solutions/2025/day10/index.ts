import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars } from "@/utils";

type Machine = ReturnType<typeof createMachine>;
type BtnState = "." | "#";
interface Rational {
  n: bigint;
  d: bigint;
}

const applyBtn = (btn: number[], initialState: BtnState[]) => {
  const state = initialState;
  const stateMap = new Map<BtnState, BtnState>([
    [".", "#"],
    ["#", "."],
  ]);
  for (const i of btn) {
    state[i] = stateMap.get(state[i]) as BtnState;
  }
  return state;
};

function createMachine(input: string[]) {
  const buttonArray = input
    .slice(1, -1)
    .map(
      (btn) => btn.replaceAll(/\(|\)/g, "").split(",").map(Number) as number[]
    );

  const buttons = buttonArray.map(
    (btn) => new Map(btn.map((index) => [index, 1]))
  );

  const jStr =
    input.at(-1)?.replace("{", "").replace("}", "").split(",").map(Number) ??
    [];

  const targetLightsStr = input[0].replaceAll(/\[|\]/g, "");

  return {
    buttons,
    buttonArray,
    initialLights: chars(targetLightsStr.replaceAll("#", ".")) as BtnState[],
    targetLights: chars(targetLightsStr) as BtnState[],
    targetJoltages: new Map(jStr.map((j, i) => [i, j])),
    initialJoltages: new Map(jStr.map((_, i) => [i, 0])),
    targetStr: jStr.join(","),
  };
}

function getCombinations<T>(array: T[], n: number): T[][] {
  const result: T[][] = [];

  if (n === 0) {
    return [[]];
  }

  if (n > array.length) {
    return [];
  }

  if (n === array.length) {
    return [array];
  }

  function backtrack(start: number, current: T[]): void {
    if (current.length === n) {
      result.push([...current]);
      return;
    }

    for (let i = start; i <= array.length - (n - current.length); i++) {
      current.push(array[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(0, []);
  return result;
}

function p1(input: string): number | string {
  const machines: Machine[] = lines(input)
    .map((line) => line.split(" "))
    .map(createMachine);

  let total = 0;

  for (const machine of machines) {
    const { buttonArray: buttons, targetLights, initialLights } = machine;
    let comboLength = 1;
    let targetReached = false;
    while (!targetReached) {
      for (const combo of getCombinations(buttons, comboLength)) {
        let state = [...initialLights];
        for (const btn of combo) {
          state = applyBtn(btn, state);
        }
        if (state.join("") === targetLights.join("")) {
          targetReached = true;
        }

        if (targetReached) {
          total += comboLength;
          break;
        }
      }
      comboLength++;
    }
  }
  return total;
}

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

function rat(n: bigint, d: bigint = 1n): Rational {
  const numerator = d < 0n ? -n : n;
  const denominator = d < 0n ? -d : d;
  const divisor = gcd(numerator, denominator);
  return { n: numerator / divisor, d: denominator / divisor };
}

function subRat(a: Rational, b: Rational): Rational {
  return rat(a.n * b.d - b.n * a.d, a.d * b.d);
}

function mulRat(a: Rational, b: Rational): Rational {
  return rat(a.n * b.n, a.d * b.d);
}

function divRat(a: Rational, b: Rational): Rational {
  return rat(a.n * b.d, a.d * b.n);
}

function fewestPresses(buttons: number[][], target: number[]): number {
  const counters = target.length;
  const buttonCount = buttons.length;
  const zero = rat(0n);
  const one = rat(1n);

  const matrix = target.map((value, counter) => {
    const row = Array.from({ length: buttonCount + 1 }, () => zero);
    for (let button = 0; button < buttonCount; button++) {
      if (buttons[button].includes(counter)) {
        row[button] = one;
      }
    }
    row[buttonCount] = rat(BigInt(value));
    return row;
  });

  const pivotColumns: number[] = [];
  const pivotRowByColumn: number[] = Array.from(
    { length: buttonCount },
    () => -1
  );
  let lead = 0;

  for (let row = 0; row < counters; row++) {
    if (lead >= buttonCount) {
      break;
    }

    let swap = row;
    while (swap < counters && matrix[swap][lead].n === 0n) {
      swap++;
    }
    if (swap === counters) {
      lead++;
      row--;
      continue;
    }

    const temp = matrix[row];
    matrix[row] = matrix[swap];
    matrix[swap] = temp;
    const pivot = matrix[row][lead];
    for (let column = lead; column <= buttonCount; column++) {
      matrix[row][column] = divRat(matrix[row][column], pivot);
    }
    for (let other = 0; other < counters; other++) {
      if (other === row || matrix[other][lead].n === 0n) {
        continue;
      }
      const factor = matrix[other][lead];
      for (let column = lead; column <= buttonCount; column++) {
        matrix[other][column] = subRat(
          matrix[other][column],
          mulRat(factor, matrix[row][column])
        );
      }
    }
    pivotColumns.push(lead);
    pivotRowByColumn[lead] = row;
    lead++;
  }

  const freeColumns = pivotRowByColumn.flatMap((row, column) =>
    row === -1 ? [column] : []
  );
  const upper = buttons.map((button) =>
    Math.min(...button.map((counter) => target[counter]))
  );

  let best = Number.POSITIVE_INFINITY;
  const choice = Array<number>(freeColumns.length).fill(0);

  const search = (index: number) => {
    if (index === freeColumns.length) {
      let sum = choice.reduce((total, presses) => total + presses, 0);
      for (const column of pivotColumns) {
        const row = pivotRowByColumn[column];
        let value = matrix[row][buttonCount];
        for (let free = 0; free < freeColumns.length; free++) {
          value = subRat(
            value,
            mulRat(matrix[row][freeColumns[free]], rat(BigInt(choice[free])))
          );
        }
        if (value.d !== 1n || value.n < 0n) {
          return;
        }
        sum += Number(value.n);
        if (sum >= best) {
          return;
        }
      }
      best = sum;
      return;
    }

    const limit = upper[freeColumns[index]];
    for (let presses = 0; presses <= limit; presses++) {
      choice[index] = presses;
      search(index + 1);
    }
  };

  search(0);
  return best;
}

function p2(input: string): number | string {
  const machines: Machine[] = lines(input)
    .map((line) => line.split(" "))
    .map(createMachine);

  let total = 0;
  for (const machine of machines) {
    total += fewestPresses(machine.buttonArray, [
      ...machine.targetJoltages.values(),
    ]);
  }

  return total;
}

export default defineSolution({ p1, p2 });

import { defineSolution, blocks } from "@nbbaier/rudolph";
import { sort } from "mathjs";

interface Monkey {
  items: number[];
  operation: { op: string; operand: number | null };
  test: number;
  trueTarget: number;
  falseTarget: number;
  inspections: number;
}

type Monkeys = Map<number, Monkey>;
function parseMonkeys(input: string): Monkeys {
  const monkeyBlocks = blocks(input);
  const monkeys: Monkeys = new Map<number, Monkey>();
  for (const monkeyBlock of monkeyBlocks) {
    const [monkeyId, items, operation, test, trueTarget, falseTarget] =
      monkeyBlock.split("\n");

    const id = Number(monkeyId.split(" ")[1].split(":")[0]);
    const [op, operand] = operation.split("= ")[1].split(" ").slice(1, 3);

    monkeys.set(id, {
      items: items.split(": ")[1].split(", ").map(Number),
      operation: { op, operand: operand === "old" ? null : Number(operand) },
      test: Number(test.split("by ")[1].split(" ")[0]),
      trueTarget: Number(trueTarget.split("to monkey ")[1]),
      falseTarget: Number(falseTarget.split("to monkey ")[1]),
      inspections: 0,
    });
  }

  return monkeys;
}

function execOp(
  old: number,
  { op, operand }: { op: string; operand: number | null }
) {
  const value = operand === null ? old : operand;
  if (operand === null) {
    return old * old;
  }
  return op === "+" ? old + value : old * value;
}

function execTest(value: number, test: number) {
  return value % test === 0;
}

function execRelief(value: number, reflief: number) {
  return Math.floor(value / reflief);
}

function worryModulus(monkeys: Monkeys) {
  let modulus = 1;
  for (const monkey of monkeys.values()) {
    modulus *= monkey.test;
  }
  return modulus;
}

function execTurn(
  id: number,
  relief: number,
  modulus: number,
  monkeys: Monkeys
): Monkeys {
  const monkey = monkeys.get(id);
  if (!monkey) {
    throw new Error(`Monkey ${id} not found`);
  }

  const { items } = monkey;
  while (items.length > 0) {
    const item = items.shift();
    if (item === undefined) {
      break;
    }
    const newItem = execOp(item, monkey.operation);
    const relievedItem = execRelief(newItem, relief);
    const managedItem = relief === 1 ? relievedItem % modulus : relievedItem;
    const testResult = execTest(managedItem, monkey.test);
    const target = testResult ? monkey.trueTarget : monkey.falseTarget;
    monkeys.get(target)?.items.push(managedItem);
    monkey.inspections++;
  }

  return monkeys;
}

function execRounds(
  monkeys: Monkeys,
  relief: number,
  modulus: number,
  rounds: number
): Monkeys {
  let currentMonkeys = monkeys;

  for (let i = 1; i <= rounds; i++) {
    for (const id of monkeys.keys()) {
      currentMonkeys = execTurn(id, relief, modulus, monkeys);
    }
  }
  return currentMonkeys;
}

function solve(input: string, relief: number, rounds: number): number {
  const monkeys = parseMonkeys(input);
  const endMonkeys = execRounds(monkeys, relief, worryModulus(monkeys), rounds);
  const [one, two] = sort(
    [...endMonkeys.values().map((monkey) => monkey.inspections)],
    "desc"
  ).slice(0, 2);
  console.log(one, two);

  return one * two;
}

export default defineSolution({
  p1: (input) => solve(input, 3, 20),
  p2: (input) => solve(input, 1, 10_000),
});

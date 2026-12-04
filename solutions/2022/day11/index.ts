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

function execRelief(value: number) {
  return Math.floor(value / 3);
}

function execTurn(id: number, monkeys: Monkeys): Monkeys {
  const monkey = monkeys.get(id);
  if (!monkey) {
    throw new Error(`Monkey ${id} not found`);
  }

  const { items } = monkey;
  while (items.length > 0) {
    const item = items.shift();
    if (!item) {
      break;
    }
    const newItem = execOp(item, monkey.operation);
    const reliefedItem = execRelief(newItem);
    const testResult = execTest(reliefedItem, monkey.test);
    const target = testResult ? monkey.trueTarget : monkey.falseTarget;
    monkeys.get(target)?.items.push(reliefedItem);
    monkey.inspections++;
  }

  return monkeys;
}

function execRounds(monkeys: Monkeys, rounds: number): Monkeys {
  let currentMonkeys = monkeys;
  for (let i = 1; i <= rounds; i++) {
    for (const id of monkeys.keys()) {
      currentMonkeys = execTurn(id, monkeys);
    }
  }
  return currentMonkeys;
}

function p1(input: string): number | string {
  const monkeys = parseMonkeys(input);
  const endMonkeys = execRounds(monkeys, 20);
  return sort(
    [...endMonkeys.values().map((monkey) => monkey.inspections)],
    "desc"
  )
    .slice(0, 2)
    .reduce((a, b) => a * b, 1);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

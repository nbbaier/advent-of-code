import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars } from "@/utils";

/**
 * Represents a problem with an input and expected output.
 *
 * @typedef {Object} Problem
 * @property {number[]} input - An array of numbers representing the input for the problem.
 * @property {number} output - The expected output for the given input.
 */
interface Problem {
  input: number[];
  output: number;
}

/**
 * Evaluates an expression based on the provided input numbers and operation set.
 *
 * @param input - An array of numbers to be used in the evaluation.
 * @param opSet - An array of strings representing the operations to be applied between the numbers.
 *                Supported operations are:
 *                - "+" for addition
 *                - "||" for concatenation (numbers are concatenated as strings)
 *                - Any other string for multiplication
 * @returns The result of evaluating the expression.
 */
function evalExpr(input: number[], opSet: string[]): number {
  let res = input[0];

  for (let i = 0; i < opSet.length; i++) {
    const op = opSet[i];
    if (op === "+") {
      res += input[i + 1];
    } else if (op === "||") {
      res = Number(`${res}${input[i + 1]}`);
    } else {
      res *= input[i + 1];
    }
  }

  return res;
}

function parse(input: string): Problem[] {
  return lines(input).map((line) => {
    const [output, input] = line.split(":");
    return {
      input: input.trim().split(" ").map(Number),
      output: Number(output),
    };
  });
}

function generateOpSets(n: number, ops: string[]): string[][] {
  const operators: number = n - 1;
  const totalCombinations: number = ops.length ** operators;

  const combinations: string[][] = [];
  for (let i = 0; i < totalCombinations; i++) {
    const opDigits = i.toString(ops.length).padStart(operators, "0");
    const opCombination = chars(opDigits).map(
      (digit) => ops[Number.parseInt(digit, 10)]
    );
    combinations.push(opCombination);
  }

  return combinations;
}

function p1(input: string) {
  const problems = parse(input);

  const safe: Problem[] = [];
  for (const problem of problems) {
    const { input, output } = problem;
    const opSets = generateOpSets(input.length, ["*", "+"]);
    for (const opSet of opSets) {
      if (evalExpr(input, opSet) === output) {
        safe.push(problem);
        break;
      }
    }
  }

  return safe.reduce((acc, { output }) => acc + output, 0);
}

function p2(input: string) {
  const problems = parse(input);

  const safe: Problem[] = [];
  for (const problem of problems) {
    const { input, output } = problem;
    const opSets = generateOpSets(input.length, ["*", "+", "||"]);
    for (const opSet of opSets) {
      if (evalExpr(input, opSet) === output) {
        safe.push(problem);
        break;
      }
    }
  }

  return safe.reduce((acc, { output }) => acc + output, 0);
}

export default defineSolution({ p1, p2 });

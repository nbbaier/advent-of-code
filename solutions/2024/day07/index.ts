import { defineSolution, lines } from "@nbbaier/rudolph";

import { cartesianProduct } from "@/utils";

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

function solve(input: string, operators: string[]): number {
  return parse(input)
    .filter(({ input: values, output }) => {
      const pools = Array.from(
        { length: Math.max(0, values.length - 1) },
        () => operators
      );
      for (const operations of cartesianProduct(pools)) {
        if (evalExpr(values, operations) === output) {
          return true;
        }
      }
      return false;
    })
    .reduce((total, problem) => total + problem.output, 0);
}
export default defineSolution({
  p1: (input) => solve(input, ["*", "+"]),
  p2: (input) => solve(input, ["*", "+", "||"]),
});

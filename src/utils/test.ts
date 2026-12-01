import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { expect, test, describe } from "vitest";

import type { TestData, TestMap } from "@/types";
import { loadFile } from "@/utils";

/**
 * Creates a map of test data from an array of examples.
 *
 * @param examples - An array of test data objects.
 * @returns A map where each key is either the name of the test data object or a string
 *          representation of its input and output, and each value is the corresponding test data object.
 */
export function createTestMap(
  examples: TestData[],
  options?: { warnOnZero?: boolean }
): TestMap {
  const testMap: TestMap = new Map();
  const warnOnZero = options?.warnOnZero ?? false;

  for (const obj of examples) {
    if (warnOnZero && obj.output === 0) {
      console.warn(
        `\u001B[33m⚠ Warning: Test "${obj.name || "unnamed"}" has output: 0 (placeholder value)\u001B[0m`
      );
    }
    const testKey = obj.name ? obj.name : `${obj.input} = ${obj.output}`;
    testMap.set(testKey, obj);
  }

  return testMap;
}

/**
 * Runs a set of tests based on the provided test map and solution functions.
 *
 * @param testMap - A map where the keys are test names and the values are test data containing input and expected output.
 * @param solution - An object containing two solution functions, one for part 1 (`p1`) and one for part 2 (`p2`).
 * @param part - Specifies which part of the solution to test, either "p1" or "p2".
 */
export function createTestSet(
  testMap: TestMap,
  solution: {
    p1?: (input: string) => string | number;
    p2?: (input: string) => string | number;
  },
  part: "p1" | "p2"
) {
  const partFn = solution[part];
  if (!partFn) {
    throw new Error(`Solution part ${part} is not defined`);
  }
  return test.each([...testMap.keys()])("%s", (key) => {
    const { input, output } = testMap.get(key) as TestData;
    expect(partFn(input)).toEqual(output);
  });
}

function callerDirectory(): string {
  const originalPrepare = Error.prepareStackTrace;
  try {
    Error.prepareStackTrace = (_error, stack) => stack;
    const error = new Error(
      "Unable to resolve the directory runTests was called from"
    );
    Error.captureStackTrace(error, runTests);
    const stack = error.stack as unknown as {
      getFileName: () => string | null;
    }[];
    const fileName = stack[0]?.getFileName();
    if (!fileName) {
      throw new Error(
        "Unable to resolve the directory runTests was called from"
      );
    }
    const filePath = fileName.startsWith("file:")
      ? fileURLToPath(fileName)
      : fileName;
    return path.dirname(filePath);
  } finally {
    Error.prepareStackTrace = originalPrepare;
  }
}

export async function runTests({
  partOne,
  partTwo,
  sampleFilename = "sample.txt",
}: {
  partOne: number | string;
  partTwo: number | string;
  sampleFilename?: string;
}) {
  const dirname = callerDirectory();
  const day = Number.parseInt(path.basename(dirname).slice(3), 10);
  const input = loadFile(path.resolve(dirname, sampleFilename));
  const solutionModule = await import(
    pathToFileURL(path.join(dirname, "index.ts")).href
  );
  const solution = solutionModule.default as {
    p1?: (input: string) => string | number;
    p2?: (input: string) => string | number;
  };

  const t1 = createTestMap([{ name: `part 1`, input, output: partOne }]);
  const t2 = createTestMap([{ name: `part 2`, input, output: partTwo }]);

  describe(`day ${day}`, () => {
    createTestSet(t1, solution, "p1");
    createTestSet(t2, solution, "p2");
  });
}

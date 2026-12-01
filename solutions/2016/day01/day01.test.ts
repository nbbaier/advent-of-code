import { describe } from "vitest";

import type { TestData, TestMap } from "@/types";
import { getDayPath } from "@/utils";
import { createTestMap, createTestSet } from "@/utils/test";

import solution from ".";

const year = "2015";
const day = "01";
const _dayPath = getDayPath(year, day);

const examples1: TestData[] = [
  { input: "R2, L3", output: 5 },
  { input: "R2, R2, R2", output: 2 },
  { input: "R5, L5, R5, R3", output: 12 },
];

const examples2: TestData[] = [{ input: "R8, R4, R4, R8", output: 0 }];

const testMap1: TestMap = createTestMap(examples1);
const testMap2: TestMap = createTestMap(examples2);

describe("day 01 part 1", () => {
  createTestSet(testMap1, solution, "p1");
});

describe("day 01 part 2", () => {
  createTestSet(testMap2, solution, "p2");
});

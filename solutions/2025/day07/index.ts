import { charGrid, defineSolution } from "@nbbaier/rudolph";

import { increment, sum } from "@/utils";

const isInside = (pos: number, width: number): boolean =>
  pos >= 0 && pos < width;

const randomLeftRight = (col: number): number =>
  Math.random() < 0.5 ? col - 1 : col + 1;

function p1(input: string): number | string {
  const rows = charGrid(input);
  const width = rows[0].length;
  const startRow = rows.findIndex((row) => row.includes("S"));
  const startCol = rows[startRow].indexOf("S");

  let activeColumns = new Set<number>([startCol]);
  let splitCount = 0;

  for (const row of rows.slice(startRow + 1)) {
    const nextColumns = new Set<number>();
    for (const col of activeColumns) {
      if (row[col] === "^") {
        splitCount++;
        const leftCol = col - 1;
        const rightCol = col + 1;
        if (isInside(leftCol, width)) {
          nextColumns.add(leftCol);
        }
        if (isInside(rightCol, width)) {
          nextColumns.add(rightCol);
        }
      } else {
        nextColumns.add(col);
      }
    }
    activeColumns = nextColumns;
  }

  return splitCount;
}

function p2(input: string): number | string {
  const rows = charGrid(input);
  const startRow = rows.findIndex((row) => row.includes("S"));
  const startCol = rows[startRow].indexOf("S");
  let stateMap: Map<number, number> = new Map<number, number>([[startCol, 1]]);

  for (const row of rows.slice(startRow + 1)) {
    const activeColumns = stateMap.entries();
    const nextStateMap: Map<number, number> = new Map<number, number>();
    for (const [col, count] of activeColumns) {
      if (row[col] === "^") {
        const leftCol = col - 1;
        const rightCol = col + 1;
        increment(nextStateMap, leftCol, count);
        increment(nextStateMap, rightCol, count);
      } else {
        increment(nextStateMap, col, count);
      }
    }
    stateMap = nextStateMap;
  }

  return sum(stateMap.values());
}

export default defineSolution({ p1, p2 });

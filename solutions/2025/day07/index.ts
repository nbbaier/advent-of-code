import { charGrid, defineSolution } from "@nbbaier/rudolph";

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
        nextStateMap.set(leftCol, (nextStateMap.get(leftCol) ?? 0) + count);
        nextStateMap.set(rightCol, (nextStateMap.get(rightCol) ?? 0) + count);
      } else {
        nextStateMap.set(col, (nextStateMap.get(col) ?? 0) + count);
      }
    }
    stateMap = nextStateMap;
  }

  return [...stateMap.values()].reduce((a, b) => a + b, 0);
}

export default defineSolution({ p1, p2 });

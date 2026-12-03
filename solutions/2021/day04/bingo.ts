import type { Point } from "@/utils";
import { Grid } from "@/utils";

export interface Square {
  value: number;
  marked: boolean;
}

export function markNumber(number: number, card: Grid<Square>) {
  for (const [point, square] of card.entries()) {
    if (square.value === number) {
      square.marked = true;
    }
  }
}

export function checkForBingo(
  card: Grid<Square>,
  bingoCombinations: Point[][]
) {
  for (const combination of bingoCombinations) {
    if (combination.every((point) => card.get(point)?.marked)) {
      return true;
    }
  }
  return false;
}

const bingoRows = [
  [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 3, y: 0 },
    { x: 4, y: 0 },
  ],
  [
    { x: 0, y: 1 },
    { x: 1, y: 1 },
    { x: 2, y: 1 },
    { x: 3, y: 1 },
    { x: 4, y: 1 },
  ],
  [
    { x: 0, y: 2 },
    { x: 1, y: 2 },
    { x: 2, y: 2 },
    { x: 3, y: 2 },
    { x: 4, y: 2 },
  ],
  [
    { x: 0, y: 3 },
    { x: 1, y: 3 },
    { x: 2, y: 3 },
    { x: 3, y: 3 },
    { x: 4, y: 3 },
  ],
  [
    { x: 0, y: 4 },
    { x: 1, y: 4 },
    { x: 2, y: 4 },
    { x: 3, y: 4 },
    { x: 4, y: 4 },
  ],
];

const bingoColumns = [
  [
    { x: 0, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: 2 },
    { x: 0, y: 3 },
    { x: 0, y: 4 },
  ],
  [
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 1, y: 2 },
    { x: 1, y: 3 },
    { x: 1, y: 4 },
  ],
  [
    { x: 2, y: 0 },
    { x: 2, y: 1 },
    { x: 2, y: 2 },
    { x: 2, y: 3 },
    { x: 2, y: 4 },
  ],
  [
    { x: 3, y: 0 },
    { x: 3, y: 1 },
    { x: 3, y: 2 },
    { x: 3, y: 3 },
    { x: 3, y: 4 },
  ],
  [
    { x: 4, y: 0 },
    { x: 4, y: 1 },
    { x: 4, y: 2 },
    { x: 4, y: 3 },
    { x: 4, y: 4 },
  ],
];

export const bingoCombinations = [...bingoRows, ...bingoColumns];

export class BingoCard extends Grid<Square> {
  private bingoCombinations: Point[][];
  constructor(cells: readonly (readonly Square[])[]) {
    super(cells);
    this.bingoCombinations = [...bingoRows, ...bingoColumns];
  }
  getMarkedNumbers() {
    return this.findAll((s) => s.marked).map((p) => this.get(p)?.value);
  }
  getUnmarked() {
    return this.findAll((s) => !s.marked).map((p) => this.get(p)?.value);
  }
  markNumber(number: number) {
    for (const [point, square] of this.entries()) {
      if (square.value === number) {
        square.marked = true;
      }
    }
  }
  checkForBingo() {
    if (
      this.bingoCombinations.some((combination) =>
        combination.every((p) => this.get(p)?.marked)
      )
    ) {
      return {
        bingo: true,
        combination: this.bingoCombinations.find((combination) =>
          combination.every((p) => this.get(p)?.marked)
        ),
      };
    }
    return { bingo: false, combination: undefined };
  }
}

export function playBingo(
  bingoNumbers: number[],
  bingoCards: BingoCard[]
): { card: BingoCard; number: number } | undefined {
  for (const number of bingoNumbers) {
    for (const card of bingoCards) {
      card.markNumber(number);
      if (card.checkForBingo().bingo) {
        return { card, number };
      }
    }
  }
}

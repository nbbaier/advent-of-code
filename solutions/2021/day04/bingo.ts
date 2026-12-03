import type { Point } from "@/utils";
import { Grid } from "@/utils";

export interface Square {
  value: number;
  marked: boolean;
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
  public won: boolean = false;
  public winningNumber: number | undefined;

  constructor(cells: readonly (readonly Square[])[]) {
    super(cells);
    this.bingoCombinations = [...bingoRows, ...bingoColumns];
  }
  getMarkedNumbers(): number[] {
    return this.findAll((s) => s.marked).map((p) => this.get(p)?.value ?? 0);
  }
  getUnmarked(): number[] {
    return this.findAll((s) => !s.marked).map((p) => this.get(p)?.value ?? 0);
  }
  markNumber(number: number) {
    for (const [point, square] of this.entries()) {
      if (square.value === number) {
        square.marked = true;
      }
    }
  }
  checkForBingo() {
    return this.bingoCombinations.some((combination) =>
      combination.every((p) => this.get(p)?.marked)
    );
  }
  win(number: number) {
    this.winningNumber = number;
    this.won = true;
  }
}

export function playBingo(
  bingoNumbers: number[],
  bingoCards: BingoCard[],
  stopAt: number
): BingoCard[] {
  const winningCards = [];
  for (const number of bingoNumbers) {
    for (const card of bingoCards.filter((card) => !card.won)) {
      card.markNumber(number);
      if (card.checkForBingo()) {
        card.win(number);
        winningCards.push(card);
        if (winningCards.length === stopAt) {
          return winningCards;
        }
      }
    }
  }
  return winningCards;
}

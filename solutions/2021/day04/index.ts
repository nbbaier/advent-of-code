import { blocks, defineSolution, lines } from "@nbbaier/rudolph";

import { BingoCard, playBingo } from "./bingo";

function parse(input: string): {
  bingoNumbers: number[];
  bingoCards: BingoCard[];
} {
  const [numbers, ...grids] = blocks(input);
  return {
    bingoNumbers: numbers.split(",").map(Number),
    bingoCards: grids.map(
      (g) =>
        new BingoCard(
          lines(g).map((l) =>
            l
              .split(" ")
              .filter((c) => c !== "")
              .map((c) => ({ value: Number(c), marked: false }))
          )
        )
    ),
  };
}

function p1(input: string): number | string {
  const { bingoNumbers, bingoCards } = parse(input);

  const winningCard = playBingo(bingoNumbers, bingoCards, 1)[0];
  let total = 0;
  if (winningCard) {
    const unmarkedTotal = winningCard
      .getUnmarked()
      .reduce((acc, v) => acc + v, 0);
    const winningNumber = winningCard.winningNumber ?? 0;
    total = unmarkedTotal * winningNumber;
  }

  return total;
}

function p2(input: string): number | string {
  const { bingoNumbers, bingoCards } = parse(input);

  const winningCards = playBingo(bingoNumbers, bingoCards, bingoCards.length);

  const lastWinningCard = winningCards.at(-1);
  let total = 0;
  if (lastWinningCard) {
    const unmarkedTotal = lastWinningCard
      .getUnmarked()
      .reduce((acc, v) => acc + v, 0);
    const winningNumber = lastWinningCard.winningNumber ?? 0;
    total = unmarkedTotal * winningNumber;
  }

  return total;
}

export default defineSolution({ p1, p2 });

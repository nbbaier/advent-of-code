import { blocks, defineSolution, lines } from "@nbbaier/rudolph";

import { BingoCard, playBingo } from "./bingo";

function p1(input: string): number | string {
  const [numbers, ...grids] = blocks(input);

  const bingoCards = grids.map(
    (g) =>
      new BingoCard(
        lines(g)
          .map((l) => l.split(" ").filter((c) => c !== ""))
          .map((l) => l.map((c) => ({ value: Number(c), marked: false })))
      )
  );

  const bingoNumbers = numbers.split(",").map(Number);

  const winningCard = playBingo(bingoNumbers, bingoCards);
  let total = 0;
  if (winningCard) {
    const { card, number } = winningCard;
    const unmarkedTotal = (card.getUnmarked() as number[]).reduce(
      (acc, v) => acc + v,
      0
    );
    total = unmarkedTotal * number;
  }

  return total;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

import { defineSolution, lines } from "@nbbaier/rudolph";

const points = (n: number) => (n === 0 ? 0 : 2 ** (n - 1));

const getNumbers = (str: string) =>
  new Set(
    str
      .split(" ")
      .filter((n) => n !== "")
      .map(Number)
  );

function p1(_input: string): number | string {
  const cards = lines(_input).map((line) => line.split(": ")[1].split(" | "));

  let totalPoints = 0;

  for (const card of cards) {
    const winningNumbers = getNumbers(card[0]);
    const yourNumbers = getNumbers(card[1]);

    totalPoints += points(winningNumbers.intersection(yourNumbers).size);
  }

  return totalPoints;
}

interface Card {
  id: number;
  winningNumbers: Set<number>;
  yourNumbers: Set<number>;
}

function p2(_input: string): number | string {
  const cards = lines(_input).map((line) => line.split(": ")[1].split(" | "));

  const baseCards = cards.map((card, index) => ({
    id: index + 1,
    winningNumbers: getNumbers(card[0]),
    yourNumbers: getNumbers(card[1]),
  }));

  const unprocessedCards: Card[] = baseCards;
  const stackOfCards: Card[] = [];

  while (unprocessedCards.length > 0) {
    const card = unprocessedCards.shift();

    if (card) {
      stackOfCards.push(card);

      const matches = card.winningNumbers.intersection(card.yourNumbers).size;

      if (matches > 0) {
        for (let i = 1; i <= matches; i++) {
          unprocessedCards.push(baseCards.find((c) => c.id === card.id + i)!);
        }
      }
    }
  }

  return stackOfCards.length;
}

export default defineSolution({ p1, p2 });

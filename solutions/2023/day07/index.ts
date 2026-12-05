import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars, frequencies, sum } from "@/utils";

const labelValues = new Map<string, number>([
  ["A", 14],
  ["K", 13],
  ["Q", 12],
  ["J", 11],
  ["T", 10],
  ["9", 9],
  ["8", 8],
  ["7", 7],
  ["6", 6],
  ["5", 5],
  ["4", 4],
  ["3", 3],
  ["2", 2],
]);

const handTypes = [
  {
    name: "Five of a kind",
    check: (hand: string[]) => [...frequencies(hand).keys()].length === 1,
    rank: 7,
  },
  {
    name: "Four of a kind",
    check: (hand: string[]) =>
      [...frequencies(hand).values()].some((count) => count === 4),
    rank: 6,
  },
  {
    name: "Full house",
    check: (hand: string[]) =>
      [...frequencies(hand).values()].some((count) => count === 3) &&
      [...frequencies(hand).values()].some((count) => count === 2),
    rank: 5,
  },
  {
    name: "Three of a kind",
    check: (hand: string[]) =>
      [...frequencies(hand).values()].some((count) => count === 3) &&
      [...frequencies(hand).keys()].length === 3,
    rank: 4,
  },
  {
    name: "Two pair",
    check: (hand: string[]) =>
      [...frequencies(hand).values()].some((count) => count === 2) &&
      [...frequencies(hand).values()].some((count) => count === 2) &&
      [...frequencies(hand).keys()].length === 3,
    rank: 3,
  },
  {
    name: "One pair",
    check: (hand: string[]) =>
      hand.some((label) => hand.filter((l) => l === label).length === 2) &&
      [...frequencies(hand).keys()].length === 4,
    rank: 2,
  },
  {
    name: "High card",
    check: (hand: string[]) =>
      [...frequencies(hand).keys()].length === hand.length,
    rank: 1,
  },
];

function getHandtypeRank(hand: string[]): { rank: number; name: string } {
  for (const handType of handTypes) {
    if (handType.check(hand)) {
      return { rank: handType.rank, name: handType.name };
    }
  }

  return { rank: 0, name: "unknown" };
}

function rankByHand(aHand: string[], bHand: string[]): number {
  for (let i = 0; i < aHand.length; i++) {
    const difference = labelValues.get(aHand[i])! - labelValues.get(bHand[i])!;
    if (difference !== 0) {
      return difference;
    }
  }

  return 0;
}

function p1(input: string): number | string {
  const hands = lines(input).map((line) => ({
    hand: chars(line.split(" ")[0]),
    bid: Number.parseInt(line.split(" ")[1], 10),
  }));

  hands.sort(
    (a, b) =>
      getHandtypeRank(a.hand).rank - getHandtypeRank(b.hand).rank ||
      rankByHand(a.hand, b.hand)
  );

  return sum(hands.map((hand, key) => hand.bid * (key + 1)));
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

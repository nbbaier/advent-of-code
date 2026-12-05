import { chars, frequencies } from "@/utils";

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

for (const handType of handTypes) {
  console.log(handType.name, handType.check(chars("32T3K")));
}

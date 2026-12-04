import { defineSolution, lines } from "@nbbaier/rudolph";
import { max, sum } from "mathjs";

function getColorCounts(game: string) {
  const regexes = {
    green: /(?<green>\d+) green/g,
    red: /(?<red>\d+) red/g,
    blue: /(?<blue>\d+) blue/g,
  };

  return {
    green: [...game.matchAll(regexes.green!)].map((match) =>
      Number(match.groups?.green ?? 0)
    ),
    red: [...game.matchAll(regexes.red!)].map((match) =>
      Number(match.groups?.red ?? 0)
    ),
    blue: [...game.matchAll(regexes.blue!)].map((match) =>
      Number(match.groups?.blue ?? 0)
    ),
  };
}

function p1(input: string): number | string {
  const games = lines(input).map((game) => game.split(": ")[1]);
  const maxCounts = { green: 13, red: 12, blue: 14 };
  const gameCounts = games
    .map((game, key) => [key + 1, getColorCounts(game)])
    .filter(([_, counts]) =>
      Object.entries(counts).every(
        ([color, count]) =>
          max(count) <= maxCounts[color as keyof typeof maxCounts]
      )
    );
  return sum(gameCounts.map(([key]) => Number(key)));
}

function p2(input: string): number | string {
  const games = lines(input).map((game) => game.split(": ")[1]);
  const gameCounts = games.map(getColorCounts);
  const power = gameCounts.map((count) =>
    Object.values(count)
      .map((count) => max(count))
      .reduce((a, b) => a * b, 1)
  );
  return sum(power);
}

export default defineSolution({ p1, p2 });

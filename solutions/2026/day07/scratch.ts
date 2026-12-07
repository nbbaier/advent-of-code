import { lines } from "@nbbaier/rudolph";

const input = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

const atRegex = /^(?<location>[A-Z]*) is at (?<x>\d+),(?<y>\d+)/;
const fromRegex =
  /^(?<location>[A-Z]*) is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]*)/;
const betweenRegex =
  /^(?<location>[A-Z]*) is between (?<a>[A-Z]*) and (?<b>[A-Z]*)/;

for (const line of lines(input)) {
  console.log("--------------------------------");
  console.log(line);
  const atMatch = line.match(atRegex) || null;
  console.log(atMatch || "no at match");
  const fromMatch = line.match(fromRegex) || null;
  console.log(fromMatch || "no from match");
  const betweenMatch = line.match(betweenRegex) || null;
  console.log(betweenMatch || "no between match");
}

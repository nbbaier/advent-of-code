import { defineSolution, lines } from "@nbbaier/rudolph";
import { match, P } from "ts-pattern";

import { pointKey } from "@/utils";
import type { Point } from "@/utils";

const atRegex = /^(?<location>[A-Z]*) is at (?<x>\d+),(?<y>\d+)/;
const fromRegex =
  /^(?<location>[A-Z]*) is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]*)/;
const betweenRegex =
  /^(?<location>[A-Z]*) is between (?<a>[A-Z]*) and (?<b>[A-Z]*)/;

interface FromInstruction {
  type: "from";
  raw: string;
  location: string;
  from: string;
  dx: number;
  dy: number;
}

interface BetweenInstruction {
  type: "between";
  raw: string;
  location: string;
  a: string;
  b: string;
}

type Instruction = FromInstruction | BetweenInstruction;

function parse(input: string) {
  const instructions: Instruction[] = [];
  const locations = new Map<string, Point>();
  const realLocations: string[] = [];
  for (const line of lines(input)) {
    match(line)
      .with(P.string.regex(atRegex), (line) => {
        const match = line.match(atRegex)!;
        realLocations.push(match.groups!.location!);
        locations.set(match.groups!.location!, {
          x: Number.parseInt(match.groups!.x!, 10),
          y: Number.parseInt(match.groups!.y!, 10),
        });
      })
      .with(P.string.regex(fromRegex), (line) => {
        const match = line.match(fromRegex)!;
        realLocations.push(match.groups!.location!);
        const instruction: FromInstruction = {
          type: "from",
          raw: line,
          location: match.groups!.location!,
          from: match.groups!.from!,
          dx: Number.parseInt(match.groups!.dx!, 10),
          dy: Number.parseInt(match.groups!.dy!, 10),
        };
        instructions.push(instruction);
      })
      .with(P.string.regex(betweenRegex), (line) => {
        const match = line.match(betweenRegex)!;
        realLocations.push(match.groups!.location!);
        const instruction: BetweenInstruction = {
          type: "between",
          raw: line,
          location: match.groups!.location!,
          a: match.groups!.a!,
          b: match.groups!.b!,
        };
        instructions.push(instruction);
      }).exhaustive;
  }
  return { instructions, locations, realLocations };
}

function p1(_input: string): number | string {
  const { instructions, locations, realLocations } = parse(_input);
  const parsed: Instruction[] = [];

  const isReal = (location: string) => realLocations.includes(location);

  while (instructions.length > 0 && !locations.has("SHOVEL")) {
    const instruction = instructions.shift();

    if (instruction?.type === "from") {
      if (!isReal(instruction.from)) {
        parsed.push(instruction);
        continue;
      }
      if (!locations.has(instruction.from)) {
        instructions.push(instruction);
        continue;
      }
      const from = locations.get(instruction.from)!;
      const toPoint = {
        x: from.x + instruction.dx,
        y: from.y + instruction.dy,
      };
      locations.set(instruction.location, toPoint);
      parsed.push(instruction);
    }
    if (instruction?.type === "between") {
      if (!isReal(instruction.a) || !isReal(instruction.b)) {
        parsed.push(instruction);
        continue;
      }
      if (!locations.has(instruction.a) || !locations.has(instruction.b)) {
        instructions.push(instruction);
        continue;
      }
      const a = locations.get(instruction.a)!;
      const b = locations.get(instruction.b)!;
      const toPoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      locations.set(instruction.location, toPoint);
      parsed.push(instruction);
    }
  }

  const shovel = locations.get("SHOVEL");

  return pointKey(shovel!);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

import crypto from "node:crypto";

import { defineSolution } from "@nbbaier/rudolph";

function findPassword(doorId: string, ordered: boolean = true): string {
  const password: { s: string; i: number }[] = [];
  let index = 0;

  while (password.length < 8) {
    const candidate = `${doorId}${index}`;
    const hash = crypto.createHash("md5").update(candidate).digest("hex");
    if (hash.startsWith("00000")) {
      if (ordered) {
        const item = {
          s: hash[5],
          i: index,
        };
        password.push(item);
        console.log(`found ${hash[5]} at index ${index}`);
      } else {
        const position = Number.parseInt(hash[5], 10);
        if (
          position < 8 &&
          !Number.isNaN(position) &&
          position !== password.find((p) => p.i === position)?.i
        ) {
          const item = {
            s: hash[6],
            i: position,
          };
          password.push(item);
          console.log(`found ${hash[6]} at position ${position}`);
        }
      }
    }
    index += 1;
  }
  return password
    .sort((a, b) => a.i - b.i)
    .map((p) => p.s)
    .join("");
}

function p1(input: string): number | string {
  return findPassword(input);
}

function p2(input: string): number | string {
  return findPassword(input, false);
}

export default defineSolution({ p1, p2 });

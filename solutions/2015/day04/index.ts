import crypto from "node:crypto";

import { defineSolution } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  let n = 1;
  while (true) {
    const hash = crypto.createHash("md5").update(`${input}${n}`).digest("hex");
    if (hash.startsWith("00000")) {
      return n;
    }
    n++;
  }
}

function p2(input: string): number | string {
  let n = 1;
  while (true) {
    const hash = crypto.createHash("md5").update(`${input}${n}`).digest("hex");
    if (hash.startsWith("000000")) {
      return n;
    }
    n++;
  }
}

export default defineSolution({ p1, p2 });

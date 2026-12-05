const inputs = [`1111`, `1122`, `1234`, `91212129`];

function solve(input: string): number {
  const digits = input.trim().split("").map(Number);
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    if (i === digits.length - 1) {
      if (digits[0] === digits[i]) {
        total += digits[i];
      }
      continue;
    }
    if (input[i] === input[i + 1]) {
      total += Number(input[i]);
    }
  }
  return total;
}

for (const input of inputs) {
  console.log(solve(input));
}

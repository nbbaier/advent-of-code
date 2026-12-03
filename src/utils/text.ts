/** Removes trailing line endings while preserving spaces and internal newlines. */
export function chars(input: string): string[] {
  return input.replace(/(?:\r?\n)+$/, "").split("");
}

/** Checks if a string is a repeated substring. */
export function repeatedSubstring(input: string): boolean {
  return (input + input).slice(1, -1).includes(input);
}

import fs from "node:fs";

export * from "./solutions";

const OUTPUT_DIR = process.env.OUTPUT_DIR || "./solutions";

/**
 * Reads the content of a file synchronously and returns it as a string.
 *
 * @param filePath - The path to the file to be read.
 * @returns The content of the file as a string.
 */
export function loadFile(filePath: string) {
  return fs.readFileSync(filePath).toString();
}

/**
 * Generates the file path for a specific day's challenge in the Advent of Code event.
 *
 * @param year - The year of the Advent of Code event.
 * @param day - The day of the challenge within the event.
 * @returns The file path string for the specified day's challenge.
 */
export function getDayPath(year: string, day: string): string {
  return `./${OUTPUT_DIR}/${year}/day${day.padStart(2, "0")}`;
}

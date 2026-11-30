import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer joke: the punch lands in the last few words.
// Fixed text, no randomness, no clock, no reads outside this file.
const joke =
  "I commented out the failing test, and the dashboard turned green before my coffee cooled.";

if (joke.length === 0 || joke.length > 140 || joke.trim() !== joke) {
  throw new Error("joke must be 1-140 characters, single line, no edge whitespace");
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, joke, "utf8");

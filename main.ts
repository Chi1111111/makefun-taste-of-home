// Taste of Home: One Line, One Trick — entry program.
// It writes the submitted one-liner to entry.txt inside
// MAKEFUN_OUTPUT_DIR (the grader mounts the repo read-only),
// then reads it back and checks the one-line limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const submittedLine =
  "Mum's tomato egg noodles: fry the tomatoes until they collapse into jam, then add one spoon of the noodle water — that's the taste of being called in from the rain.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 200) {
  throw new Error("the entry must be one line of at most 200 characters");
}
console.log(`Tomato egg noodle line ready (${submittedLine.length} characters):`);
console.log(submittedLine);

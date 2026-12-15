// Running late, but make it a deposition.
// One-line entry for the make.fun Growth bounty; Node strips the types.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LATE_LINE: string =
  "At 7:15 my landlord needed 2 witnesses for the boiler, so I held a flashlight 40 minutes while Mrs. Chen told the pipes about her 1989 divorce; I'm late, initialing page 6 of my boiler-custody copy.";

function gateCheck(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be exactly one line");
  }
  const size = [...line].length;
  if (size < 1 || size > 200) {
    throw new Error(`gate: entry length ${size} is outside 1-200 characters`);
  }
}

function deposit(line: string): string {
  const destinations = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastProblem: unknown = null;
  for (const target of destinations) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line + "\n", "utf8");
      return target;
    } catch (problem) {
      lastProblem = problem;
    }
  }
  throw lastProblem instanceof Error ? lastProblem : new Error("could not write entry.txt");
}

gateCheck(LATE_LINE);
const writtenTo = deposit(LATE_LINE);
// Mirror locally too, so the artifact is inspectable wherever this ran.
try {
  const mirror = join(process.cwd(), "output", "entry.txt");
  if (mirror !== writtenTo) {
    mkdirSync(dirname(mirror), { recursive: true });
    writeFileSync(mirror, LATE_LINE + "\n", "utf8");
  }
} catch {
  // The primary write above already satisfied the gate.
}
console.log(LATE_LINE);
console.log(`length: ${[...LATE_LINE].length} characters`);
console.log(`written: ${writtenTo}`);

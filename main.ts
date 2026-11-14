import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

interface VerseSection {
  readonly lines: readonly string[];
}

const SECTIONS: readonly VerseSection[] = [
  {
    "lines": [
      "Passive Voice"
    ]
  },
  {
    "lines": [
      "I told the assistant what I saw on dock four:",
      "the rusted pin, the oil slick by the ramp,",
      "the foreman waving Tomas up the plank at two a.m."
    ]
  },
  {
    "lines": [
      "In four seconds it returned a clean statement,",
      "balanced, unassailable:",
      "\"An operational variance occurred near bay four.\"",
      "Nobody shouted. Nobody limped.",
      "Every corner sanded down to keep my badge clean."
    ]
  },
  {
    "lines": [
      "Ready to submit, the prompt offered."
    ]
  },
  {
    "lines": [
      "I sat in my truck under the lot lamp,",
      "thumb hovering above my own name.",
      "If a smoother tongue tells what I saw,",
      "I wasn't even standing on that dock."
    ]
  },
  {
    "lines": [
      "I cleared the box and typed it slow on cracked glass—",
      "two commas wrong, the serial number missing,",
      "and Tomas's name spelled the way he spells it."
    ]
  }
];

function renderPoem(): string {
  const body = SECTIONS.map((s) => s.lines.join("\n")).join("\n\n");
  const codePoints = [...body].length;
  if (codePoints < 1 || codePoints > 1000 || !body.trim()) {
    throw new Error(`Invalid entry size: ${codePoints}`);
  }
  return body;
}

async function main(): Promise<void> {
  const dest = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(dest, { recursive: true });
  await writeFile(join(dest, "entry.txt"), Buffer.from(renderPoem(), "utf8"));
}

await main();

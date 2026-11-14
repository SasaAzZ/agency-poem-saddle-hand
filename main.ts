import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

type Section = { heading?: string; lines: string[] };

const SECTIONS: Section[] = [
  { heading: "The Saddle Hand", lines: [] },
  {
    lines: [
      "For three blocks my knuckles kept her level,",
      "nudged an inch away from every curb,",
      "catching the wobble before she felt the lean—",
      "sure that caution was the same as care.",
    ],
  },
  {
    lines: [
      "Even when the chain found its steady hum,",
      "my fingers stayed hooked beneath the saddle's lip,",
      "steadier for my own nerves than hers,",
      "unready to trust a wheel I couldn't brake.",
    ],
  },
  {
    lines: [
      "At the corner oak the bike pulled clear.",
      "My open palm closed on nothing but warm air,",
      "light as a pocket turned inside out—",
      "watching her wobble once, correct, and climb",
    ],
  },
  {
    lines: [
      "the hill alone: not safer for my grip,",
      "only free of it.",
    ],
  },
];

function formatText(): string {
  const chunks = SECTIONS.map((s) => (s.heading ? s.heading : s.lines.join("\n")));
  const poem = chunks.join("\n\n");
  const cpLen = [...poem].length;
  if (cpLen < 1 || cpLen > 1000) {
    throw new RangeError(`Code points out of range: ${cpLen}`);
  }
  return poem;
}

async function run(): Promise<void> {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), Buffer.from(formatText(), "utf8"));
}

await run();

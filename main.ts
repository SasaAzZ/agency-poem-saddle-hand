import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POEM: string = "The Smoker Burlap\n\nThe hive sensor reads acoustic frequency every four minutes:\nhumidity thirty-eight percent, cluster heat thirty-four.\nThe recommendation flashed yellow on my phone:\nColony Four non-viable; combine with Hive Two.\n\nI stuffed the tin smoker with pine needles and burlap,\npumped the leather bellows until white smoke billowed,\nand pried the outer cover with the hive tool bare-handed.\nThe wind off the orchard smelled of winter.\n\nThe bees hung in a tight ball between frames five and six,\nvibrating their flight muscles to keep the queen warm.\nA dozen crawled over my wrist, docile in the smoke.\n\nThe algorithm calculated zero percent odds.\nI lifted ten pounds of capped clover honey from Hive Two\nand slid the heavy frame into the center of the cluster.\nI tucked a wool blanket over the inner lid and latched the box.\nThe monitor can log the freeze if they die.\nMy hands will hold the empty frames in April.";

function main(): void {
  const codePoints = [...POEM].length;
  if (codePoints < 1 || codePoints > 1000 || !POEM.trim()) {
    throw new Error(`Invalid poem length: ${codePoints}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), POEM, "utf-8");
}

main();

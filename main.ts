// Scene-Locked: The Milo Animation Formula — make.fun entry.
// Running this program writes the formula text to entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR (default: /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula itself, kept as fixed data: the same words on every run, so
// the output file comes out byte-identical each time the program executes.
const FORMULA =
  "MILO LOCK FORMULA - Character: one sheet for Milo (small orange tabby, big green eyes, blue knitted scarf), seed 4217 and the sheet as reference image in every prompt; never re-describe him from memory, always paste the locked block: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D'. Sound: one voice pack - soft rain bed at -18dB, gentle solo piano, Milo's warm meow sample M1 reused unchanged; no new instruments per scene. Quality: 9:16, 24fps, one warm-gold LUT, soft warm lighting, motion smoothing on, render all scenes in one batch. Scene 1: locked block + 'walks alone through gentle rain, paper lantern unlit'. Scene 2: same block + 'lantern lights warm gold, rain turns to sparkles'. Scene 3: same block + 'shares the light with friends under one big umbrella'. Carry: export each scene's last frame as the next scene's first-frame reference; if a frame drifts, regenerate that scene only, never the set.";

function targetDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = targetDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), FORMULA + "\n", "utf8");
}

main();

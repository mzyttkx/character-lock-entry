// Lock the Character, Lock the Look
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;
const CHARACTER = "Milo";
const formula = [
  "CHARACTER LOCK (paste verbatim into every shot): 'Milo, 8, round face, copper bowl-cut with one cowlick, teal hoodie with yellow star, red sneakers, gap-tooth grin, same proportions, 2D storybook style, thick outline, warm palette.'",
  "PER SHOT, CHANGE ONLY: [SCENE] + [POSE/ACTION] + [EXPRESSION: happy/sad/surprised] + [CAMERA: wide/medium/close-up]. Never re-describe face, hair, or outfit.",
  "REFERENCE: generate one turnaround sheet (front/side/back + 4 expressions) first; attach it as character reference for every scene; same seed family.",
  "VOICE LOCK: one TTS voice ID + 'cheerful kid, slight lisp, pace 1.0' for all lines; record the ID in the project file, never re-pick per scene.",
  "CHECK: overlay shot 1 silhouette; if cowlick, star, or sneakers moved, regenerate — do not accept 'close enough'.",
].join("\n");

if ([...formula].length > LIMIT) throw new Error(`formula is ${[...formula].length} chars (limit ${LIMIT})`);
if (!formula.includes(CHARACTER)) throw new Error("character must be named");
for (const anchor of ["CHARACTER LOCK", "VOICE LOCK", "REFERENCE", "CHECK"]) {
  if (!formula.includes(anchor)) throw new Error(`missing section ${anchor}`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), formula + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), formula + "\n", "utf8");
}
console.log(formula);

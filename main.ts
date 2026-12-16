// Twin Lantern Market — entry builder.
// Copies game/ and screenshots/ beside this file into the output directory
// ($MAKEFUN_OUTPUT_DIR when set, otherwise /output) and writes dossier.json
// there with the kit's buildDossier. If the output directory cannot be
// created (OSError, e.g. /output is not writable outside the grader), it
// falls back to an output/ directory beside this file.
// Run: node main.ts   (Node 22+, standard library only)
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));

function prepare(dir: string): string {
  mkdirSync(dir, { recursive: true });
  cpSync(join(here, "game"), join(dir, "game"), { recursive: true });
  mkdirSync(join(dir, "screenshots"), { recursive: true });
  if (existsSync(join(here, "screenshots"))) {
    cpSync(join(here, "screenshots"), join(dir, "screenshots"), { recursive: true });
  }
  return dir;
}

let out: string;
try {
  out = prepare(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (!code) throw err; // not an OS-level failure: surface it
  out = prepare(join(here, "output"));
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log("wrote " + join(out, "dossier.json"));

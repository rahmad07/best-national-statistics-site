// Hands in the national statistics site: copies the finished site and its
// screenshots into the grader's output directory, then writes the dossier
// the judge reads. Run it with `node main.ts`; outside the grader, set
// MAKEFUN_OUTPUT_DIR to choose where the hand-in lands.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Where this file lives, so the site and its screenshots are found no matter
// where the command is started from.
const repoDir = fileURLToPath(new URL(".", import.meta.url));

// The grader hands us /output; anywhere else, MAKEFUN_OUTPUT_DIR stands in.
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// This bounty's own gate limits: the site is at most 993 entries and
// 16 MiB, every path at most 1000 bytes, and 3 to 4 screenshots of at most
// 256 KiB each. The dossier text is capped at 160 KiB; only that cap shapes
// the dossier's bytes, the rest only refuse an entry past its limits.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

// Copy a folder when it is there, skip it quietly when it is not.
function copyIfPresent(from: string, to: string): void {
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true });
  }
}

function handIn(): void {
  mkdirSync(handInDir, { recursive: true });
  copyIfPresent(join(repoDir, "app"), join(handInDir, "app"));
  copyIfPresent(join(repoDir, "screenshots"), join(handInDir, "screenshots"));

  const dossier = buildDossier(handInDir, dossierCaps);
  writeFileSync(join(handInDir, "dossier.json"), dossier);

  console.log(`handed in to ${handInDir}`);
}

handIn();

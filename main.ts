// Packs the finished statistics site for grading: the site files and the
// screenshots are gathered into the output folder, and a dossier describing
// them is produced for the judge. Invoke with `node main.ts`; set
// MAKEFUN_OUTPUT_DIR to point the pack somewhere else.

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Directory of this script, resolved from its own module URL.
const scriptDir = path.dirname(fileURLToPath(import.meta.url));

// Grader output folder, or /output when the variable is unset.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Submission limits for this bounty (from competition.yaml).
const limits = {
  text_max_bytes: 163840, app_max_files: 993,
  app_max_bytes: 16777216, app_path_max_bytes: 1000,
  screenshots: { max: 4, max_bytes: 262144 }
};

// Moves a folder over when present; silently skips it when missing.
const moveIfThere = (src: string, dest: string): void => {
  if (fs.existsSync(src)) {
    fs.cpSync(src, dest, { recursive: true });
  }
};

const pack = (): void => {
  fs.mkdirSync(target, { recursive: true });
  moveIfThere(path.join(scriptDir, 'app'), path.join(target, 'app'));
  moveIfThere(path.join(scriptDir, 'screenshots'), path.join(target, 'screenshots'));

  const dossier = buildDossier(target, limits);
  fs.writeFileSync(path.join(target, 'dossier.json'), dossier);
  console.log(`packed into ${target}`);
};

pack();

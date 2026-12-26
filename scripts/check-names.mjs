// Each skills/<dir>/SKILL.md must declare `name: <dir>`.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

let bad = 0;
for (const dir of readdirSync(join(root, 'skills'))) {
  const md = readFileSync(join(root, 'skills', dir, 'SKILL.md'), 'utf8');
  const name = md.match(/^name:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
  if (name !== dir) {
    console.log(`::error file=skills/${dir}/SKILL.md::folder is "${dir}" but name is "${name ?? '(missing)'}"`);
    bad++;
  }
}
process.exit(bad ? 1 : 0);

// Regenerate index.json from skills/*/SKILL.md and `pruf check --format json`.
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

const pruf = process.env.PRUF ?? 'npx';
const args = process.env.PRUF ? ['check', 'skills', '--format', 'json'] : ['-y', '@agentskillspro/pruf', 'check', 'skills', '--format', 'json'];
let raw;
try {
  raw = execFileSync(pruf, args, { cwd: root, encoding: 'utf8' });
} catch (e) {
  raw = e.stdout; // pruf exits 1 when a skill fails; the JSON is still complete
}
const reports = JSON.parse(raw);
const skills = readdirSync(join(root, 'skills')).sort().map((dir) => {
  const r = reports.find((x) => x.path.replaceAll('\\', '/').endsWith(`skills/${dir}/SKILL.md`));
  return {
    name: dir,
    path: `skills/${dir}`,
    quality: r?.quality_score ?? null,
    tokens: r?.token_count ?? null,
  };
});
writeFileSync(join(root, 'index.json'), JSON.stringify({ skills }, null, 2) + '\n');

// Regenerate index.json from skills/*/SKILL.md and `pruf check --format json`.
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';

// pruf is not published to npm yet, so use an installed binary (PRUF=/path/to/pruf
// to override) instead of fetching a package by name.
const pruf = process.env.PRUF ?? 'pruf';
const args = ['check', 'skills', '--format', 'json'];
let raw;
try {
  raw = execFileSync(pruf, args, { encoding: 'utf8' });
} catch (e) {
  raw = e.stdout; // pruf exits 1 when a skill fails; the JSON is still complete
}
const reports = JSON.parse(raw);
const skills = readdirSync('skills').sort().map((dir) => {
  const r = reports.find((x) => x.path.replaceAll('\\', '/').endsWith(`skills/${dir}/SKILL.md`));
  return {
    name: dir,
    path: `skills/${dir}`,
    quality: r?.quality_score ?? null,
    tokens: r?.token_count ?? null,
  };
});
writeFileSync('index.json', JSON.stringify({ skills }, null, 2) + '\n');

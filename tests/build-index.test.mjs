import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/build-index.mjs', import.meta.url));

test('sorts skills by name and matches scores and token counts by path', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'pruf-index-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const name of ['foo', 'bar']) {
    const folder = join(cwd, 'skills', name);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, 'SKILL.md'), `---\nname: ${name}\n---\n`);
  }

  // Return the opposite of index order so positional matches would swap the scores.
  const reports = [
    { path: 'skills/foo/SKILL.md', quality_score: 91, token_count: 300 },
    { path: 'skills/bar/SKILL.md', quality_score: 85, token_count: 120 },
  ];
  const stub = join(cwd, 'pruf');
  writeFileSync(stub, `#!/usr/bin/env node
if (process.argv.slice(2).join(' ') !== 'check skills --format json') process.exit(2);
console.log(JSON.stringify(${JSON.stringify(reports)}));
`, { mode: 0o755 });

  const result = spawnSync(process.execPath, [script], {
    cwd, encoding: 'utf8', env: { ...process.env, PRUF: stub },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(readFileSync(join(cwd, 'index.json'), 'utf8')), {
    skills: [
      { name: 'bar', path: 'skills/bar', quality: 85, tokens: 120 },
      { name: 'foo', path: 'skills/foo', quality: 91, tokens: 300 },
    ],
  });
});

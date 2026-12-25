import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/check-names.mjs', import.meta.url));

function checkName(t, name) {
  const cwd = mkdtempSync(join(tmpdir(), 'pruf-names-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const folder = join(cwd, 'skills', 'foo');
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'SKILL.md'), `---\nname: ${name}\n---\n`);
  return spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });
}

for (const name of ['foo', '"foo"']) {
  test(`accepts name: ${name} in skills/foo without output`, (t) => {
    const result = checkName(t, name);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, '');
    assert.equal(result.stderr, '');
  });
}

test('annotates the skill file when its name differs from its folder', (t) => {
  const result = checkName(t, 'other');
  assert.equal(result.status, 1);
  assert.ok(result.stdout.startsWith('::error file=skills/foo/SKILL.md::'), result.stdout);
});

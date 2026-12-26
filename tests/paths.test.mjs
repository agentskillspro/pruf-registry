import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

test('check-names uses the registry and keeps annotations relative to its root', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'pruf registry '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const cwd = join(root, 'scripts');
  mkdirSync(cwd);
  copyFileSync(new URL('../scripts/check-names.mjs', import.meta.url), join(cwd, 'check-names.mjs'));
  mkdirSync(join(root, 'skills', 'demo'), { recursive: true });
  const skill = join(root, 'skills', 'demo', 'SKILL.md');
  const run = () => spawnSync(process.execPath, ['check-names.mjs'], { cwd, encoding: 'utf8' });

  writeFileSync(skill, '---\nname: demo\n---\n');
  assert.equal(run().status, 0);
  writeFileSync(skill, '---\nname: wrong\n---\n');
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /^::error file=skills\/demo\/SKILL\.md::/);
});

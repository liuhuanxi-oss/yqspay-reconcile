import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
test('CLI writes the expected report, refuses overwrite and protects source files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'yqspay-test-'));
  try {
    const out = join(dir, 'diff.csv');
    const args = ['bin/reconcile.mjs', '--business', 'examples/business.csv', '--payment', 'examples/payment.csv', '--out', out];
    const first = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
    assert.equal(first.status, 0, first.stderr); assert.equal(JSON.parse(first.stdout).summary.duplicate, 1);
    assert.match(await readFile(out, 'utf8'), /DEMO-002/);
    assert.notEqual(spawnSync(process.execPath, args, { cwd: root }).status, 0);
    const protectedArgs = [...args.slice(0, -1), 'examples/business.csv'];
    const protectedRun = spawnSync(process.execPath, protectedArgs, { cwd: root, encoding: 'utf8' });
    assert.notEqual(protectedRun.status, 0); assert.match(protectedRun.stderr, /不能覆盖/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

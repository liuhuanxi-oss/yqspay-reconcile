import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { access, mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const npmCli = [process.env.npm_execpath, join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), resolve(dirname(process.execPath), '../lib/node_modules/npm/bin/npm-cli.js')].find(path => path && existsSync(path));
const env = { ...process.env, NODE_PATH: '', npm_config_audit: 'false', npm_config_fund: 'false' };
function run(args, cwd) {
  const child = spawnSync(process.execPath, args, { cwd, env, encoding: 'utf8', timeout: 30000 });
  assert.equal(child.status, 0, child.error?.message || child.stderr || child.stdout);
  return child.stdout;
}

test('packed consumer imports and CLI run offline without development dependencies', { timeout: 90000 }, async () => {
  assert.ok(npmCli, 'npm is required; run this suite with npm test');
  const temp = await mkdtemp(join(tmpdir(), 'yqspay-reconcile-consumer-'));
  try {
    const archives = join(temp, 'archives'), consumer = join(temp, 'consumer');
    await mkdir(archives); await mkdir(consumer);
    await writeFile(join(consumer, 'package.json'), '{"name":"isolated-consumer","private":true,"type":"module"}\n');
    const [pack] = JSON.parse(run([npmCli, 'pack', '--ignore-scripts', '--json', '--pack-destination', archives], root));
    assert.deepEqual(pack.files.map(file => file.path).sort(), [
      'LICENSE', 'README.en.md', 'README.md', 'bin/reconcile.mjs', 'examples/business.csv',
      'examples/mapping.json', 'examples/payment.csv', 'package.json', 'src/core.js'
    ].sort());
    run([npmCli, 'install', '--offline', '--omit=dev', '--ignore-scripts', '--no-package-lock', join(archives, pack.filename)], consumer);
    assert.deepEqual((await readdir(join(consumer, 'node_modules'))).filter(name => !name.startsWith('.')), ['yqspay-reconcile']);
    await access(join(consumer, 'node_modules/.bin/yqspay-reconcile' + (process.platform === 'win32' ? '.cmd' : '')));
    const script = `
      import assert from 'node:assert/strict';
      import { readFileSync } from 'node:fs';
      import { parseCSV, guessMapping, reconcile, exportCSV, formatMoney, toCents, labels, mappingFields } from 'yqspay-reconcile';
      const folder = 'node_modules/yqspay-reconcile/examples/';
      const business = parseCSV(readFileSync(folder + 'business.csv', 'utf8'));
      const payment = parseCSV(readFileSync(folder + 'payment.csv', 'utf8'));
      const result = reconcile(business, payment, { business: guessMapping(business.headers), payment: guessMapping(payment.headers) });
      assert.equal(result.rows.length, 6); assert.equal(result.summary.matched, 2);
      assert.match(exportCSV(result), /DEMO-002/); assert.equal(formatMoney(toCents('-0.01')), '-0.01');
      assert.equal(mappingFields.id.required, true); assert.equal(labels.duplicate, '重复待核查');
    `;
    run(['--input-type=module', '-e', script], consumer);
    const installed = join(consumer, 'node_modules/yqspay-reconcile');
    // npm exec invokes the installed command shim on Windows and POSIX; no internal script shortcut.
    const command = args => run([npmCli, 'exec', '--offline', '--yes=false', '--', 'yqspay-reconcile', ...args], consumer);
    assert.match(command(['--help']), /--business/);
    const output = join(consumer, 'report.csv');
    const summary = JSON.parse(command(['--business', join(installed, 'examples/business.csv'), '--payment', join(installed, 'examples/payment.csv'), '--out', output]));
    assert.equal(summary.businessCount, 6); assert.equal(summary.paymentCount, 5);
    assert.match(await readFile(output, 'utf8'), /DEMO-002/);
  } finally { await rm(temp, { recursive: true, force: true }); }
});

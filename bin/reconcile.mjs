#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { parseCSV, guessMapping, reconcile, exportCSV } from '../src/core.js';

try {
  const { values } = parseArgs({ options: {
    business: { type: 'string' }, payment: { type: 'string' }, out: { type: 'string' },
    mapping: { type: 'string' }, encoding: { type: 'string', default: 'utf-8' },
    all: { type: 'boolean', default: false }, help: { type: 'boolean', short: 'h' }
  } });
  if (values.help) {
    console.log('有钱收对账助手\nnode bin/reconcile.mjs --business examples/business.csv --payment examples/payment.csv --out reports/differences.csv\n可选：--mapping mapping.json --encoding gb18030 --all\n映射示例见 examples/mapping.json；金额单位为元；所有数据仅在本地处理。');
  } else {
    if (!values.business || !values.payment || !values.out) throw new Error('请提供 --business、--payment、--out。使用 --help 查看示例。');
    const output = resolve(values.out);
    if ([values.business, values.payment, values.mapping].filter(Boolean).some(p => resolve(p) === output)) throw new Error('输出路径不能覆盖输入账单或映射文件。');
    const decoder = new TextDecoder(values.encoding, { fatal: true });
    const business = parseCSV(decoder.decode(await readFile(values.business)));
    const payment = parseCSV(decoder.decode(await readFile(values.payment)));
    const mappings = values.mapping ? JSON.parse(await readFile(values.mapping, 'utf8')) : { business: guessMapping(business.headers), payment: guessMapping(payment.headers) };
    if (!mappings?.business || !mappings?.payment) throw new Error('映射文件必须含 business 和 payment 对象。');
    const result = reconcile(business, payment, mappings);
    const csv = exportCSV(result, !values.all);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, csv, { encoding: 'utf8', flag: 'wx' });
    console.log(JSON.stringify({ summary: result.summary, businessCount: result.businessCount, paymentCount: result.paymentCount, output }, null, 2));
  }
} catch (error) { console.error(`对账失败：${error.message}`); process.exitCode = 1; }

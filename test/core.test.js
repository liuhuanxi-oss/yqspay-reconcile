import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseCSV, toCents, formatMoney, guessMapping, reconcile, exportCSV, mappingFields } from '../src/core.js';
const table = text => parseCSV(text);
const compare = (a, b) => reconcile(a, b, { business: guessMapping(a.headers), payment: guessMapping(b.headers) });

test('field contract preserves identifiers, alias priority and required fields for UI and CLI', () => {
  assert.deepEqual(Object.keys(mappingFields), ['id', 'amount', 'channel', 'store', 'type']);
  assert.deepEqual(Object.entries(mappingFields).filter(([, spec]) => spec.required).map(([name]) => name), ['id', 'amount']);
  assert.deepEqual(guessMapping(['订单号', '商户订单号', 'order_id', '订单金额', '金额', 'amount', '支付渠道', '门店编号', '记录类型']), {
    id: 'order_id', amount: 'amount', channel: '支付渠道', store: '门店编号', type: '记录类型'
  });
  assert.deepEqual(guessMapping([]), { id: '', amount: '', channel: '', store: '', type: '' });
  assert.throws(() => { mappingFields.id.required = false; }, TypeError);
  assert.throws(() => { mappingFields.id.aliases.push('unreviewed'); }, TypeError);
});

test('demo covers match, missing records, amount mismatch and duplicates without silently pairing', async () => {
  const a = table(await readFile(new URL('../examples/business.csv', import.meta.url), 'utf8'));
  const b = table(await readFile(new URL('../examples/payment.csv', import.meta.url), 'utf8'));
  const result = compare(a, b);
  assert.deepEqual(result.summary, { matched: 2, business_only: 1, payment_only: 1, amount_mismatch: 1, duplicate: 1 });
  assert.equal(result.rows.find(x => x.id === 'DEMO-002').difference, 800);
  assert.equal(result.rows.find(x => x.id === 'DEMO-005').difference, null);
  assert.deepEqual(result.rows.find(x => x.id === 'DEMO-005').businessRows, [5, 6]);
  assert.equal(table(exportCSV(result)).records.length, 4);
});
test('money uses exact integer cents and rejects ambiguous input', () => {
  assert.equal(toCents('0.29'), 29); assert.equal(toCents('-20.01'), -2001);
  assert.equal(formatMoney(toCents('90071992547409.91')), '90071992547409.91');
  for (const value of ['', '1.001', '1e3', 'NaN', '￥20', '1,000.00', '90071992547409.92']) assert.throws(() => toCents(value));
});
test('CSV handles BOM, commas, escaped quotes, CRLF and embedded newlines', () => {
  const parsed = table('\uFEFForder_id,amount,note\r\n"001",1.20,"a,b"\r\n"002",2.30,"say ""yes""\nand more"');
  assert.equal(parsed.records[0].order_id, '001');
  assert.equal(parsed.records[1].note, 'say "yes"\nand more');
});
test('malformed CSV is rejected rather than partly parsed', () => {
  for (const value of ['a,a\n1,2', 'a,\n1,2', 'a,b\n1', 'a,b\n"x,1', 'a,b\n"x"z,1', 'a,b\nx"z,1']) assert.throws(() => table(value));
});
test('channels and stores isolate reused order identifiers', () => {
  const a = table('order_id,amount,channel,store\n001,1,wechat,A\n001,2,alipay,A\n001,3,wechat,B');
  const result = compare(a, a); assert.equal(result.summary.matched, 3); assert.equal(result.summary.duplicate, 0);
});
test('duplicate records on either side remain ambiguous even when amounts total correctly', () => {
  const a = table('order_id,amount\nx,3'), b = table('order_id,amount\nx,1\nx,2');
  const row = compare(a, b).rows[0]; assert.equal(row.status, 'duplicate'); assert.equal(row.paymentAmount, null); assert.equal(row.difference, null);
});
test('refunds are isolated by record type and are not netted against payments', () => {
  const a = table('order_id,amount,record_type\nx,10,payment\nx,-2,refund');
  assert.equal(compare(a, a).summary.matched, 2);
  const b = table('order_id,amount,record_type\nx,8,payment');
  const result = compare(a, b); assert.equal(result.summary.amount_mismatch, 1); assert.equal(result.summary.business_only, 1);
});
test('incomplete mappings, empty keys and unsafe differences fail closed', () => {
  const a = table('order_id,amount,channel\nx,1,wechat'), b = table('order_id,amount\nx,1');
  assert.throws(() => compare(a, b), /同时/);
  assert.throws(() => compare(table('order_id,amount\n,1'), b), /订单号为空/);
  assert.throws(() => compare(table('order_id,amount,channel\nx,1,'), a), /匹配字段/);
  assert.throws(() => compare(table('order_id,amount'), b), /没有数据/);
  assert.throws(() => compare(table('order_id,amount\nx,90071992547409.91'), table('order_id,amount\nx,-1')), /安全整数/);
});
test('custom header mapping and whitespace preserve textual order IDs', () => {
  const a = table('编号,实收\n 001 , 1.20 '), b = table('id,total\n001,1.2');
  assert.equal(reconcile(a, b, { business: { id: '编号', amount: '实收' }, payment: { id: 'id', amount: 'total' } }).summary.matched, 1);
});
test('CSV export neutralizes formula-like IDs and exports all records when requested', () => {
  const a = table('order_id,amount\n=SUM(A1),1\n+cmd,2\n@cmd,3\n-cmd,4\nx,5');
  const result = compare(a, a), csv = exportCSV(result, false);
  assert.ok(csv.startsWith('\uFEFF')); const exported = table(csv);
  assert.equal(exported.records.length, 5);
  for (const record of exported.records.slice(0, 4)) assert.ok(record['订单号'].startsWith("'"));
  assert.equal(table(exportCSV(result)).records.length, 0);
});
test('large reconciliation remains exact at 50,000 records', () => {
  const text = 'order_id,amount\n' + Array.from({ length: 50000 }, (_, i) => `ID-${i},0.29`).join('\n');
  const a = table(text); const result = compare(a, a); assert.equal(result.summary.matched, 50000);
});

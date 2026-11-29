/** Pure, dependency-free reconciliation shared by the browser and Node.js. */
export function parseCSV(input) {
  const text = input.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], cell = '', quoted = false, closed = false;
  const pushCell = () => { row.push(cell); cell = ''; closed = false; };
  const pushRow = () => { pushCell(); if (row.some(v => v.trim() !== '')) rows.push(row); row = []; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') { quoted = false; closed = true; }
      else cell += c;
    } else if (c === ',') pushCell();
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      pushRow();
    } else if (c === '"') {
      if (cell !== '' || closed) throw new Error('CSV 引号位置不正确，请使用标准 CSV 导出。');
      quoted = true;
    } else {
      if (closed) throw new Error('CSV 闭合引号后只能跟逗号或换行。');
      cell += c;
    }
  }
  if (quoted) throw new Error('CSV 存在未闭合的引号。');
  if (cell !== '' || row.length || closed) pushRow();
  if (!rows.length) throw new Error('CSV 为空。');
  const headers = rows.shift().map(h => h.trim());
  if (headers.some(h => !h) || new Set(headers).size !== headers.length) throw new Error('表头不能为空或重复。');
  const records = rows.map((values, i) => {
    if (values.length !== headers.length) throw new Error(`第 ${i + 2} 条记录列数与表头不一致。`);
    return Object.fromEntries(headers.map((h, j) => [h, values[j]]));
  });
  return { headers, records };
}

export function toCents(value) {
  const text = String(value).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(text)) throw new Error(`金额“${text}”无效，须为元单位数字，最多两位小数，不含千分位或货币符号。`);
  const negative = text.startsWith('-');
  const [whole, part = ''] = text.replace(/^-/, '').split('.');
  const cents = BigInt(whole) * 100n + BigInt(part.padEnd(2, '0'));
  if (cents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('金额超出安全整数范围。');
  return Number(negative ? -cents : cents);
}

export function formatMoney(cents) {
  if (!Number.isSafeInteger(cents)) throw new Error('金额超出安全整数范围。');
  const n = BigInt(cents), abs = n < 0n ? -n : n;
  return `${n < 0n ? '-' : ''}${abs / 100n}.${String(abs % 100n).padStart(2, '0')}`;
}

// Field identity, titles, requiredness and alias priority have one domain owner.
export const mappingFields = Object.freeze(Object.fromEntries([
  ['id', '订单号', true, ['order_id', '商户订单号', '订单号', '商户单号']],
  ['amount', '金额', true, ['amount', '金额', '交易金额', '订单金额']],
  ['channel', '渠道', false, ['channel', '渠道', '支付渠道']],
  ['store', '门店', false, ['store', '门店', '门店编号']],
  ['type', '记录类型', false, ['record_type', '记录类型']]
].map(([name, title, required, aliases]) => [name, Object.freeze({ title, required, aliases: Object.freeze(aliases) })])));
const requiredFields = Object.keys(mappingFields).filter(name => mappingFields[name].required);
const optionalFields = Object.keys(mappingFields).filter(name => !mappingFields[name].required);

export function guessMapping(headers) {
  return Object.fromEntries(Object.entries(mappingFields).map(([name, spec]) => [name, spec.aliases.find(alias => headers.includes(alias)) || '']));
}

function normalize(table, mapping, side) {
  for (const field of requiredFields) {
    if (!mapping[field] || !table.headers.includes(mapping[field])) throw new Error(`${side}：请选择有效的${mappingFields[field].title}字段。`);
  }
  for (const field of optionalFields) {
    if (mapping[field] && !table.headers.includes(mapping[field])) throw new Error(`${side}：${field} 字段不存在。`);
  }
  if (!table.records.length) throw new Error(`${side}没有数据记录。`);
  return table.records.map((row, i) => {
    const get = name => mapping[name] ? String(row[mapping[name]]).trim() : '';
    const id = get('id');
    if (!id) throw new Error(`${side}第 ${i + 2} 条记录订单号为空。`);
    const channel = get('channel'), store = get('store'), type = get('type');
    for (const field of optionalFields) {
      if (mapping[field] && !get(field)) throw new Error(`${side}第 ${i + 2} 条记录的匹配字段 ${field} 为空。`);
    }
    let amount;
    try { amount = toCents(row[mapping.amount]); }
    catch (error) { throw new Error(`${side}第 ${i + 2} 条记录：${error.message}`); }
    return { id, amount, channel, store, type, row: i + 2, key: JSON.stringify([id, channel, store, type]) };
  });
}

export const labels = Object.freeze({ matched: '一致', business_only: '仅业务侧', payment_only: '仅支付侧', amount_mismatch: '金额差异', duplicate: '重复待核查' });

export function reconcile(business, payment, mappings) {
  for (const field of optionalFields) {
    if (Boolean(mappings.business[field]) !== Boolean(mappings.payment[field])) throw new Error(`匹配字段 ${field} 必须在两侧同时设置，或同时留空。`);
  }
  const left = normalize(business, mappings.business, '业务侧');
  const right = normalize(payment, mappings.payment, '支付侧');
  const group = records => {
    const map = new Map();
    for (const record of records) { if (!map.has(record.key)) map.set(record.key, []); map.get(record.key).push(record); }
    return map;
  };
  const businessGroups = group(left), paymentGroups = group(right);
  const summary = Object.fromEntries(Object.keys(labels).map(k => [k, 0]));
  const rows = [];
  for (const key of new Set([...businessGroups.keys(), ...paymentGroups.keys()])) {
    const businessRecords = businessGroups.get(key) || [];
    const paymentRecords = paymentGroups.get(key) || [];
    const first = businessRecords[0] || paymentRecords[0];
    // Ambiguous groups take precedence over missing-side and amount comparisons.
    let status;
    if (businessRecords.length > 1 || paymentRecords.length > 1) status = 'duplicate';
    else if (!businessRecords.length) status = 'payment_only';
    else if (!paymentRecords.length) status = 'business_only';
    else if (businessRecords[0].amount === paymentRecords[0].amount) status = 'matched';
    else status = 'amount_mismatch';
    const businessAmount = businessRecords.length === 1 ? businessRecords[0].amount : null;
    const paymentAmount = paymentRecords.length === 1 ? paymentRecords[0].amount : null;
    // Duplicate groups have no reliable difference; never silently sum or pair them.
    const difference = status === 'duplicate' ? null : (businessAmount ?? 0) - (paymentAmount ?? 0);
    if (difference !== null && !Number.isSafeInteger(difference)) throw new Error('差额超出安全整数范围。');
    rows.push({
      id: first.id, channel: first.channel, store: first.store, type: first.type,
      status, businessAmount, paymentAmount, difference,
      businessRows: businessRecords.map(record => record.row),
      paymentRows: paymentRecords.map(record => record.row)
    });
    summary[status]++;
  }
  return { version: '0.1.0', summary, businessCount: left.length, paymentCount: right.length, rows };
}

export function exportCSV(result, differencesOnly = true) {
  const escape = value => {
    let str = String(value ?? '');
    // Protect text cells against spreadsheet formula execution, including leading whitespace.
    if (/^[\s]*[=+\-@]/.test(str) || /^[\t\r\n]/.test(str)) str = "'" + str;
    return '"' + str.replaceAll('"', '""') + '"';
  };
  const money = value => value === null ? '' : formatMoney(value);
  const rows = [['订单号', '渠道', '门店', '记录类型', '结果', '业务金额(元)', '支付金额(元)', '业务减支付(元)', '业务记录序号', '支付记录序号']];
  for (const r of result.rows) {
    if (differencesOnly && r.status === 'matched') continue;
    rows.push([r.id, r.channel, r.store, r.type, labels[r.status], money(r.businessAmount), money(r.paymentAmount), money(r.difference), r.businessRows.join(';'), r.paymentRows.join(';')]);
  }
  return '\uFEFF' + rows.map(r => r.map(escape).join(',')).join('\r\n') + '\r\n';
}

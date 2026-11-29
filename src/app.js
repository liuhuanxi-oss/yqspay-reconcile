import { parseCSV, guessMapping, reconcile, formatMoney, exportCSV, labels, mappingFields } from './core.js';
const $ = id => document.getElementById(id);
// The UI owns filter order; core owns status identity and display labels.
for (const status of ['amount_mismatch', 'duplicate', 'business_only', 'payment_only', 'matched']) {
  const option = document.createElement('option');
  option.value = status; option.textContent = labels[status]; $('filter').append(option);
}
const sides = ['business', 'payment'];
const state = { business: null, payment: null, result: null, page: 0, generation: 0, demoRequest: 0 };
const message = (text, error = false) => { $('message').textContent = text; $('message').className = error ? 'error' : ''; };
function invalidate() {
  state.result = null; state.page = 0;
  $('export').disabled = true; $('filter').disabled = true;
  $('previous').disabled = true; $('next').disabled = true;
  $('page-info').textContent = '每页 50 条'; $('stats').replaceChildren();
  $('rows').replaceChildren();
  const tr = document.createElement('tr'), td = document.createElement('td');
  td.colSpan = 6; td.className = 'empty'; td.textContent = '账单或匹配规则已更新，请重新开始核对。'; tr.append(td); $('rows').append(tr);
  $('report-info').textContent = '等待核对';
  $('run').disabled = !sides.every(side => state[side]);
}
function setTable(side, table, name) {
  if (table.records.length > 50000) throw new Error('网页端每份账单最多支持 50,000 条记录。请缩小账期或使用命令行。');
  state[side] = table;
  $(side + '-info').textContent = `${name} / ${table.records.length} 条记录`;
  const guessed = guessMapping(table.headers), container = $(side + '-mapping'); container.replaceChildren();
  for (const [field, spec] of Object.entries(mappingFields)) {
    const title = spec.title + (spec.required ? ' *' : '');
    const label = document.createElement('label'); label.textContent = title;
    const select = document.createElement('select'); select.id = `${side}-${field}`;
    select.setAttribute('aria-label', `${side === 'business' ? '业务' : '支付'}${title}`);
    const empty = document.createElement('option'); empty.value = ''; empty.textContent = spec.required ? '请选择字段' : '不参与匹配'; select.append(empty);
    for (const header of table.headers) { const option = document.createElement('option'); option.value = header; option.textContent = header; select.append(option); }
    select.value = guessed[field]; select.addEventListener('change', () => { invalidate(); message('匹配规则已修改，请重新核对。'); });
    label.append(select); container.append(label);
  }
  invalidate();
}
const readMapping = side => Object.fromEntries(Object.keys(mappingFields).map(field => [field, $(`${side}-${field}`).value]));
const money = value => value === null ? '待核查' : formatMoney(value);
function render() {
  const result = state.result;
  if (!result) return;
  $('stats').replaceChildren();
  for (const [key, title] of Object.entries(labels)) {
    const div = document.createElement('div'); div.className = 'stat'; div.dataset.status = key;
    const strong = document.createElement('strong'); strong.textContent = result.summary[key];
    const span = document.createElement('span'); span.textContent = title; div.append(strong, span); $('stats').append(div);
  }
  const filter = $('filter').value;
  const rows = result.rows.filter(r => filter === 'all' || (filter === 'differences' ? r.status !== 'matched' : r.status === filter));
  const pages = Math.max(1, Math.ceil(rows.length / 50)); state.page = Math.min(state.page, pages - 1);
  $('rows').replaceChildren();
  for (const row of rows.slice(state.page * 50, (state.page + 1) * 50)) {
    const tr = document.createElement('tr');
    const id = document.createElement('td'); id.textContent = row.id;
    const small = document.createElement('small'); small.textContent = [row.channel, row.store, row.type].filter(Boolean).join(' / '); id.append(small);
    const status = document.createElement('td'), badge = document.createElement('span'); badge.className = `badge ${row.status}`; badge.textContent = labels[row.status]; status.append(badge); tr.append(id, status);
    for (const value of [row.businessAmount, row.paymentAmount, row.difference]) { const td = document.createElement('td'); td.className = 'number'; td.textContent = value === null ? (row.status === 'duplicate' ? '待核查' : '—') : money(value); tr.append(td); }
    const source = document.createElement('td'); source.textContent = `业务 ${row.businessRows.join(', ') || '—'} / 支付 ${row.paymentRows.join(', ') || '—'}`; tr.append(source); $('rows').append(tr);
  }
  if (!rows.length) { const tr = document.createElement('tr'), td = document.createElement('td'); td.colSpan = 6; td.className = 'empty'; td.textContent = '当前筛选下没有记录。'; tr.append(td); $('rows').append(tr); }
  $('page-info').textContent = `${state.page + 1} / ${pages} 页 · ${rows.length} 组`;
  $('previous').disabled = state.page === 0; $('next').disabled = state.page >= pages - 1;
}
function run() {
  try {
    state.result = reconcile(state.business, state.payment, { business: readMapping('business'), payment: readMapping('payment') });
    state.page = 0; $('export').disabled = false; $('filter').disabled = false;
    $('report-info').textContent = `业务 ${state.result.businessCount} 条 / 支付 ${state.result.paymentCount} 条；按匹配键汇总为 ${state.result.rows.length} 组。`;
    const differences = state.result.rows.length - state.result.summary.matched;
    message(`核对完成：${differences} 组需要核查。所有数据仅保留在本页内存中。`); render();
    if (window.innerWidth <= 760) document.querySelector('.report').scrollIntoView({ block: 'start' });
  } catch (error) { invalidate(); message(error.message, true); }
}
for (const side of sides) {
  let request = 0;
  $(side + '-file').addEventListener('change', async event => {
    state.demoRequest++;
    const current = ++request, generation = state.generation;
    state[side] = null; $(side + '-mapping').replaceChildren(); $(side + '-info').textContent = '尚未导入'; invalidate();
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error('文件超过 10 MB，请缩小账期或使用命令行。');
      const bytes = await file.arrayBuffer();
      if (current !== request || generation !== state.generation) return;
      const table = parseCSV(new TextDecoder($('encoding').value, { fatal: true }).decode(bytes));
      setTable(side, table, file.name); message('账单已导入，请确认匹配字段后开始核对。');
    } catch (error) { if (current === request && generation === state.generation) message(`导入失败：${error.message} 编码错误时可切换 UTF-8 / GB18030 后重选文件。`, true); }
  });
}
$('encoding').addEventListener('change', () => {
  state.generation++;
  for (const side of sides) { state[side] = null; $(side + '-file').value = ''; $(side + '-mapping').replaceChildren(); $(side + '-info').textContent = '尚未导入'; }
  invalidate(); message('编码已切换，请重新选择两份账单。');
});
$('demo').addEventListener('click', async () => {
  const generation = ++state.generation;
  const demoRequest = ++state.demoRequest;
  $('demo').disabled = true; message('正在读取虚构演示账单…');
  try {
    const tables = await Promise.all(sides.map(async side => { const response = await fetch(`./examples/${side}.csv`); if (!response.ok) throw new Error('演示文件读取失败'); return parseCSV(await response.text()); }));
    if (generation !== state.generation || demoRequest !== state.demoRequest) return;
    sides.forEach((side, i) => { $(side + '-file').value = ''; setTable(side, tables[i], '虚构演示账单'); }); run();
  } catch (error) {
    if (generation === state.generation && demoRequest === state.demoRequest) message(error.message, true);
  } finally { $('demo').disabled = false; }
});
$('run').addEventListener('click', run);
$('filter').addEventListener('change', () => { state.page = 0; render(); });
$('previous').addEventListener('click', () => { state.page--; render(); });
$('next').addEventListener('click', () => { state.page++; render(); });
$('export').addEventListener('click', () => {
  if (!state.result) return;
  const url = URL.createObjectURL(new Blob([exportCSV(state.result)], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'yqspay-differences.csv'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});

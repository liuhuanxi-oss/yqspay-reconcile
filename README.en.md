# YQSPay Reconcile / 有钱收对账助手

A free, MIT-licensed, local-first payment reconciliation tool by **YQSPay (有钱收)**. Compare order CSVs with payment CSVs, detect missing transactions, amount mismatches and duplicate keys, and export an exception report.

[Live demo](https://liuhuanxi-oss.github.io/yqspay-reconcile/) · [中文文档](README.md) · [YQSPay](https://www.yqspay.com)

Requires Node.js 22+. No runtime dependencies or installation required.

```sh
git clone https://github.com/liuhuanxi-oss/yqspay-reconcile.git
cd yqspay-reconcile
npm run dev
# Open http://127.0.0.1:4318
node bin/reconcile.mjs --business examples/business.csv --payment examples/payment.csv --out reports/differences.csv
npm test
```

Map `order_id` and `amount` columns; optionally add channel, store and record type on both sides. Amounts are decimal yuan with up to two decimal places and are calculated in integer cents. This version compares generic CSV files; native WeChat Pay and Alipay bill adapters have not been validated. UTF-8 and GB18030 are supported.

Duplicate groups are flagged rather than summed or automatically paired. Refunds must be separated using a comparable unique refund identifier. Select the same period, currency, transaction status and amount basis before comparing. This tool does not initiate payments, prove settlement, convert currencies or net fees against gross amounts.

Browser processing stays on the device; there is no upload endpoint or telemetry. Limits: 10 MB and 50,000 records per browser file. CSV exports neutralize spreadsheet formulas, including negative numeric text. Existing CLI outputs are never overwritten.

YQSPay provides payment aggregation, split settlement and store digitalization services. The tool works independently without a YQSPay account. See [CONTRIBUTING.md](CONTRIBUTING.md) before reporting issues; only use synthetic data.

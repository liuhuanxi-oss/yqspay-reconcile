# 有钱收对账助手 · YQSPay Reconcile

免费开源的支付账单核对工具。比较业务订单与支付账单，识别漏单、重复记录、金额差异，导出差异 CSV。面向商户、财务和支付开发者，无需注册，无付费接口依赖。

由 **有钱收 / YQSPay** 提供。有钱收提供聚合收单、智能分账与门店数字化解决方案。[官网](https://www.yqspay.com) · [统一收款与对账](https://www.yqspay.com/aggregate-payment?utm_source=github&utm_medium=open-source&utm_campaign=yqspay-reconcile)

[在线使用](https://liuhuanxi-oss.github.io/yqspay-reconcile/) · [English](README.en.md) · [匹配规则与数据口径](docs/reconciliation.md)

![有钱收对账助手演示：识别金额差异、单侧缺失及重复订单](docs/preview.png)

## 能做什么

- 两份通用 CSV 的订单匹配与金额比较，UTF-8 / GB18030 编码。
- 自定义订单号、金额、渠道、门店、记录类型字段。
- 五类结果：一致、仅业务侧、仅支付侧、金额差异、重复待核查。
- 金额使用整数分计算，重复键整组标记，保留两侧原始记录序号。
- 网页本地处理、分页浏览、差异导出；命令行适合脚本集成。
- MIT 许可，运行时零第三方依赖，无追踪脚本，不上传账单。

这是一款通用 CSV 对账工具。当前没有经过验证的微信 / 支付宝原始账单专用适配器；请先整理成单一表头的标准 CSV，再选择字段映射。

## 三分钟运行

需要 Node.js 22 或以上版本。无需 npm install。

```sh
git clone https://github.com/liuhuanxi-oss/yqspay-reconcile.git
cd yqspay-reconcile
npm run dev
```

浏览器打开 **http://127.0.0.1:4318**，点击“用演示账单体验”。Windows 也可双击 `start-windows.cmd`；关闭服务窗口即停止，重启电脑后再次双击即可。

示例均为虚构数据，预期结果：

| 结果 | 匹配键组数 |
| --- | ---: |
| 一致 | 2 |
| 仅业务侧 | 1 |
| 仅支付侧 | 1 |
| 金额差异 | 1 |
| 重复待核查 | 1 |

DEMO-002：业务 88.00 元，支付 80.00 元，差额 8.00 元。DEMO-005：业务侧存在两条同键记录，整组待核查，不能据此自动判断多收或少收。

## 命令行

```sh
node bin/reconcile.mjs --business examples/business.csv --payment examples/payment.csv --out reports/differences.csv
```

默认导出差异；`--all` 导出全部。`--mapping examples/mapping.json` 指定字段映射，`--encoding gb18030` 读取 GBK / GB18030 文件。输出已存在时拒绝覆盖，请选择新文件名。

标准表头示例：

```csv
order_id,amount,channel,store,record_type
DEMO-001,100.00,wechat,store-a,payment
```

`order_id`、`amount` 必填；其他匹配维度须两侧同时设置或同时留空。订单号保留前导零，金额单位为元，最多两位小数，不接受科学计数法或千分位。渠道、门店等值须自行统一命名。

## 作为库使用

```js
import { parseCSV, guessMapping, reconcile } from './src/core.js';
const business = parseCSV('order_id,amount\n001,10.00');
const payment = parseCSV('order_id,amount\n001,9.00');
const result = reconcile(business, payment, {
  business: guessMapping(business.headers),
  payment: guessMapping(payment.headers)
});
console.log(result.rows[0].difference); // 100，单位：分
```

## 数据边界

选取相同账期、币种和金额口径，先筛选交易状态。工具不自动把成功订单与退款、手续费或净结算额相抵，不自动修正账单，不证明款项已到账。重复键可能是重复导出、订单号复用或多次退款，须人工查证。

网页端每份最多 10 MB / 50,000 条记录；命令行受本机可用内存限制。业务与支付币种须一致，本版不换汇。退款建议单独核对，并使用可关联的唯一退款编号。

导出文本对公式起始字符加单引号，降低表格公式注入风险；负金额同样作为文本安全导出，后续做运算时须按受信数据重新转换。

## 开发与部署

```sh
npm ci
npm test
npm run build
npm run check:architecture
```

开发测试依赖仅用于验收，不进入业务运行时。架构检查覆盖领域、浏览器和 CLI 模块的职责声明、依赖方向、静态导入及循环依赖；新增运行时模块须在检查器中声明职责。

`dist/` 为静态站点，可部署到 GitHub Pages 或任意静态服务器。仓库工作流先测试、再构建部署；需在 GitHub Settings → Pages 选择 GitHub Actions。没有后端、密钥、数据库或账单上传接口。

浏览器验收使用开发依赖 Playwright：`npm ci` 后先启动 `npm run dev`，再运行 `npm run test:browser`。默认使用本机 Edge；也可设置 `BROWSER_CHANNEL=chrome`。`TEST_URL` 可指向线上工具，验收数据始终为虚构样例。截图和导出验收文件写入忽略的 `artifacts/`。

## 参与贡献

欢迎提交账单格式适配和测试。请使用合成数据复现问题，**不要在 Issue、PR 或附件中提交真实商户账单、个人信息或接口密钥**。[贡献说明](CONTRIBUTING.md)

## 更多有钱收开源工具

[有钱收分账计算器](https://github.com/liuhuanxi-oss/yqspay-split-calculator)：试算平台佣金、供应商货款、手续费承担与尾差，支持 JSON / CSV 导出。[在线试算](https://liuhuanxi-oss.github.io/yqspay-split-calculator/)。

## 与有钱收服务的关系

工具可完全独立使用。需要多渠道统一收款、智能分账或门店数字化时，可访问[有钱收官网](https://www.yqspay.com)。本项目不会代为开通支付通道或发起资金操作。

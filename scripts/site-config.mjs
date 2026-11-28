// The only runtime authority for public static files and their MIME types.
export const site = Object.freeze({ title: '有钱收对账助手', defaultPort: 4318 });
export const assets = Object.freeze({
  '/index.html': 'text/html; charset=utf-8',
  '/src/app.js': 'text/javascript; charset=utf-8',
  '/src/core.js': 'text/javascript; charset=utf-8',
  '/src/style.css': 'text/css; charset=utf-8',
  '/examples/business.csv': 'text/csv; charset=utf-8',
  '/examples/payment.csv': 'text/csv; charset=utf-8'
});

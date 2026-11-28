import { mkdir, copyFile } from 'node:fs/promises';
import { assets } from './site-config.mjs';

for (const pathname of Object.keys(assets)) {
  const destination = new URL('../dist' + pathname, import.meta.url);
  await mkdir(new URL('./', destination), { recursive: true });
  await copyFile(new URL('..' + pathname, import.meta.url), destination);
}
console.log('Static site built in dist/');

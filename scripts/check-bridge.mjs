// Compares the functions IITC Prime adds to window.app with the ones named in the reference.
// Usage: npm run check:bridge -- /path/to/IITC-Prime
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const prime = process.argv[2];
if (!prime) {
  console.error('Usage: npm run check:bridge -- /path/to/IITC-Prime');
  process.exit(2);
}

const source = readFileSync(join(prime, 'app/utils/bridge/index.js'), 'utf8');
const page = readFileSync(new URL('../docs/develop/window-app.md', import.meta.url), 'utf8');

const block = source.match(/const events = \{([\s\S]*?)\n {2}\};/)?.[1];
if (!block) throw new Error('Function list not found: has bridge/index.js changed?');

const inCode = new Set([
  ...[...block.matchAll(/^ {4}(\w+): \[/gm)].map(m => m[1]),
  ...[...source.matchAll(/^\s*events\.(\w+) = \[/gm)].map(m => m[1]),
  ...[...source.matchAll(/window\.nsWebViewBridge\.(\w+) = function/g)].map(m => m[1]),
]);
// Entries are "### `name`" headings or table rows starting with "| `name("
const inDocs = new Set([...page.matchAll(/^(?:### `|\| `)(\w+)(?:`$|\()/gm)].map(m => m[1]));

const missing = [...inCode].filter(name => !inDocs.has(name));
const outdated = [...inDocs].filter(name => !inCode.has(name));
console.log(`${inCode.size} functions in the code, ${inDocs.size} in the reference`);
if (missing.length) console.error('Not documented:', missing.join(', '));
if (outdated.length) console.error('No longer in the code:', outdated.join(', '));
process.exit(missing.length || outdated.length ? 1 : 0);

import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const worker = new URL('sw.js', root);
const source = await readFile(worker, 'utf8');
const revisionLine = /^const REVISION = '[0-9a-f]{16}';$/m;
const inventory = source.match(/^const ASSETS = (\[[\s\S]*?\]);$/m);
if (!revisionLine.test(source) || !inventory) throw new Error('Cannot parse PWA revision or asset inventory');

const hash = createHash('sha256');
hash.update(source.replace(revisionLine, "const REVISION = '';"));
const paths = JSON.parse(inventory[1]);
if (new Set(paths).size !== paths.length) throw new Error('Duplicate precache asset');
for (const path of paths) {
    const url = new URL(path, root);
    if (!url.href.startsWith(root.href)) throw new Error('Asset must be in the project: ' + path);
    const contents = await readFile(url);
    hash.update('\0' + path + '\0' + contents.length + '\0').update(contents);
}
const revision = hash.digest('hex').slice(0, 16);
const next = source.replace(revisionLine, "const REVISION = '" + revision + "';");
if (process.argv.includes('--check')) {
    if (next !== source) throw new Error('Stale PWA revision. Run node scripts/pwa-revision.mjs.');
} else if (next !== source) {
    await writeFile(worker, next);
}
console.log('PWA revision: ' + revision);

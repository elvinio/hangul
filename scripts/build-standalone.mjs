import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const sourceOrder = [
  'js/hangul.mjs',
  'data/tourist.mjs',
  'data/vocabulary.mjs',
  'data/predicates.mjs',
  'js/dictionary.mjs',
  'js/pronunciation.mjs',
  'js/translation.mjs',
  'js/pwa.mjs',
  'js/app.mjs',
];

const [html, css, ...modules] = await Promise.all([
  read('index.html'), read('css/styles.css'), ...sourceOrder.map(read),
]);

// The no-dependency modules use one-line named imports and export lists.
// Fail loudly if a new module uses syntax this simple concatenation cannot strip.
const script = modules.map((module, i) => {
  const source = module
    .replace(/^import \{[^\n]+\} from '[^'\n]+';\n/gm, '')
    .replace(/^export \{[^\n]+\};\n/gm, '')
    .replace(/^export (?=function )/gm, '');
  if (/^(?:import|export)\b/m.test(source)) {
    throw new Error('Unsupported module syntax in ' + sourceOrder[i]);
  }
  return source;
}).join('\n');
if (/<\/script/i.test(script) || /<\/style/i.test(css)) {
  throw new Error('Unsafe closing tag in inline asset');
}

const cssTag = '<link rel="stylesheet" href="./css/styles.css"/>';
const jsTag = '<script type="module" src="./js/app.mjs"></script>';
if (!html.includes(cssTag) || !html.includes(jsTag)) {
  throw new Error('Standalone asset placeholders changed');
}
const output = resolve(process.argv[2] ?? 'dist/hangul-builder.html');
await mkdir(dirname(output), { recursive: true });
await writeFile(output, html
  .replace(/^[ \t]*<!-- PWA_(HEAD|UI)_START -->[\s\S]*?<!-- PWA_\1_END -->\n/gm, '')
  .replace(cssTag, () => '<style>\n' + css + '</style>')
  .replace(jsTag, () => '<script>\n(() => {\n\'use strict\';\n' + script + '\n})();\n</script>'));
console.log(output);

// Reads the live (uncommented) book entries out of books.data.ts so build
// scripts share one source of truth with the app without compiling TypeScript.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DATA_FILE = fileURLToPath(new URL('../../src/app/core/data/books.data.ts', import.meta.url));

function field(block, name) {
  const m = block.match(new RegExp(`\\n\\s+${name}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`));
  return m ? m[2].replace(/\\(['"])/g, '$1') : undefined;
}

export function readCatalog() {
  const live = readFileSync(DATA_FILE, 'utf8')
    .split('\n')
    .filter((line) => !/^\s*\/\//.test(line))
    .join('\n');
  const body = live.slice(live.indexOf('BOOKS: Book[] = ['));
  return body
    .split(/\n  \{/)
    .slice(1)
    .map((block) => ({
      slug: field(block, 'slug'),
      title: field(block, 'title'),
      author: field(block, 'author'),
      image: field(block, 'image'),
    }))
    .filter((b) => b.slug);
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Checks the built site, so run `npm run build` first. */
const dist = 'dist';
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const pages = existsSync(dist) ? (readdirSync(dist, { recursive: true }) as string[]).filter((f) => f.endsWith('.html')) : [];

test('every internal link, anchor and image in the build resolves', { skip: pages.length ? false : 'no build found' }, () => {
  const html = new Map(pages.map((p) => [p.replaceAll('\\', '/'), readFileSync(join(dist, p), 'utf8')]));
  const broken: string[] = [];
  for (const [page, text] of html) {
    for (const [, url] of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:|data:)/.test(url!)) continue;
      const [path = '', hash] = url!.replaceAll('&#38;', '&').split('#');
      const clean = path.split('?')[0]!;
      if (clean && base && !clean.startsWith(base + '/')) { broken.push(`${page}: ${url} (missing base path)`); continue; }
      const rel = clean ? decodeURIComponent(clean.slice(base.length + 1)) : page;
      const file = rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel;
      if (!existsSync(join(dist, file))) broken.push(`${page}: ${url}`);
      else if (hash && !html.get(file)?.includes(`id="${hash}"`)) broken.push(`${page}: ${url} (no such anchor)`);
    }
  }
  assert.deepEqual([...new Set(broken)], []);
});

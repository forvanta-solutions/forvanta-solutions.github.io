import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const pages = ['index.html', 'about.html', 'services.html', 'contact.html'];
const read = file => readFileSync(resolve(root, file), 'utf8');
const section = (html, tag) => html.match(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`))?.[0];
for (const file of pages) {
    test(`${file}: shared layout, active navigation, unique IDs and internal links`, () => {
        const html = read(file);
        for (const tag of ['header','main','footer','dialog']) assert.equal([...html.matchAll(new RegExp(`<${tag}\\b`, 'g'))].length, 1);
        assert.match(section(html, 'header'), new RegExp(`href="${file.replace('.', '\\.') }" aria-current="page"`));
        assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
        assert.equal(section(html, 'footer'), section(read('index.html'), 'footer'));
        assert.equal(section(html, 'dialog'), section(read('index.html'), 'dialog'));
        const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
        assert.equal(new Set(ids).size, ids.length);
        assert.doesNotMatch(html, /<!-- @(include|slot)\b/);
        for (const [, target] of html.matchAll(/\b(?:href|src)="([^" ]+)"/g)) {
            if (/^(?:[\w+.-]+:|\/\/)/.test(target)) continue;
            const [path, hash] = target.split('#');
            assert.ok(existsSync(resolve(root, path || file)), `Broken path: ${target}`);
            if (hash && (!path || path.endsWith('.html'))) assert.ok(read(path || file).includes(`id="${hash}"`), `Broken anchor: ${target}`);
        }
    });
}
test('page titles are distinct', () => assert.equal(new Set(pages.map(file => section(read(file), 'title'))).size, pages.length));

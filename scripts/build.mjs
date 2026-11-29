// Dependency-free static build. Edit src/, never the generated docs/ files.
import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'src');
const output = resolve(root, 'docs');
const read = async (file) => {
    const path = resolve(source, file);
    if (!path.startsWith(source + sep)) throw new Error(`Invalid source path: ${file}`);
    return (await readFile(path, 'utf8')).trimEnd();
};
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

// A standalone include line inherits its indentation; nested includes are supported.
async function expand(file, stack = []) {
    if (stack.includes(file)) throw new Error(`Circular include: ${[...stack, file].join(' -> ')}`);
    const input = await read(file);
    const pattern = /^([ \t]*)<!-- @include ([\w./-]+) -->[ \t]*$/gm;
    let result = '', cursor = 0;
    for (const match of input.matchAll(pattern)) {
        result += input.slice(cursor, match.index);
        const fragment = await expand(match[2], [...stack, file]);
        result += fragment.split('\n').map(line => line ? match[1] + line : '').join('\n');
        cursor = match.index + match[0].length;
    }
    return result + input.slice(cursor);
}

function fill(template, slots) {
    return template.replace(/<!-- @slot ([\w-]+) -->/g, (_, key, offset) => {
        if (!Object.hasOwn(slots, key)) throw new Error(`Unknown slot: ${key}`);
        const indent = template.slice(template.lastIndexOf('\n', offset - 1) + 1, offset);
        const value = slots[key];
        return /^\s*$/.test(indent) ? value.replace(/\n/g, '\n' + indent) : value;
    });
}

const pages = JSON.parse(await read('data/pages.json'));
const navigation = JSON.parse(await read('data/navigation.json'));
const layout = await expand('layouts/base.html');
const rendered = new Map();
for (const page of pages) {
    if (!/^[a-z0-9-]+\.html$/.test(page.file) || !/^[a-z0-9-]+$/.test(page.slug) || rendered.has(page.file)) {
        throw new Error(`Invalid or duplicate page: ${page.file}`);
    }
    const links = current => navigation.map(({ href, label }) =>
        `<a href="${escapeHtml(href)}"${current === href ? ' aria-current="page"' : ''}>${escapeHtml(label)}</a>`
    ).join('\n');
    const html = fill(layout, {
        title: escapeHtml(page.title),
        description: escapeHtml(page.description),
        'body-attribute': page.bodyClass ? ` class="${escapeHtml(page.bodyClass)}"` : '',
        'structured-data': JSON.stringify(page.structuredData, null, 4).replace(/</g, '\\u003c'),
        'header-links': links(page.file),
        'footer-links': links(null),
        year: String(new Date().getFullYear()),
        content: await expand(`pages/${page.slug}/page.html`),
    });
    if (/<!-- @(include|slot)\b/.test(html)) throw new Error(`Unresolved template marker in ${page.file}`);
    rendered.set(page.file, html + '\n');
}
// docs/ is wholly generated. Render before replacing it so template errors don't erase it.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(resolve(source, 'assets'), resolve(output, 'assets'), { recursive: true });
await cp(resolve(source, 'favicon.svg'), resolve(output, 'favicon.svg'));
await writeFile(resolve(output, '.nojekyll'), '');
for (const [file, html] of rendered) await writeFile(resolve(output, file), html);
console.log(`Built ${rendered.size} static pages in docs/`);

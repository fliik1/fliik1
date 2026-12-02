import { readdir, writeFile } from 'node:fs/promises';
const dir = new URL('../public/images/', import.meta.url);
const files = (await readdir(dir)).filter(name => /\.(avif|gif|jpe?g|png|webp)$/i.test(name)).sort();
const paths = files.map(name => `./images/${encodeURIComponent(name)}`);
await writeFile(new URL('../src/photos.json', import.meta.url), JSON.stringify(paths, null, 2) + '\n');

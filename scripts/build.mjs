import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('index.html', 'dist/index.html');
await cp('src', 'dist/src', { recursive: true });
await writeFile('dist/README.txt', 'Static UselessAI™ bundle. Serve index.html with any static host.\n');
console.log('Built UselessAI™ static production bundle in dist/.');

// Gera o HTML estático da página: o celular pinta o conteúdo antes de baixar o React,
// e o Google recebe o texto completo já no HTML.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href);

const assets = await fs.readdir(path.join(dist, 'assets'));
const fonte = assets.find((f) => /^rubik-latin-wght-normal.*\.woff2$/.test(f));
const preload = fonte
  ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/${fonte}" />`
  : '';

const indexPath = path.join(dist, 'index.html');
const html = await fs.readFile(indexPath, 'utf8');
// O build SSR gera caminhos de asset absolutos (/assets/...), que quebram quando o site
// não está na raiz do domínio (ex.: usuario.github.io/repo/). Torna-os relativos.
const app = render().replace(/(src|href)="\/assets\//g, '$1="./assets/');
await fs.writeFile(indexPath, html.replace('<!--preload-->', preload).replace('<!--app-->', app));
await fs.rm(ssr, { recursive: true, force: true });

console.log('HTML estático gerado em dist/index.html');

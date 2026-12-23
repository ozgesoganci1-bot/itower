// src/ klasöründeki oyunu, internetsiz çalışan www/ klasörüne hazırlar.
import { build } from 'esbuild';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
await build({
  entryPoints: ['src/mobil.js', 'src/fonts.css'], outdir: 'www', bundle: true, target: 'safari15',
  loader: { '.woff2': 'file', '.woff': 'empty' }, assetNames: 'fonts/[name]',
});

let html = await readFile('src/index.html', 'utf8');
const swap = (from, to) => {
  if (!from.test(html)) throw new Error('Bulunamadı: ' + from);
  html = html.replace(from, to);
};
swap(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts.css">');
swap(/initial-scale=1"/, 'initial-scale=1,maximum-scale=1,viewport-fit=cover"');
swap(/<script>/, '<script src="mobil.js"></script>\n<script>');
await writeFile('www/index.html', html);
console.log('www/ hazır');

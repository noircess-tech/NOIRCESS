import { readdir, mkdir, copyFile, rm, lstat } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { publicAssets } from './public-assets.mjs';
const allowed = new Set(['.svg', '.jpeg', '.jpg', '.png', '.webp', '.avif', '.gif', '.ico']);
export function isPublicAsset(name) {
  return !name.startsWith('.') && allowed.has(extname(name).toLowerCase());
}
export async function copyPublicAssets(source, destination) {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const from = join(source, entry.name);
    const to = join(destination, entry.name);
    if (entry.isDirectory()) await copyPublicAssets(from, to);
    else if (entry.isFile() && isPublicAsset(entry.name)) await copyFile(from, to);
  }
}
export async function prepareAssets() {
  const root = fileURLToPath(new URL('../../assets/', import.meta.url));
  const destination = fileURLToPath(new URL('../public/assets/', import.meta.url));
  await rm(destination, { recursive: true, force: true });
  for(const path of publicAssets){const from=join(root,path),to=join(destination,path);if(!(await lstat(from)).isFile())throw Error('Non-file public asset: '+path);await mkdir(dirname(to),{recursive:true});await copyFile(from,to);}
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await prepareAssets();
  console.log('Generated explicit public asset allowlist.');
}

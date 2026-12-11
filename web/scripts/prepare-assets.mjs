import { readdir, mkdir, copyFile, rm, lstat, writeFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { publicAssets, optionalInterfaceAssets } from './public-assets.mjs';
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
export async function prepareAssets(
  root = fileURLToPath(new URL('../../assets/', import.meta.url)),
  destination = fileURLToPath(new URL('../public/assets/', import.meta.url)),
  manifest = fileURLToPath(new URL('../src/lib/interface-assets.generated.json', import.meta.url)),
  required = publicAssets,
  optional = optionalInterfaceAssets
) {
  await rm(destination, { recursive: true, force: true });
  const available = [];
  async function copy(path, optionalAsset = false) {
    const from = join(root,path), to = join(destination,path);
    let stat;
    try { stat = await lstat(from); } catch (error) {
      if (optionalAsset && error.code === 'ENOENT') { console.warn('Optional interface image not uploaded: '+path); return; }
      throw error;
    }
    if (!stat.isFile()) throw Error('Non-file public asset: '+path);
    await mkdir(dirname(to),{recursive:true});
    await copyFile(from,to);
    if (optionalAsset) available.push('/assets/'+path);
  }
  for (const path of required) await copy(path);
  for (const path of optional) await copy(path,true);
  await mkdir(dirname(manifest),{recursive:true});
  await writeFile(manifest,JSON.stringify(available,null,2)+'\n');
  return available;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await prepareAssets();
  console.log('Generated explicit public asset allowlist.');
}

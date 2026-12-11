import { readdir, mkdir, copyFile, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
  await copyPublicAssets(root, destination);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await prepareAssets();
  console.log('Generated public image/icon assets; non-image files excluded.');
}

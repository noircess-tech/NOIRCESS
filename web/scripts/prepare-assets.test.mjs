import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readdir, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { copyPublicAssets, isPublicAsset } from './prepare-assets.mjs';

test('only image/icon types are accepted', () => {
  for (const name of ['a.jpeg','A.PNG','icon.svg','image.webp']) assert.equal(isPublicAsset(name), true);
  for (const name of ['proposal.docx','document.pdf','.env','notes.txt','.hidden.png','script.js']) assert.equal(isPublicAsset(name), false);
});
test('recursive migration excludes documents and symlinks', async () => {
  const root = await mkdtemp(join(tmpdir(), 'noircess-assets-'));
  try {
    const source = join(root, 'source');
    const dest = join(root, 'dest');
    await mkdir(join(source, 'images'), { recursive: true });
    await writeFile(join(source, 'images','logo.png'), 'fixture');
    await writeFile(join(source, 'images','private.pdf'), 'fixture');
    await writeFile(join(source, 'images','proposal.docx'), 'fixture');
    await symlink(join(source, 'images','private.pdf'), join(source, 'images','linked.png'));
    await copyPublicAssets(source, dest);
    assert.deepEqual(await readdir(join(dest, 'images')), ['logo.png']);
  } finally { await rm(root, { recursive: true, force: true }); }
});

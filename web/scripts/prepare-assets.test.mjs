import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readdir, rm, symlink, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { copyPublicAssets, isPublicAsset, prepareAssets } from './prepare-assets.mjs';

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

test('required assets stay strict and optional showcases load when uploaded',async()=>{const root=await mkdtemp(join(tmpdir(),'noircess-optional-'));try{const source=join(root,'assets'),dest=join(root,'public'),manifest=join(root,'generated.json');await mkdir(source);await writeFile(join(source,'base.webp'),'base');const required=['base.webp'],optional=['new.webp'];assert.deepEqual(await prepareAssets(source,dest,manifest,required,optional),[]);assert.deepEqual(JSON.parse(await readFile(manifest,'utf8')),[]);await writeFile(join(source,'new.webp'),'new');assert.deepEqual(await prepareAssets(source,dest,manifest,required,optional),['/assets/new.webp']);assert.equal(await readFile(join(dest,'new.webp'),'utf8'),'new');await rm(join(source,'base.webp'));await assert.rejects(prepareAssets(source,dest,manifest,required,optional),{code:'ENOENT'});}finally{await rm(root,{recursive:true,force:true});}});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {legacyRedirects} from '../src/lib/legacy-routes.mjs';
test('legacy redirects are unique and terminate on six core routes',()=>{const sources=new Set(legacyRedirects.map(r=>r.source)); assert.equal(sources.size,legacyRedirects.length); for(const r of legacyRedirects){assert.ok(['/','/products','/solutions','/work','/company','/contact'].includes(r.destination));assert.ok(!sources.has(r.destination));}});

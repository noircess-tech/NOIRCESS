import {test} from 'node:test';
import assert from 'node:assert/strict';
import {siteSettings,pageSeo} from '../src/lib/seo.mjs';
import {securityHeaders} from '../src/lib/security.mjs';
test('indexing is opt-in, valid HTTPS origin only, preview blocked',()=>{assert.equal(siteSettings({}).indexing,false);const env={SITE_CANONICAL_ORIGIN:'https://example.invalid',SITE_INDEXING_ENABLED:'true',VERCEL_ENV:'production'};assert.equal(siteSettings(env).indexing,true);assert.equal(pageSeo('/work/stoxa',env).alternates.canonical,'https://example.invalid/work/stoxa');assert.equal(siteSettings({...env,VERCEL_ENV:'preview'}).indexing,false);for(const origin of ['http://example.invalid','https://example.invalid/path','https://user:pass@example.invalid','https://example.invalid?q=1'])assert.equal(siteSettings({...env,SITE_CANONICAL_ORIGIN:origin}).indexing,false);});
test('security headers restrict framing, forms, remote resources and production eval',()=>{const h=Object.fromEntries(securityHeaders().map(v=>[v.key,v.value]));assert.ok(h['Content-Security-Policy'].includes("frame-ancestors 'none'"));assert.ok(h['Content-Security-Policy'].includes("form-action 'self'"));assert.ok(!h['Content-Security-Policy'].includes('unsafe-eval'));assert.equal(h['X-Content-Type-Options'],'nosniff');assert.equal(h['X-Robots-Tag'],'noindex, nofollow');});

import {publicAssets} from './public-assets.mjs';
import {isPublicAsset} from './prepare-assets.mjs';
test('explicit allowlist contains safe unique asset paths',()=>{assert.equal(new Set(publicAssets).size,publicAssets.length);for(const path of publicAssets){assert.ok(isPublicAsset(path.split('/').at(-1)));assert.ok(!path.includes('..')&&!path.startsWith('/'));}});

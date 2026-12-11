import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
const require=createRequire(import.meta.url),axePath=require.resolve('axe-core/axe.min.js');
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000',dir='/tmp/noircess-quality';
await mkdir(dir,{recursive:true});
const paths=['/','/products','/solutions','/industries','/work','/company','/contact','/products/stoxa','/products/zentro','/products/fino','/products/haulo','/solutions/software-engineering','/solutions/artificial-intelligence','/solutions/digital-transformation','/solutions/creative-technology','/solutions/technology-advisory','/solutions/it-cloud-solutions','/work/noircess-website','/work/stoxa','/work/syvon','/work/novara','/privacy','/terms'];
const browser=await chromium.launch({headless:true}),report={routes:[],accessibility:[],layout:[],issues:[],performance:[]},documents=new Map(),links=new Set();
try{
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',bypassCSP:true});
 for(const path of paths){
  const res=await page.goto(base+path);assert.equal(res.status(),200,path);const headers=await res.allHeaders();
  assert.ok(headers['content-security-policy'],path+' CSP');assert.equal(headers['x-content-type-options'],'nosniff');assert.equal(headers['x-frame-options'],'DENY');assert.equal(headers['x-robots-tag'],'noindex, nofollow');
  const title=await page.title();assert.ok(title.includes('NOIRCESS'));assert.equal(await page.locator('h1').count(),1,path+' heading');
  if(path==='/contact')await page.getByRole('heading',{name:'Purpose',exact:true}).waitFor();
  const info=await page.evaluate(()=>({ids:Array.from(document.querySelectorAll('[id]'),e=>e.id),hrefs:Array.from(document.querySelectorAll('a[href]'),e=>e.href)}));documents.set(path,new Set(info.ids));
  for(const href of info.hrefs){const u=new URL(href);if(u.origin===new URL(base).origin)links.add(u.pathname+u.search+u.hash);}
  const duplicates=info.ids.filter((id,i)=>info.ids.indexOf(id)!==i);if(duplicates.length)report.issues.push({path,duplicates});
  report.routes.push({path,status:res.status(),title});
  await page.addScriptTag({path:axePath});
  for(const theme of ['dark','light']){
   await page.evaluate(async theme=>{document.documentElement.dataset.theme=theme;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));},theme);
   const result=await page.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
   report.accessibility.push({path,theme,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map(v=>v.id)});
  }
 }
 for(const href of links){const target=new URL(href,base);if(!documents.has(target.pathname)){const res=await page.request.get(target.origin+target.pathname+target.search);if(res.status()!==200){report.issues.push({broken:href,status:res.status()});continue;}}if(target.hash&&!documents.get(target.pathname)?.has(decodeURIComponent(target.hash.slice(1))))report.issues.push({missingAnchor:href});}
 for(const width of [320,360,768,1024,1440]){await page.setViewportSize({width,height:900});for(const path of paths.slice(0,7)){await page.goto(base+path);const result=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));report.layout.push({path,...result});if(result.scrollWidth>result.width)report.issues.push({path,overflow:result});}}
 // Test the explicitly configured CI origin without weakening production origin checks.
 const invalid=await page.request.post(base+'/api/contact',{headers:{origin:base},data:{}});assert.equal(invalid.status(),400);
 const foreign=await page.request.post(base+'/api/contact',{headers:{origin:'https://foreign.invalid'},data:{}});assert.equal(foreign.status(),403);
 assert.equal((await page.request.get(base+'/api/contact')).status(),405);assert.match(await (await page.request.get(base+'/robots.txt')).text(),/Disallow: \/\s/);assert.equal((await page.request.get(base+'/sitemap.xml')).status(),200);
 await page.close();
 for(const path of paths.slice(0,7)){const p=await browser.newPage({viewport:{width:360,height:800},reducedMotion:'reduce'});await p.addInitScript(()=>{window.__qa={lcp:null,cls:0};try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__qa.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__qa.cls+=e.value;}).observe({type:'layout-shift',buffered:true});}catch{}});await p.goto(base+path,{waitUntil:'networkidle'});await p.waitForTimeout(500);report.performance.push({path,...await p.evaluate(()=>({lcpMs:window.__qa.lcp,cls:window.__qa.cls,transferBytes:performance.getEntriesByType('resource').reduce((n,e)=>n+e.transferSize,0)}))});await p.close();}
 const redirectPage=await browser.newPage();for(const route of (await import('../src/lib/legacy-routes.mjs')).legacyRedirects){const r=await redirectPage.request.get(base+route.source,{maxRedirects:0});assert.equal(r.status(),307,route.source);assert.equal(new URL(r.headers().location,base).pathname,route.destination,route.source);}await redirectPage.close();
 const count=report.accessibility.reduce((n,r)=>n+r.violations.length,0);console.log('QUALITY SUMMARY '+JSON.stringify({routes:report.routes.length,links:links.size,layouts:report.layout.length,accessibilityViolations:count,issues:report.issues,performance:report.performance}));for(const a of report.accessibility.filter(a=>a.violations.length))console.log('AXE '+JSON.stringify(a));assert.equal(report.issues.length,0,'Internal links/anchors/layout issues');assert.equal(count,0,'Automated WCAG violations');
}finally{await writeFile(dir+'/quality.json',JSON.stringify(report,null,2));await browser.close();}

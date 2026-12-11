import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
try{
 for(const width of [320,360,768,1024,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/');
  await page.getByRole('heading',{level:1,name:/Engineering what comes next/}).waitFor();
  assert.equal(await page.getByRole('heading',{level:1}).count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow at '+width);
  const options=page.getByRole('group',{name:'Explore NOIRCESS products'});
  const feature=page.getByRole('article',{name:'Featured product'});
  for(const product of ['STOXA','ZENTRO','FINO','HAULO']){
   const button=options.getByRole('button',{name:new RegExp(product)});
   await button.click();
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   await feature.getByRole('heading',{name:product,exact:true}).waitFor();
   const visual=feature.locator('.digital-visual');await visual.waitFor();
   if(product==='HAULO')await visual.locator('img').evaluate(img=>img.decode());else assert.equal(await visual.getAttribute('data-interface'),product.toLowerCase());
   const href=await feature.getByRole('link',{name:'Discover '+product}).getAttribute('href');
   assert.ok(href?.startsWith('/products#'));
  }
  assert.equal(await page.locator('.home-work-card .digital-visual').count(),4);
  assert.equal(await page.getByRole('link',{name:'Discover NOIRCESS',exact:true}).evaluate(el=>getComputedStyle(el).textDecorationLine),'none');
  const hrefs=await page.locator('main a[href^="/"]').evaluateAll(links=>[...new Set(links.map(link=>link.getAttribute('href')))]);
  for(const href of hrefs){const target=new URL(href,base);const response=await page.request.get(target.origin+target.pathname);assert.equal(response.status(),200,href);if(target.hash){const html=await response.text();assert.ok(html.includes('id="'+target.hash.slice(1)+'"'),'Missing anchor '+href);}}
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Homepage browser tests passed at 320, 360, 768, 1024 and 1440px: responsive widths, product selection, brand images and all internal routes/anchors.');
}finally{await browser.close();}

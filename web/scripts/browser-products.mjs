import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
try{
 for(const width of [320,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/products');
  await page.getByRole('heading',{level:1}).waitFor();
  assert.equal(await page.locator('.product-card').count(),4);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Products overflow '+width);
  for(const name of ['STOXA','ZENTRO','FINO','HAULO']){
   const slug=name.toLowerCase();
   const link=page.getByRole('link',{name:'Explore '+name,exact:true});
   assert.equal(await link.getAttribute('href'),'/products/'+slug);
   assert.equal(await page.locator('#'+slug).count(),1);
   await link.click();
   await page.waitForURL('**/products/'+slug);
   await page.getByRole('heading',{level:1,name,exact:true}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Product detail overflow '+name+' '+width);
   await page.getByRole('img',{name:name+' brand mark'}).evaluate(img=>img.decode());
   const visual=page.locator('main .digital-visual');await visual.waitFor();if(name==='HAULO')await visual.locator('img').evaluate(img=>img.decode());else assert.equal(await visual.getAttribute('data-interface'),slug);
   const steps=page.getByRole('group',{name:'Illustrative workflow steps'}).getByRole('button');
   assert.equal(await steps.count(),3);
   await steps.nth(2).click();
   assert.equal(await steps.nth(2).getAttribute('aria-pressed'),'true');
   await page.getByRole('status').filter({hasText:'Step 3 of 3'}).waitFor();
   if(width<1024){
    await page.getByRole('button',{name:'Open menu',exact:true}).click();
    const menu=page.getByRole('dialog',{name:'Explore NOIRCESS'});
    await menu.waitFor();
    assert.equal(await menu.getByRole('link',{name:'Products',exact:true}).getAttribute('aria-current'),'page');
    await page.keyboard.press('Escape');
    await menu.waitFor({state:'hidden'});
   }else{
    const nav=page.getByRole('navigation',{name:'Main navigation',exact:true});
    assert.equal(await nav.getByRole('link',{name:'Products',exact:true}).getAttribute('aria-current'),'page');
   }
   await page.goto(base+'/products');
  }
  assert.equal((await page.goto(base+'/products/not-a-product')).status(),404);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Products browser tests passed: catalogue, four detail routes, product images, workflow controls, legacy anchors, responsive widths and 404.');
}finally{await browser.close();}

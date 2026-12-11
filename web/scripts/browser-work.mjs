import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
try{
 for(const width of [320,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/work');
  await page.getByRole('heading',{level:1}).waitFor();
  assert.equal(await page.locator('.work-project-card').count(),4);assert.equal(await page.locator('.work-project-card .digital-visual').count(),4);
  const filters=page.getByRole('group',{name:'Project categories'});
  await filters.getByRole('button',{name:'Enterprise systems',exact:true}).click();
  await page.getByRole('status').filter({hasText:'1 project'}).waitFor();
  assert.equal(await page.locator('.work-project-card').count(),1);
  await filters.getByRole('button',{name:'All',exact:true}).click();
  await page.getByRole('searchbox',{name:'Search projects'}).fill('novara');
  await page.getByRole('status').filter({hasText:'1 project'}).waitFor();
  await page.getByRole('searchbox',{name:'Search projects'}).fill('no-matching-project');
  await page.getByText('No matching projects.').waitFor();
  await page.getByRole('button',{name:'Reset filters'}).click();
  assert.equal(await page.locator('.work-project-card').count(),4);assert.equal(await page.locator('.work-project-card .digital-visual').count(),4);
  for(const [slug,title] of [['noircess-website','NOIRCESS Website'],['stoxa','STOXA'],['syvon','SYVON'],['novara','NOVARA']]){
   await page.getByRole('link',{name:'Explore '+title,exact:true}).click();
   await page.waitForURL('**/work/'+slug);
   await page.getByRole('heading',{level:1,name:title,exact:true}).waitFor();
   assert.equal(await page.locator('main .digital-visual').count(),1);const visual=page.locator('main .digital-visual');const picture=visual.locator('img');if(await picture.count())await picture.evaluate(img=>img.decode());else {assert.equal(slug,'novara');assert.equal(await visual.getAttribute('data-asset-state'),'fallback');}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Work overflow '+slug+' '+width);
   if(slug!=='novara')await page.getByRole('img',{name:title+' brand asset'}).evaluate(img=>img.decode());
   const tiles=page.locator('.work-gallery-tile');const tileCount=await tiles.count();
   if(tileCount){
    const tile=tiles.first();
    await tile.click();
    const viewer=page.getByRole('dialog',{name:'Project image viewer'});
    await viewer.waitFor();
    await viewer.getByRole('img').evaluate(img=>img.decode());
    if(tileCount>1){
     await viewer.getByRole('button',{name:'Next image'}).click();
     await viewer.getByRole('status').filter({hasText:'2 of 2'}).waitFor();
     await page.keyboard.press('ArrowLeft');
     await viewer.getByRole('status').filter({hasText:'1 of 2'}).waitFor();
    }
    await page.keyboard.press('Escape');
    await viewer.waitFor({state:'hidden'});
    assert.equal(await tile.evaluate(el=>document.activeElement===el),true);
   }
   else assert.equal(slug,'novara');
   await page.goto(base+'/work');
  }
  for(const id of ['software-engineering','enterprise-systems','digital-experiences','brand-and-creative-design'])assert.equal(await page.locator('#'+id).count(),1);
  assert.equal((await page.goto(base+'/work/unknown')).status(),404);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Work browser tests passed: four project profiles, filters, search, assets, legacy practice anchors and responsive detail pages.');
}finally{await browser.close();}

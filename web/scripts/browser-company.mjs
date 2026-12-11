import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
const members=[['Emmanuel Walei','Founder & C.E.O.','emmanuel.jpeg'],['Brenda Lagat','Co-Founder & Head of Tech','brenda.jpeg'],['Stacy Maua','Project Manager','stacy.jpeg'],['Ryan Lagat','Head of Product','lagat.jpeg'],['Ryan Tinega','Head of Creative','hail.jpeg']];
try{
 for(const width of [320,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/company');
  await page.getByRole('heading',{level:1,name:'Technology with purpose.'}).waitFor();
  assert.equal(await page.locator('.company-team-card').count(),5);
  for(const [name,role,filename] of members){
   const card=page.locator('.company-team-card').filter({has:page.getByRole('heading',{name,exact:true})});
   assert.equal(await card.count(),1);
   await card.getByText(role,{exact:true}).waitFor();
   const img=card.locator('img');const src=new URL(await img.getAttribute('src'),base);assert.ok((src.searchParams.get('url')||src.pathname).endsWith('/'+filename));await img.scrollIntoViewIfNeeded();await img.evaluate(el=>{el.loading='eager';});await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await img.elementHandle(),{timeout:15000});
  }
  for(const id of ['our-story','mission','vision','values','innovation','core-team','culture','our-journey','partnerships'])assert.equal(await page.locator('#'+id).count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Company overflow '+width);
  await page.getByRole('button',{name:'Search',exact:true}).click();
  const search=page.getByRole('dialog',{name:'Search NOIRCESS'});await search.waitFor();
  await search.getByRole('searchbox').fill('Ryan Tinega');
  const link=search.getByRole('link',{name:/Ryan Tinega/});await link.waitFor();
  const href=await link.getAttribute('href');assert.equal(href,'/company#ryan-tinega-head-of-creative');
  await link.click();await page.waitForURL('**/company#ryan-tinega-head-of-creative');
  assert.equal(await page.locator('#ryan-tinega-head-of-creative').count(),1);
  await search.waitFor({state:'hidden'});
  for(const route of ['/pages/about.html','/pages/Team.html']){const response=await page.goto(base+route);assert.equal(response.status(),200);assert.ok(page.url().endsWith('/company'));}
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Company browser tests passed: five members, correct distinct portrait paths, responsive widths, search and redirects.');
}finally{await browser.close();}

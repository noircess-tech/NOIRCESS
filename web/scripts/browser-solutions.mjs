import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
const items=[['software-engineering','Software Engineering'],['artificial-intelligence','Artificial Intelligence'],['digital-transformation','Digital Transformation'],['creative-technology','Creative Technology'],['technology-advisory','Technology Advisory'],['it-cloud-solutions','IT & Cloud Solutions']];
try{
 for(const width of [320,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/solutions');
  await page.getByRole('heading',{level:1}).waitFor();
  assert.equal(await page.locator('.solution-card-anchor').count(),6);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Solutions overflow '+width);
  const industries=page.getByRole('group',{name:'Select an industry'});
  await industries.getByRole('button',{name:'Transport & logistics',exact:true}).click();
  assert.equal(await industries.getByRole('button',{name:'Transport & logistics',exact:true}).getAttribute('aria-pressed'),'true');
  await page.locator('.industry-results').getByRole('link',{name:'Digital Transformation',exact:true}).waitFor();
  for(const [slug,title] of items){
   const card=page.locator('.solution-card-anchor').filter({has:page.getByRole('heading',{name:title,exact:true})});
   assert.equal(await card.count(),1);
   await card.getByRole('link',{name:'Explore '+title,exact:true}).click();
   await page.waitForURL('**/solutions/'+slug);
   await page.getByRole('heading',{level:1,name:title,exact:true}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Detail overflow '+slug+' '+width);
   const work=await page.getByRole('link',{name:'Explore related work',exact:true}).getAttribute('href');
   const target=new URL(work,base);const response=await page.request.get(target.origin+target.pathname);
   assert.equal(response.status(),200);
   assert.ok((await response.text()).includes('id="'+target.hash.slice(1)+'"'),'Missing work anchor '+work);
   await page.getByRole('link',{name:'Discuss this solution',exact:true}).click();
   await page.waitForURL('**/contact?solution='+slug);
   await page.locator('main form').getByText(title,{exact:true}).waitFor();
   await page.getByRole('button',{name:'Continue',exact:true}).click();
   assert.ok((await page.getByRole('textbox',{name:'Message'}).inputValue()).includes(title));
   await page.goto(base+'/solutions');
  }
  for(const id of ['software-development','graphic-design','it-support','pricing'])assert.equal(await page.locator('#'+id).count(),1);
  assert.equal((await page.goto(base+'/solutions/unknown')).status(),404);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Solutions browser tests passed: six detail routes, industry selector, related work, contextual enquiries, legacy anchors, responsive widths and 404.');
}finally{await browser.close();}

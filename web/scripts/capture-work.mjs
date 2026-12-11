import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
const output=process.env.SCREENSHOT_DIR||'/tmp/noircess-work-screenshots';
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const width of [360,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',colorScheme:'dark'});
  for(const [name,route] of [['home','/'],['industries','/industries'],['products','/products'],['company','/company'],['contact','/contact'],['work','/work'],['noircess-website','/work/noircess-website'],['stoxa','/work/stoxa'],['syvon','/work/syvon'],['novara','/work/novara']]){
   await page.goto(base+route);
   await page.getByRole('heading',{level:1}).waitFor();
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));});
   await page.screenshot({path:output+'/'+name+'-'+width+'.png',fullPage:true,animations:'disabled'});
  }
  await page.close();
 }
 console.log('Captured actual NOIRCESS branch renders at 360, 768 and 1440px.');
}finally{await browser.close();}

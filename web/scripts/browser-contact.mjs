import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000';
try{for(const width of [320,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 let attempts=0;await page.route('**/api/contact',async route=>{attempts++;const payload=route.request().postDataJSON();assert.equal(payload.consent,true);assert.equal(payload.name,'Test Person');await route.fulfill({status:attempts===1?503:200,contentType:'application/json',body:JSON.stringify({message:attempts===1?'Synthetic delivery failure.':'Accepted.'})});});
 await page.goto(base+'/contact?solution=software-engineering');await page.getByRole('heading',{name:'Purpose',exact:true}).waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.getByRole('textbox',{name:'Message',exact:true}).waitFor();assert.ok((await page.getByRole('textbox',{name:'Message',exact:true}).inputValue()).includes('Software Engineering'));
 await page.getByRole('textbox',{name:'Message',exact:true}).fill('Synthetic test enquiry. No real delivery.');
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.getByRole('textbox',{name:'Full name',exact:true}).fill('Test Person');await page.getByRole('textbox',{name:'Email address',exact:true}).fill('test@example.invalid');
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.getByRole('checkbox').check();await page.getByRole('button',{name:'Send enquiry',exact:true}).click();await page.getByRole('alert').filter({hasText:'Synthetic delivery failure.'}).waitFor();
 await page.getByRole('button',{name:'Back',exact:true}).click();assert.equal(await page.getByRole('textbox',{name:'Full name',exact:true}).inputValue(),'Test Person');await page.getByRole('button',{name:'Continue',exact:true}).click();await page.getByRole('button',{name:'Send enquiry',exact:true}).click();await page.getByRole('heading',{name:'Thank you for your enquiry.'}).waitFor();assert.equal(attempts,2);assert.deepEqual(errors,[]);await page.close();
}console.log('Contact wizard tests passed: adaptive flow, prefill, review, retained data, mocked failure and success. No external submission.');}finally{await browser.close();}

import {chromium} from 'playwright';
import lighthouse from 'lighthouse';
import {mkdir,writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
const dir='/tmp/noircess-quality';await mkdir(dir,{recursive:true});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3000',port=9222;
const chrome=spawn(chromium.executablePath(),['--headless','--no-sandbox','--disable-dev-shm-usage','--remote-debugging-port='+port,'--user-data-dir=/tmp/noircess-lighthouse-chrome'],{stdio:'ignore'});
const results=[];
try{let ready=false;for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:'+port+'/json/version')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}if(!ready)throw Error('Lighthouse Chrome not ready');
for(const [name,path] of [['home','/'],['products','/products'],['solutions','/solutions'],['industries','/industries'],['work','/work'],['company','/company'],['contact','/contact']]){const run=await lighthouse(base+path,{port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices']});if(!run?.lhr||run.lhr.runtimeError)throw Error('Lighthouse failed: '+name);const lhr=run.lhr;const row={page:name,performance:lhr.categories.performance.score*100,accessibility:lhr.categories.accessibility.score*100,bestPractices:lhr.categories['best-practices'].score*100,lcpMs:lhr.audits['largest-contentful-paint'].numericValue,cls:lhr.audits['cumulative-layout-shift'].numericValue,tbtMs:lhr.audits['total-blocking-time'].numericValue};results.push(row);await writeFile(dir+'/lighthouse-'+name+'.json',run.report);console.log('LIGHTHOUSE '+JSON.stringify(row));}
}finally{await writeFile(dir+'/lighthouse-summary.json',JSON.stringify(results,null,2));chrome.kill();}

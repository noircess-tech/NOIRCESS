import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css = readFileSync(new URL('../src/styles/tokens.css',import.meta.url),'utf8');
const palette = Object.fromEntries([...css.matchAll(/--noircess-(\d+):\s*(#[0-9a-f]{6})/gi)].map(m=>[m[1],m[2].toUpperCase()]));
const luminance = hex => {
 const rgb = hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
};
const contrast = (a,b) => {const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
test('all six approved brand values remain exact',()=>assert.deepEqual(palette,{'900':'#0A1F44','800':'#0D3E7C','600':'#1579E6','400':'#5BAFF9','200':'#B9DEFF','50':'#EAF6FF'}));
test('opaque text, link and action pairs meet 4.5:1',()=>{
 for(const [fg,bg] of [['50','900'],['200','900'],['50','800'],['200','800'],['900','200'],['900','400'],['900','50'],['800','50'],['800','200'],['50','900']]) assert.ok(contrast(palette[fg],palette[bg])>=4.5,fg+'/'+bg);
 for(const [fg,bg] of [[palette['50'],'#081A39'],[palette['200'],'#081A39'],[palette['900'],'#D9EDFF'],[palette['800'],'#D9EDFF']])assert.ok(contrast(fg,bg)>=4.5);
});
test('focus/control colours on opaque page and surface backgrounds meet 3:1',()=>{for(const [fg,bg] of [['400','900'],['400','800'],['800','50'],['800','200']])assert.ok(contrast(palette[fg],palette[bg])>=3);});

'use client';
import {useSyncExternalStore} from 'react';
import {validAppearance} from '@/lib/experience.mjs';
const key='noircess-appearance',event='noircess:appearance';
type Theme='light'|'dark';
function snapshot():Theme{
 const mode=validAppearance(document.documentElement.dataset.theme);
 return mode==='system'?(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):mode;
}
function serverSnapshot():Theme{return 'dark';}
function subscribe(callback:()=>void){
 const media=window.matchMedia('(prefers-color-scheme: light)');
 const onStorage=(e:StorageEvent)=>{if(e.key===key||e.key===null){document.documentElement.dataset.theme=validAppearance(e.newValue);callback();}};
 window.addEventListener(event,callback);window.addEventListener('storage',onStorage);media.addEventListener('change',callback);
 return ()=>{window.removeEventListener(event,callback);window.removeEventListener('storage',onStorage);media.removeEventListener('change',callback);};
}
function setTheme(value:Theme){document.documentElement.dataset.theme=value;try{localStorage.setItem(key,value);}catch{}window.dispatchEvent(new Event(event));}
export function AppearanceControl(){
 const theme=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
 const label=theme==='light'?'Switch to dark theme':'Switch to light theme';
 return <button type="button" className="icon-button theme-toggle" aria-label={label} title={label} data-theme-icon={theme==='light'?'sun':'moon'} onClick={()=>setTheme(snapshot()==='light'?'dark':'light')}>
 <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{theme==='light'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M19.07 4.93l-1.42 1.42M6.35 17.65l-1.42 1.42"/></>:<path d="M20.8 15.1A9 9 0 0 1 8.9 3.2 9 9 0 1 0 20.8 15.1Z"/>}</svg>
 </button>;
}

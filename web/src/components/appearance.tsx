'use client';
import { useId, useSyncExternalStore } from 'react';
import { validAppearance, type Appearance } from '@/lib/experience.mjs';
const key = 'noircess-appearance';
const event = 'noircess:appearance';
function snapshot(): Appearance { return validAppearance(document.documentElement.dataset.theme); }
function serverSnapshot(): Appearance { return 'system'; }
function subscribe(callback:()=>void) {
  window.addEventListener(event,callback);
  const onStorage=(e:StorageEvent)=>{if(e.key===key||e.key===null){document.documentElement.dataset.theme=validAppearance(e.newValue);callback();}};
  window.addEventListener('storage',onStorage);
  return ()=>{window.removeEventListener(event,callback);window.removeEventListener('storage',onStorage);};
}
function setAppearance(value:Appearance) {
  document.documentElement.dataset.theme=value;
  try { localStorage.setItem(key,value); } catch { /* Appearance remains usable without storage. */ }
  window.dispatchEvent(new Event(event));
}
export function AppearanceControl() {
  const id=useId();
  const mode=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  return <div className="appearance-control"><label className="sr-only" htmlFor={id}>Appearance</label><select id={id} value={mode} onChange={e=>setAppearance(validAppearance(e.target.value))}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>;
}

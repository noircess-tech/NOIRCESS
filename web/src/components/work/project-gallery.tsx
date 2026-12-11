'use client';
import Image from 'next/image';
import {useRef,useState} from 'react';
import type {ProjectMedia} from '@/lib/work';
export function ProjectGallery({media}:{media:readonly ProjectMedia[]}){
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement|null>(null);
 const [index,setIndex]=useState(0);
 if(!media.length)return null;
 const current=media[index];
 function close(){dialog.current?.close();trigger.current?.focus();}
 function move(delta:number){setIndex(i=>(i+delta+media.length)%media.length);}
 return <div className="work-gallery">
  <div className="work-gallery-grid">{media.map((item,i)=><button key={item.src} type="button" className="work-gallery-tile" aria-label={'View '+item.title} onClick={e=>{trigger.current=e.currentTarget;setIndex(i);dialog.current?.showModal();}}><span className="work-gallery-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 90vw, 40vw" unoptimized={item.src.endsWith('.svg')}/></span><span>{item.title}</span><small>{item.caption}</small></button>)}</div>
  <dialog ref={dialog} className="work-gallery-dialog" aria-label="Project image viewer" onClose={()=>trigger.current?.focus()} onCancel={e=>{e.preventDefault();close();}} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close();}else if(media.length>1&&e.key==='ArrowRight'){e.preventDefault();move(1);}else if(media.length>1&&e.key==='ArrowLeft'){e.preventDefault();move(-1);}}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
    <div className="work-gallery-panel"><div className="work-gallery-toolbar"><p role="status">{index+1} of {media.length} — {current.title}</p><button type="button" className="ui-button" data-variant="outline" onClick={close} autoFocus>Close viewer</button></div><div className="work-gallery-full"><Image src={current.src} alt={current.alt} fill sizes="95vw" unoptimized={current.src.endsWith('.svg')}/></div><p>{current.caption}</p>{media.length>1&&<div className="ui-actions"><button type="button" className="ui-button" data-variant="outline" onClick={()=>move(-1)}>Previous image</button><button type="button" className="ui-button" data-variant="outline" onClick={()=>move(1)}>Next image</button></div>}</div>
  </dialog>
 </div>;
}

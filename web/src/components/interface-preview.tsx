import Image from 'next/image';
import {hasInterfaceImage} from '@/lib/interface-assets';
const brands={
 stoxa:{title:'STOXA',fallback:'/assets/images/stoxa cross platform.jpeg',kind:'presentation'},
 zentro:{title:'ZENTRO',fallback:'/assets/images/zentro crossplatform.jpeg',kind:'presentation'},
 fino:{title:'FINO',fallback:'/assets/images/fino crossplatform.jpeg',kind:'presentation'},
 haulo:{title:'HAULO',fallback:'/assets/images/haulo crossplatform.jpeg',kind:'presentation'},
 'noircess-website':{title:'NOIRCESS',fallback:'/assets/images/noircess-logo.jpeg',kind:'brand'},
 syvon:{title:'SYVON',fallback:'/assets/images/syvon.svg',kind:'brand'},
 novara:{title:'NOVARA',fallback:null,kind:'text'}
} as const;
type Brand=keyof typeof brands;
export function InterfacePreview({slug}:{slug:string}){
 if(!Object.hasOwn(brands,slug))return null;
 const brand=slug as Brand, info=brands[brand];
 const preferred='/assets/images/interfaces/'+brand+'.webp';
 const uploaded=hasInterfaceImage(preferred);
 const src=uploaded?preferred:info.fallback;
 const caption=uploaded?(brand==='noircess-website'?'Actual website screenshots presented in device frames; tablet frame uses a scaled capture.':'Responsive interface design concept · illustrative imagery and sample data, not a live screenshot.'):(info.kind==='presentation'?'Existing product presentation · updated cross-device image pending.':'Updated cross-device presentation pending.');
 return <figure className="digital-visual" data-interface={brand} data-asset-state={uploaded?'uploaded':'fallback'}><div className="digital-image">{src?<Image src={src} alt={info.title+(uploaded?' interface presentation showing desktop, tablet and mobile devices':info.kind==='presentation'?' existing product presentation':' brand mark')} fill sizes="(max-width: 768px) 94vw, (max-width: 1200px) 48vw, 720px" unoptimized={src.endsWith('.svg')}/>:<span className="digital-placeholder">{info.title}</span>}</div><figcaption>{caption}</figcaption></figure>;
}

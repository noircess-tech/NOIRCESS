import Image from 'next/image';
const labels={stoxa:'STOXA',zentro:'ZENTRO',fino:'FINO',haulo:'HAULO','noircess-website':'NOIRCESS',syvon:'SYVON',novara:'NOVARA'} as const;
type Brand=keyof typeof labels;
export function InterfacePreview({slug}:{slug:string}){
 if(!Object.hasOwn(labels,slug))return null;
 const brand=slug as Brand;
 const title=labels[brand];
 const caption=brand==='noircess-website'?'Actual website screenshots presented in device frames; tablet frame uses a scaled capture.':'Responsive interface design concept · illustrative imagery and sample data, not a live screenshot.';
 return <figure className="digital-visual" data-interface={brand}><div className="digital-image"><Image src={'/assets/images/interfaces/'+brand+'.webp'} alt={title+' interface presentation showing desktop, tablet and mobile devices'} fill sizes="(max-width: 768px) 94vw, (max-width: 1200px) 48vw, 720px" quality={85}/></div><figcaption>{caption}</figcaption></figure>;
}

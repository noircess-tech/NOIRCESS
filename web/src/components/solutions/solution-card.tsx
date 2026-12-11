import Image from 'next/image';
import {ActionLink,Surface} from '@/components/ui';
import {entryId} from '@/lib/experience.mjs';
import type {Capability} from '@/lib/solutions';
export function SolutionCard({item,index}:{item:Capability;index:number}){
 const id=entryId(item.title);
 return <article id={id} className="solution-card-anchor">{item.legacy.filter(alias=>alias!==id).map(alias=><span id={alias} className="solution-legacy-anchor" key={alias} aria-hidden="true"/>)}<Surface kind={index===0?'glass':index===5?'raised':'flat'} className="solution-card ui-interactive"><div className="solution-card-top"><span className="solution-icon"><Image src={'/assets/icons/services/'+item.icon+'.svg'} width={28} height={28} alt="" unoptimized/></span><span className="ui-eyebrow">{String(index+1).padStart(2,'0')} / 06</span></div><h3>{item.title}</h3><p>{item.copy}</p><ActionLink href={'/solutions/'+item.slug} variant="outline">Explore {item.title}</ActionLink></Surface></article>;
}

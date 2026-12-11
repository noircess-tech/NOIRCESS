'use client';
import {useState} from 'react';
import Link from 'next/link';
import {capabilities} from '@/lib/solutions';
const industries=['Retail & commerce','Manufacturing & distribution','Transport & logistics','Professional services','Enterprise operations','Creative industries'] as const;
export function IndustryExplorer(){
 const [selected,setSelected]=useState<string>(industries[0]);
 const matching=capabilities.filter(item=>(item.industries as readonly string[]).includes(selected));
 return <div className="industry-explorer"><div className="industry-options" role="group" aria-label="Select an industry">{industries.map(industry=><button type="button" key={industry} aria-pressed={selected===industry} onClick={()=>setSelected(industry)}>{industry}</button>)}</div><div className="industry-results" aria-live="polite"><p className="ui-eyebrow">Potential applications</p><h3>{selected}</h3><p>Explore capabilities that may be relevant to your organisation.</p>{matching.map(item=><Link href={'/solutions/'+item.slug} key={item.slug}>{item.title}</Link>)}</div></div>;
}

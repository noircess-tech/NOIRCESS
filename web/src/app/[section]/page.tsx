import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sections } from '@/lib/site';
import { entryId } from '@/lib/experience.mjs';
import { Surface } from '@/components/ui';
import { Suspense } from 'react';
import { ContextualEnquiry, EnquiryForm } from '@/components/contact/legacy-enquiry';
type Props = {params: Promise<{section:string}>};
export const dynamicParams = false;
export function generateStaticParams(){return sections.filter(s=>s.slug!=='products'&&s.slug!=='solutions'&&s.slug!=='work'&&s.slug!=='company').map(s=>({section:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {section}=await params;const page=sections.find(s=>s.slug===section);return page?{title:page.title,description:page.description}:{};}
export default async function SectionPage({params}:Props){
 const {section}=await params;
 const page=sections.find(s=>s.slug===section);
 if(!page)notFound();
 return <><div className="ui-enter"><h1>{page.title}</h1><p>{page.description}</p></div>{page.entries.length>0&&<section><h2>{section==='company'?'Core team':'Overview'}</h2><div className="ui-bento">{page.entries.map((entry,i)=><Surface id={entryId(entry)} kind={i%2===0?'glass':'flat'} key={entry}>{entry}</Surface>)}</div></section>}{section==='contact'&&<Surface kind="raised"><Suspense fallback={<EnquiryForm/>}><ContextualEnquiry/></Suspense></Surface>}</>;
}

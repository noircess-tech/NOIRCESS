import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sections } from '@/lib/site';
import { entryId } from '@/lib/experience.mjs';
import { Button, Surface, TextField, TextArea } from '@/components/ui';
type Props = {params: Promise<{section:string}>};
export const dynamicParams = false;
export function generateStaticParams(){return sections.filter(s=>s.slug!=='products').map(s=>({section:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {section}=await params;const page=sections.find(s=>s.slug===section);return page?{title:page.title,description:page.description}:{};}
export default async function SectionPage({params}:Props){
 const {section}=await params;
 const page=sections.find(s=>s.slug===section);
 if(!page)notFound();
 return <><div className="ui-enter"><h1>{page.title}</h1><p>{page.description}</p></div>{page.entries.length>0&&<section><h2>{section==='company'?'Core team':'Overview'}</h2><div className="ui-bento">{page.entries.map((entry,i)=><Surface id={entryId(entry)} kind={i%2===0?'glass':'flat'} key={entry}>{entry}</Surface>)}</div></section>}{section==='contact'&&<Surface kind="raised"><form action="https://formspree.io/f/mpppebba" method="POST"><TextField label="Name" name="name" autoComplete="name" required minLength={2}/><TextField label="Email" name="email" type="email" autoComplete="email" required/><TextArea label="Message" name="message" required minLength={10} rows={5}/><Button type="submit">Send enquiry</Button></form></Surface>}</>;
}

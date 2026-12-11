import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sections } from '@/lib/site';
type Props = {params: Promise<{section:string}>};
export const dynamicParams = false;
export function generateStaticParams(){return sections.map(s=>({section:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {section}=await params;const page=sections.find(s=>s.slug===section);return page?{title:page.title,description:page.description}:{};}
export default async function SectionPage({params}:Props){
 const {section}=await params;
 const page=sections.find(s=>s.slug===section);
 if(!page)notFound();
 return <><h1>{page.title}</h1><p>{page.description}</p>{page.entries.length>0&&<section><h2>{section==='company'?'Core team':'Overview'}</h2><div className="grid">{page.entries.map(entry=><article key={entry}>{entry}</article>)}</div></section>}{section==='contact'&&<form action="https://formspree.io/f/mpppebba" method="POST"><label>Name<input name="name" autoComplete="name" required minLength={2}/></label><label>Email<input name="email" type="email" autoComplete="email" required/></label><label>Message<textarea name="message" required minLength={10} rows={5}/></label><button type="submit">Send enquiry</button></form>}</>;
}

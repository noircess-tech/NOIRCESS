import {SectionIcon} from '@/components/section-icon';
import {pageSeo} from '@/lib/seo.mjs';
import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ActionLink,Surface} from '@/components/ui';
import {getProject,projects} from '@/lib/work';
import {ProjectGallery} from '@/components/work/project-gallery';
import {InterfacePreview} from '@/components/interface-preview';
import '../../../styles/work.css';
type Props={params:Promise<{project:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({project:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=getProject((await params).project);return p?{...pageSeo('/work/'+p.slug),title:p.title+' — Work',description:p.summary}:{};}
export default async function WorkDetail({params}:Props){const p=getProject((await params).project);if(!p)notFound();return <div className="work-page"><nav className="work-breadcrumb" aria-label="Breadcrumb"><Link href="/work">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{p.title}</span></nav><section className="work-hero work-detail-hero"><div className="work-hero-art" aria-hidden="true"><i/><i/><i/></div><div><p className="ui-eyebrow">{p.kind} / {p.category}</p><h1>{p.title}</h1><p>{p.summary}</p><ActionLink href={p.related}>Explore related technology</ActionLink></div>{p.asset?<div className="work-brand-mark"><Image src={p.asset} fill sizes="160px" alt={p.title+' brand asset'} unoptimized={p.asset.endsWith('.svg')}/></div>:<span className="work-text-mark">NOVARA</span>}</section><section className="work-section"><SectionIcon name="screen" label="Digital interface"/><h2>Explore the experience.</h2><InterfacePreview slug={p.slug}/></section><section className="work-section"><SectionIcon name="work" label="Project context"/><h2>Overview.</h2><p>{p.context}</p><div className="ui-bento">{p.focus.map(f=><Surface kind="glass" key={f}><h3>{f}</h3></Surface>)}</div></section><section className="work-section"><SectionIcon name="solutions" label="Engineering & design"/><h2>Our approach.</h2><p>{p.approach}</p></section><section className="work-section"><Surface kind="raised"><SectionIcon name="shield" label="Project status"/><h2>Progress and evidence.</h2><p>{p.status}</p></Surface></section>{p.media?.length?<section className="work-section" aria-labelledby="gallery-title"><SectionIcon name="screen" label="Project visuals"/><h2 id="gallery-title">Explore the visuals.</h2><ProjectGallery media={p.media}/></section>:null}<section className="work-section"><h2>Explore more work.</h2><div className="ui-bento">{projects.filter(other=>other.slug!==p.slug).map(other=><Surface kind="flat" key={other.slug}><h3>{other.title}</h3><ActionLink href={'/work/'+other.slug} variant="outline">Explore {other.title}</ActionLink></Surface>)}</div></section><section className="work-cta"><h2>Have a project in mind?</h2><ActionLink href="/contact">Contact NOIRCESS</ActionLink></section></div>;}

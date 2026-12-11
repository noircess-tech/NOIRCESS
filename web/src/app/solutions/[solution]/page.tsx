import {pageSeo} from '@/lib/seo.mjs';
import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ActionLink,Surface} from '@/components/ui';
import {capabilities,getCapability,deliveryStages} from '@/lib/solutions';
import {entryId} from '@/lib/experience.mjs';
import '../../../styles/solutions.css';
type Props={params:Promise<{solution:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return capabilities.map(item=>({solution:item.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const item=getCapability((await params).solution);return item?{...pageSeo('/solutions/'+item.slug),title:item.title,description:item.copy}:{};}
export default async function SolutionPage({params}:Props){
 const item=getCapability((await params).solution);if(!item)notFound();
 const enquiry='/contact?solution='+item.slug;
 return <div className="solutions-page">
 <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span><span aria-current="page">{item.title}</span></nav>
 <section className="solutions-hero solution-detail-hero" aria-labelledby="solution-title"><div className="solutions-hero-art" aria-hidden="true"><i/><i/><i/><i/></div><div className="solutions-hero-copy"><p className="ui-eyebrow">NOIRCESS / Solutions</p><h1 id="solution-title">{item.title}</h1><h2>{item.headline}</h2><p>{item.copy}</p><ActionLink href={enquiry}>Discuss this solution</ActionLink></div><div className="solution-detail-icon"><Image src={'/assets/icons/services/'+item.icon+'.svg'} alt="" width={72} height={72} unoptimized/></div></section>
 <section className="solutions-section" aria-labelledby="services-title"><p className="ui-eyebrow">01 / Capabilities</p><h2 id="services-title">What we can explore together.</h2><div className="engagement-grid">{item.services.map(([title,copy])=><Surface kind="glass" key={title}><h3>{title}</h3><p>{copy}</p></Surface>)}</div></section>
 <section className="solutions-section" aria-labelledby="application-title"><p className="ui-eyebrow">02 / Business applications</p><h2 id="application-title">Designed around your context.</h2><div className="solution-industry-tags">{item.industries.map(industry=><span key={industry}>{industry}</span>)}</div><Surface kind="raised" className="solution-example"><p className="ui-eyebrow">Illustrative use case</p><p>{item.example}</p><small>Example of a possible engagement, not a published client case study.</small></Surface></section>
 <section className="solutions-section" aria-labelledby="approach-title"><p className="ui-eyebrow">03 / Our approach</p><h2 id="approach-title">A clear delivery process.</h2><ol className="solution-process">{deliveryStages.map((stage,index)=><li key={stage.title}><span className="solution-stage-number">{String(index+1).padStart(2,'0')}</span><h3>{stage.title}</h3><p>{stage.copy}</p></li>)}</ol></section>
 <section className="solutions-section solution-work"><div><p className="ui-eyebrow">04 / Related work</p><h2>Explore our practice.</h2><p>Discover relevant engineering or creative practice areas.</p></div><ActionLink href={'/work#'+entryId(item.work)} variant="outline">Explore related work</ActionLink></section>
 <section className="solutions-section" aria-labelledby="related-title"><p className="ui-eyebrow">05 / Other capabilities</p><h2 id="related-title">Connect more possibilities.</h2><div className="ui-bento">{capabilities.filter(other=>other.slug!==item.slug).map(other=><Surface key={other.slug} kind="flat"><h3>{other.title}</h3><ActionLink href={'/solutions/'+other.slug} variant="outline">Explore {other.title}</ActionLink></Surface>)}</div></section>
 <section className="solutions-cta"><h2>Get a tailored quotation.</h2><p>We’ll discuss your goals, scope and delivery requirements before agreeing commercial terms.</p><ActionLink href={enquiry}>Request a quote</ActionLink></section>
 </div>;
}

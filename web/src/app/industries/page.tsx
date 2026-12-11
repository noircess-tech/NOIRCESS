import {SectionIcon} from '@/components/section-icon';
import type {Metadata} from 'next';
import Link from 'next/link';
import {ActionLink,Surface} from '@/components/ui';
import {industries} from '@/lib/industries';
import {getProduct} from '@/lib/products';
import {getCapability} from '@/lib/solutions';
import {entryId} from '@/lib/experience.mjs';
import {pageSeo} from '@/lib/seo.mjs';
import '../../styles/industries.css';
export const metadata:Metadata={...pageSeo('/industries'),title:'Industries',description:'Explore NOIRCESS technology across commerce, manufacturing, transport, finance, professional services and creative industries.'};
export default function Industries(){return <div className="industries-page"><section className="industry-hero"><SectionIcon name="industries" label="Industries / NOIRCESS"/><h1>Different industries. Connected possibilities.</h1><p>Technology designed around the challenges and ambitions of your industry.</p><ActionLink href="#industry-catalogue">Explore industries</ActionLink></section><section id="industry-catalogue"><SectionIcon name="industries" label="Industry applications"/><h2>Technology in context.</h2><p>Explore potential applications, related products and capabilities. Product references describe development direction, not confirmed deployments.</p><div className="industry-grid">{industries.map(industry=><article id={entryId(industry.title)} key={industry.title}><Surface kind="glass" className="industry-card"><SectionIcon name="industries" label={industry.title}/><h3>{industry.title}</h3><p>{industry.description}</p><h4>Potential applications</h4><ul>{industry.applications.map(item=><li key={item}>{item}</li>)}</ul><h4>Related products</h4><div className="industry-links">{industry.products.map(slug=><Link key={slug} href={'/products/'+slug}>{getProduct(slug)?.name}</Link>)}</div><h4>Related solutions</h4><div className="industry-links">{industry.solutions.map(slug=><Link key={slug} href={'/solutions/'+slug}>{getCapability(slug)?.title}</Link>)}</div></Surface></article>)}</div></section><section className="industry-cta"><h2>Build around your industry.</h2><p>Explore the technology that fits your organisation.</p><ActionLink href="/contact">Start a conversation</ActionLink></section></div>;}

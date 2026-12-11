import type {Metadata} from 'next';
import Link from 'next/link';
import {SectionIcon,type SectionIconName} from '@/components/section-icon';
import {ActionLink} from '@/components/ui';
import {industries} from '@/lib/industries';
import {getCapability} from '@/lib/solutions';
import {entryId} from '@/lib/experience.mjs';
import {pageSeo} from '@/lib/seo.mjs';
import '../../styles/industries.css';
export const metadata:Metadata={...pageSeo('/industries'),title:'Industries',description:'Explore NOIRCESS capabilities across commerce, manufacturing, transport, finance, professional services and creative industries.'};
const capabilityIcons:Record<string,SectionIconName>={'software-engineering':'solutions','artificial-intelligence':'innovation','digital-transformation':'workflow','creative-technology':'screen','technology-advisory':'compass','it-cloud-solutions':'shield'};
export default function Industries(){return <div className="industries-page">
 <header className="industry-intro"><SectionIcon name="industries" label="Industries"/><h1>Industries.</h1><p>Technology and expertise for the way your industry works.</p></header>
 <section id="industry-catalogue" aria-label="Industries and capabilities"><div className="industry-grid">{industries.map(industry=><article className="industry-card" id={entryId(industry.title)} key={industry.title}><SectionIcon name={industry.icon} label={industry.title}/><h2>{industry.title}</h2><p>{industry.description}</p><h3>Our capabilities</h3><ul className="industry-capabilities">{industry.solutions.map(slug=>{const capability=getCapability(slug);if(!capability)return null;return <li key={slug}><Link href={'/solutions/'+slug}><SectionIcon name={capabilityIcons[slug]||'solutions'} label={capability.title}/><span>{capability.title}</span></Link></li>;})}</ul></article>)}</div></section>
 <section className="industry-cta"><div><h2>Build around your industry.</h2><p>Find the right technology for your organisation.</p></div><ActionLink href="/contact">Contact us</ActionLink></section>
 </div>;}

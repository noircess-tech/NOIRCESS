import {SectionIcon} from '@/components/section-icon';
import {pageSeo} from '@/lib/seo.mjs';
import type {Metadata} from 'next';
import {ActionLink,Surface} from '@/components/ui';
import {Portfolio} from '@/components/work/portfolio';
import {entryId} from '@/lib/experience.mjs';
import '../../styles/work.css';
export const metadata:Metadata={...pageSeo('/work'),title:'Work',description:'Explore selected NOIRCESS engineering, design and digital experience projects.'};
const practice=['Software engineering','Enterprise systems','Digital experiences','Brand and creative design'];
export default function WorkPage(){return <div className="work-page"><section className="work-hero"><div className="work-hero-art" aria-hidden="true"><i/><i/><i/></div><div><SectionIcon name="work" label="Selected work / NOIRCESS"/><h1>Ideas made real.</h1><p>Explore our engineering, design and technology project profiles, from our own products to collaborative opportunities.</p><ActionLink href="#portfolio">Explore our work</ActionLink></div></section><section className="work-section" id="portfolio"><SectionIcon name="work" label="Portfolio"/><h2>Selected projects.</h2><Portfolio/></section><section className="work-section"><SectionIcon name="solutions" label="Our practice"/><h2>Different challenges. Connected capabilities.</h2><div className="ui-bento">{practice.map(title=><Surface id={entryId(title)} key={title} kind="glass"><h3>{title}</h3><ActionLink href="#portfolio" variant="outline">View portfolio</ActionLink></Surface>)}</div></section><section className="work-cta"><h2>Build your next project with us.</h2><p>Tell us what you want to create.</p><ActionLink href="/contact">Start a conversation</ActionLink></section></div>;}

import type {Metadata} from 'next';
import {pageSeo} from '@/lib/seo.mjs';
import Image from 'next/image';
import Link from 'next/link';
import { ActionLink, Surface } from '@/components/ui';
import { ProductShowcase } from '@/components/home/product-showcase';
import { capabilities } from '@/lib/home';
import { projects } from '@/lib/work';
import { entryId } from '@/lib/experience.mjs';
import '../styles/home.css';

export const metadata:Metadata={...pageSeo('/'),description:'NOIRCESS builds technology products, software and digital experiences.'};
export default function Home(){
 return <div className="home-page">
   <section className="home-hero" aria-labelledby="home-hero-heading">
     <div className="home-hero-atmosphere" aria-hidden="true"><div className="home-orbit orbit-one"/><div className="home-orbit orbit-two"/><div className="home-orbit orbit-three"/><div className="home-orbit-core"/><span className="home-orbit-point"/></div>
     <div className="home-hero-content ui-enter">
       <p className="home-kicker"><span aria-hidden="true"/>Technology. Innovation. Impact.</p>
       <h1 id="home-hero-heading">Engineering what<br className="hero-desktop-break"/> comes <span>next.</span></h1>
       <p className="home-hero-description">We build intelligent products, powerful software and digital experiences that move businesses forward.</p>
       <div className="ui-actions"><ActionLink href="/products">Explore our products</ActionLink><ActionLink href="/solutions" variant="outline">Explore solutions</ActionLink></div>
     </div>
     <div className="home-hero-caption" aria-hidden="true"><span>NOIRCESS / TECHNOLOGY</span><span>IDEAS INTO IMPACT</span></div>
   </section>
   <section className="home-section home-intro" aria-labelledby="intro-heading">
     <p className="ui-eyebrow">01 / Who we are</p><div><h2 id="intro-heading">Technology with purpose.</h2><p className="home-lead">NOIRCESS brings engineering, creativity and technology together to solve problems and build useful digital products.</p><ActionLink href="/company" variant="outline">Discover NOIRCESS</ActionLink></div>
   </section>
   <section className="home-section" id="technology-ecosystem" aria-labelledby="products-heading">
     <div className="home-section-head"><div><p className="ui-eyebrow">02 / Our technologies</p><h2 id="products-heading">One vision. Multiple possibilities.</h2></div><ActionLink href="/products" variant="outline">All products</ActionLink></div>
     <ProductShowcase/>
   </section>
   <section className="home-section" id="technology-solutions" aria-labelledby="solutions-heading">
     <div className="home-section-head"><div><p className="ui-eyebrow">03 / What we do</p><h2 id="solutions-heading">Built around your ambitions.</h2></div><ActionLink href="/solutions" variant="outline">Our solutions</ActionLink></div>
     <div className="home-capabilities ui-bento">{capabilities.map((item,index)=><Surface key={item.title} kind={index===0?'glass':index===5?'raised':'flat'} data-wide={index===0||index===5?'true':undefined} className="home-capability ui-interactive"><span className="home-capability-icon"><Image src={'/assets/icons/services/'+item.icon+'.svg'} width={26} height={26} alt="" unoptimized/></span><div><h3><Link href={'/solutions#'+entryId(item.title)}>{item.title}</Link></h3><p>{item.copy}</p></div></Surface>)}</div>
   </section>
   <section className="home-section home-intro"><p className="ui-eyebrow">Industries</p><div><h2>Technology in context.</h2><p className="home-lead">Explore how our products and solutions can address the needs of different industries.</p><ActionLink href="/industries" variant="outline">Explore industries</ActionLink></div></section>
   <section className="home-section" id="selected-work" aria-labelledby="work-heading">
     <div className="home-section-head"><div><p className="ui-eyebrow">04 / Our work</p><h2 id="work-heading">Ideas into reality.</h2><p className="home-lead">Explore selected engineering, design and digital technology projects.</p></div><ActionLink href="/work" variant="outline">Explore work</ActionLink></div>
     <div className="home-work-grid">{projects.map(item=><Link className="home-work-card ui-interactive" href={'/work/'+item.slug} key={item.slug}><div className="home-work-visual" aria-hidden="true">{item.asset?<Image src={item.asset} alt="" width={112} height={112} unoptimized style={{objectFit:'contain',borderRadius:'12px',background:'#EAF6FF'}}/>:<strong style={{color:'#EAF6FF',letterSpacing:'.14em'}}>{item.title}</strong>}</div><div className="home-work-copy"><p className="ui-eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.summary}</p></div></Link>)}</div>
   </section>
   <section className="home-section home-innovation" aria-labelledby="innovation-heading">
     <div className="home-innovation-art" aria-hidden="true"><div className="home-innovation-grid"/><div className="home-innovation-ring"/><div className="home-innovation-center"/></div>
     <div><p className="ui-eyebrow">05 / Innovation</p><h2 id="innovation-heading">Explore. Engineer. Evolve.</h2><p className="home-lead">We approach technology with curiosity, combining thoughtful design and engineering to turn new possibilities into practical solutions.</p><ActionLink href="/company" variant="glass">Our company</ActionLink></div>
   </section>
   <section className="home-section home-contact" aria-labelledby="build-heading">
     <p className="ui-eyebrow">06 / Build with us</p><h2 id="build-heading">Let’s build what’s next.</h2><p>Bring us your challenges, ideas and ambitions.</p><ActionLink href="/contact">Start a conversation</ActionLink>
   </section>
 </div>;
}

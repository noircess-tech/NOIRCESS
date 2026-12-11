import {SectionIcon} from '@/components/section-icon';
import {pageSeo} from '@/lib/seo.mjs';
import type { Metadata } from 'next';
import {InterfacePreview} from '@/components/interface-preview';
import { ActionLink, Surface } from '@/components/ui';
import { products } from '@/lib/products';
import { entryId } from '@/lib/experience.mjs';
import '../../styles/products.css';
export const metadata: Metadata={...pageSeo('/products'),title:'Products',description:'Explore the NOIRCESS product ecosystem across enterprise technology, commerce, finance and mobility.'};
export default function ProductsPage(){
 return <div className="products-page">
   <section className="products-hero" aria-labelledby="products-title">
     <div className="products-orbit" aria-hidden="true"><i/><i/><i/><b/></div>
     <div className="products-hero-copy"><SectionIcon name="products" label="The NOIRCESS product ecosystem"/><h1 id="products-title">Technology for a world in motion.</h1><p>Different industries. One innovation mindset. Explore the products and ideas we are building around meaningful challenges.</p><ActionLink href="#ecosystem">Explore our technologies</ActionLink></div>
   </section>
   <section className="products-section" id="ecosystem" aria-labelledby="ecosystem-title">
     <SectionIcon name="products" label="Our technologies"/><h2 id="ecosystem-title">Four products. One vision.</h2>
     <div className="products-grid">{products.map(product=><article className="product-card" id={entryId(product.entry)} key={product.slug}>
       <span id={product.slug} className="product-legacy-anchor" aria-hidden="true"/>
       <div className="product-card-art"><InterfacePreview slug={product.slug}/></div>
       <div className="product-card-copy"><p className="ui-eyebrow">{product.category}</p><h3>{product.name}</h3><p>{product.description}</p><ActionLink href={'/products/'+product.slug} variant="outline">Explore {product.name}</ActionLink></div>
     </article>)}</div>
   </section>
   <section className="products-section" aria-labelledby="philosophy-title"><SectionIcon name="compass" label="Product philosophy"/><h2 id="philosophy-title">Innovation with purpose.</h2><p className="products-lead">We look beyond conventional approaches, prioritising useful experiences and meaningful value.</p><div className="ui-bento">{[{title:'Explore',copy:'Understand the challenge before choosing the technology.'},{title:'Simplify',copy:'Reduce complexity and focus on what matters.'},{title:'Create',copy:'Design and engineer around practical opportunities.'}].map(item=><Surface key={item.title} kind="glass"><h3>{item.title}</h3><p>{item.copy}</p></Surface>)}</div></section>
   <section className="products-cta" aria-labelledby="product-contact-title"><SectionIcon name="contact" label="Build with us"/><h2 id="product-contact-title">Interested in our technologies?</h2><p>Talk to NOIRCESS about our products, development direction and collaboration opportunities.</p><ActionLink href="/contact">Contact us</ActionLink></section>
 </div>;
}

import {SectionIcon} from '@/components/section-icon';
import {pageSeo} from '@/lib/seo.mjs';
import type { Metadata } from 'next';
import Image from 'next/image';
import {InterfacePreview} from '@/components/interface-preview';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ActionLink, Surface } from '@/components/ui';
import { ProductExplorer } from '@/components/products/product-explorer';
import { getProduct, products } from '@/lib/products';
import '../../../styles/products.css';
type Props={params:Promise<{product:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return products.map(product=>({product:product.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const product=getProduct((await params).product);return product?{...pageSeo('/products/'+product.slug),title:product.name+' — '+product.category,description:product.description}:{};}
export default async function ProductPage({params}:Props){
 const product=getProduct((await params).product);if(!product)notFound();
 return <div className="products-page product-detail">
  <nav className="product-breadcrumb" aria-label="Breadcrumb"><Link href="/products">Products</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
  <section className="products-hero product-detail-hero" aria-labelledby="product-title"><div className="products-orbit" aria-hidden="true"><i/><i/><i/><b/></div><div className="products-hero-copy"><p className="ui-eyebrow">{product.category}</p><h1 id="product-title">{product.name}</h1><h2>{product.headline}</h2><p>{product.description}</p><ActionLink href="/contact">Enquire about {product.name}</ActionLink></div><div className="product-detail-mark"><Image src={product.logo} alt={product.name+' brand mark'} fill sizes="(max-width: 640px) 120px, 200px"/></div></section>
  <section className="products-section"><SectionIcon name="screen" label="Interface showcase"/><h2>See the digital experience.</h2><InterfacePreview slug={product.slug}/></section>
  <section className="products-section" aria-labelledby="overview-title"><p className="ui-eyebrow">{product.status}</p><h2 id="overview-title">Designed around real needs.</h2><p className="products-lead">{product.overview}</p><div className="ui-bento">{product.areas.map(area=><Surface kind="glass" key={area.title}><h3>{area.title}</h3><p>{area.copy}</p></Surface>)}</div><p className="product-note">These focus areas describe product direction, not confirmed release availability.</p></section>
  <section className="products-section" aria-labelledby="explore-title"><SectionIcon name="compass" label="Product direction"/><h2 id="explore-title">See how the idea connects.</h2><ProductExplorer steps={product.scenario}/></section>
  <section className="products-section" aria-labelledby="related-title"><SectionIcon name="products" label="The ecosystem"/><h2 id="related-title">Explore more technologies.</h2><div className="ui-bento">{products.filter(item=>item.slug!==product.slug).map(item=><Surface key={item.slug} kind="flat"><h3>{item.name}</h3><p>{item.category}</p><ActionLink href={'/products/'+item.slug} variant="outline">Explore {item.name}</ActionLink></Surface>)}</div></section>
  <section className="products-cta"><h2>Discover what we are building.</h2><p>Contact NOIRCESS for current product information and demo availability.</p><div className="ui-actions"><ActionLink href="/contact">Get in touch</ActionLink><ActionLink href="/products" variant="outline">All products</ActionLink></div></section>
 </div>;
}

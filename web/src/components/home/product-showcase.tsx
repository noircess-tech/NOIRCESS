'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ActionLink } from '@/components/ui';
import { products } from '@/lib/home';
import { entryId } from '@/lib/experience.mjs';

export function ProductShowcase(){
  const [selected,setSelected]=useState(0);
  const product=products[selected];
  return <div className="home-showcase">
    <div className="home-product-options" role="group" aria-label="Explore NOIRCESS products">
      {products.map((item,index)=><button className="home-product-option" type="button" key={item.name} aria-pressed={selected===index} onClick={()=>setSelected(index)}>
        <span className="home-option-number">{item.number}</span><span><strong>{item.name}</strong><small>{item.category}</small></span><span className="home-option-dot" aria-hidden="true"/>
      </button>)}
    </div>
    <article className="home-product-feature" aria-label="Featured product" aria-live="polite">
      <div className="home-product-art" key={product.name}>
        <span className="home-product-orbit" aria-hidden="true"/>
        <span className="home-product-logo"><Image src={product.logo} alt={product.name+' brand mark'} fill sizes="(max-width: 640px) 108px, 144px" unoptimized /></span>
        <span className="home-product-index" aria-hidden="true">{product.number} / 04</span>
      </div>
      <div className="home-product-copy">
        <p className="ui-eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <ActionLink href={'/products#'+entryId(product.entry)}>Discover {product.name}</ActionLink>
      </div>
    </article>
  </div>;
}

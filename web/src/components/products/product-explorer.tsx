'use client';
import { useState } from 'react';
export function ProductExplorer({steps}:{steps:readonly string[]}){
 const [active,setActive]=useState(0);
 return <div className="product-explorer">
  <p className="ui-eyebrow">Illustrative workflow</p>
  <h3>Explore the concept</h3><p>This interactive walkthrough illustrates the product direction. It is not a live application, transaction or feature demonstration.</p>
  <div className="product-step-options" role="group" aria-label="Illustrative workflow steps">{steps.map((step,index)=><button key={step} type="button" aria-pressed={active===index} onClick={()=>setActive(index)}><span>{String(index+1).padStart(2,'0')}</span>{step}</button>)}</div>
  <div className="product-step-detail" role="status" aria-live="polite"><p className="ui-eyebrow">Step {active+1} of {steps.length}</p><h4>{steps[active]}</h4><div className="product-progress" aria-hidden="true">{steps.map((step,index)=><span key={step} data-active={index<=active}/>)}</div></div>
 </div>;
}

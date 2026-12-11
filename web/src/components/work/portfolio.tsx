'use client';
import {useState} from 'react';
import {projects,workCategories} from '@/lib/work';
import {ProjectCard} from './project-card';
export function Portfolio(){
 const [category,setCategory]=useState<string>('All');
 const [query,setQuery]=useState('');
 const term=query.trim().toLowerCase();
 const results=projects.filter(p=>(category==='All'||p.category===category)&&[p.title,p.summary,p.category,p.kind,...p.focus].join(' ').toLowerCase().includes(term));
 return <div className="work-portfolio"><div className="work-filter-bar"><div className="work-filters" role="group" aria-label="Project categories">{workCategories.map(c=><button key={c} type="button" aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="ui-field">Search projects<input type="search" className="ui-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a project"/></label></div><p role="status" className="work-count">{results.length} {results.length===1?'project':'projects'}</p>{results.length?<div className="work-grid">{results.map(project=><ProjectCard project={project} key={project.slug}/>)}</div>:<div className="ui-surface" data-surface="flat"><p>No matching projects.</p><button type="button" className="ui-button" data-variant="outline" onClick={()=>{setCategory('All');setQuery('');}}>Reset filters</button></div>}</div>;
}

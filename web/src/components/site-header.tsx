'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { navigation } from '@/lib/site';
import { findResults, routeIsActive } from '@/lib/experience.mjs';
import { searchIndex } from '@/lib/search';
import { AppearanceControl } from './appearance';
type Glyph='search'|'menu'|'close';
function GlyphIcon({name}:{name:Glyph}){
  const paths={search:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',menu:'M4 7h16M4 12h16M4 17h16',close:'M6 6l12 12M18 6 6 18'};
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function NavLinks({pathname,onNavigate}:{pathname:string;onNavigate?:()=>void}){
  return navigation.map(({slug,title})=>{const href='/'+slug;return <Link key={slug} href={href} aria-current={routeIsActive(pathname,href)?'page':undefined} onClick={onNavigate}>{title}</Link>;});
}
function backdropClose(e:MouseEvent<HTMLDialogElement>){if(e.target===e.currentTarget)e.currentTarget.close();}
export function SiteHeader(){
  const pathname=usePathname() || '/';
  const menu=useRef<HTMLDialogElement>(null);
  const search=useRef<HTMLDialogElement>(null);
  const searchInput=useRef<HTMLInputElement>(null);
  const searchButton=useRef<HTMLButtonElement>(null);
  const menuButton=useRef<HTMLButtonElement>(null);
  const [query,setQuery]=useState('');
  const [menuOpen,setMenuOpen]=useState(false);
  const [searchOpen,setSearchOpen]=useState(false);
  const results=findResults(searchIndex,query);
  function dismissSearch(){
    search.current?.close();
    setSearchOpen(false);
    setQuery('');
    searchButton.current?.focus();
  }
  function dismissMenu(){
    menu.current?.close();
    setMenuOpen(false);
    if(menuButton.current?.getClientRects().length)menuButton.current.focus();
    else searchButton.current?.focus();
  }
  function selectResult(e:MouseEvent<HTMLAnchorElement>,href:string){
    if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    search.current?.close();
    flushSync(()=>{setSearchOpen(false);setQuery('');});
    window.location.assign(href);
  }
  useEffect(()=>{
    const dismiss=()=>{if(search.current?.open)search.current.close();if(menu.current?.open)menu.current.close();};
    window.addEventListener('hashchange',dismiss);
    window.addEventListener('popstate',dismiss);
    return ()=>{window.removeEventListener('hashchange',dismiss);window.removeEventListener('popstate',dismiss);};
  },[]);
  useEffect(()=>{
    if(!searchOpen)return;
    const dialog=search.current;
    if(dialog&&!dialog.open){dialog.showModal();searchInput.current?.focus();}
  },[searchOpen]);
  function openSearch(){
    if(menu.current?.open)menu.current.close();
    setSearchOpen(true);
  }
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!e.repeat){
        e.preventDefault();
        if(menu.current?.open)menu.current.close();
        setSearchOpen(true);
      }
    }
    document.addEventListener('keydown',shortcut);
    return ()=>document.removeEventListener('keydown',shortcut);
  },[]);
  useEffect(()=>{
    const media=window.matchMedia('(min-width: 64rem)');
    const closeMenu=()=>{if(media.matches&&menu.current?.open)menu.current.close();};
    media.addEventListener('change',closeMenu);
    return ()=>media.removeEventListener('change',closeMenu);
  },[]);
  return <header className="site-header">
    <div className="site-nav-shell">
      <Link className="brand" href="/" aria-label="NOIRCESS home">NOIRCESS<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation"><NavLinks pathname={pathname}/></nav>
      <div className="header-actions">
        <div className="desktop-appearance"><AppearanceControl/></div>
        <button ref={searchButton} className="icon-button" type="button" aria-label="Search" aria-haspopup="dialog" aria-controls={searchOpen?"site-search":undefined} aria-expanded={searchOpen} onClick={openSearch}><GlyphIcon name="search"/></button>
        <button ref={menuButton} className="icon-button mobile-menu-button" type="button" aria-label="Open menu" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded={menuOpen} onClick={()=>{menu.current?.showModal();setMenuOpen(true);}}><GlyphIcon name="menu"/></button>
      </div>
    </div>
    <noscript><nav className="no-js-nav" aria-label="Navigation without JavaScript"><NavLinks pathname={pathname}/></nav></noscript>
    <dialog ref={menu} id="site-menu" className="site-dialog" aria-labelledby="menu-title" onKeyDownCapture={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismissMenu();}}} onCancel={e=>{e.preventDefault();dismissMenu();}} onClick={backdropClose} onClose={()=>{setMenuOpen(false);if(!search.current?.open){if(menuButton.current?.getClientRects().length)menuButton.current.focus();else searchButton.current?.focus();}}}>
      <div className="dialog-panel">
        <div className="dialog-top"><h2 id="menu-title">Explore NOIRCESS</h2><button type="button" className="icon-button" aria-label="Close menu" onClick={dismissMenu}><GlyphIcon name="close"/></button></div>
        <nav className="mobile-nav" aria-label="Mobile navigation"><NavLinks pathname={pathname} onNavigate={()=>menu.current?.close()}/></nav>
        <div className="menu-appearance"><span>Appearance</span><AppearanceControl/></div>
      </div>
    </dialog>
    {searchOpen&&<dialog ref={search} id="site-search" className="site-dialog" aria-labelledby="search-title" onKeyDownCapture={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismissSearch();}}} onCancel={e=>{e.preventDefault();dismissSearch();}} onClick={backdropClose} onClose={()=>{setQuery('');setSearchOpen(false);searchButton.current?.focus();}}>
      <div className="dialog-panel">
        <div className="dialog-top"><h2 id="search-title">Search NOIRCESS</h2><button type="button" className="icon-button" aria-label="Close search" onClick={dismissSearch}><GlyphIcon name="close"/></button></div>
        <label className="sr-only" htmlFor="global-search-input">Search products, solutions and company</label>
        <input id="global-search-input" ref={searchInput} className="ui-input search-input" type="search" placeholder="Search products, solutions and more" value={query} onChange={e=>setQuery(e.target.value)} autoComplete="off"/>
        <p className="search-summary" role="status" aria-live="polite">{query.trim()?results.length+' result'+(results.length===1?'':'s'):'Quick links'}</p>
        {results.length?<ul className="search-results">{results.map(result=><li key={result.href}><Link href={result.href} onClick={e=>selectResult(e,result.href)}><strong>{result.title}</strong><span>{result.description}</span></Link></li>)}</ul>:<p>No results. Try a product or solution name.</p>}
      </div>
    </dialog>}
  </header>;
}

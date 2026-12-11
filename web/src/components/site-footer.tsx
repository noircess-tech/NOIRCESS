import Link from 'next/link';
import { navigation } from '@/lib/site';
export function SiteFooter(){
 return <footer className="site-footer"><div className="footer-inner">
  <div className="footer-brand"><Link className="brand" href="/" aria-label="NOIRCESS home">NOIRCESS<span>.</span></Link><p>Technology. Innovation. Impact.</p></div>
  <nav aria-label="Footer navigation" className="footer-nav">{navigation.map(({slug,title})=><Link key={slug} href={'/'+slug}>{title}</Link>)}</nav>
  <div className="footer-bottom"><small>© {new Date().getFullYear()} NOIRCESS.</small><a className="icon-button" href="https://github.com/noircess-tech" aria-label="NOIRCESS on GitHub"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.9c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.79c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg></a></div>
 </div></footer>;
}

import Link from 'next/link';
import { sections } from '@/lib/site';
export default function Home(){return <><p>Technology. Innovation. Impact.</p><h1>Engineering what comes next.</h1><p>We build technology products and digital experiences.</p><p><Link href="/products">Explore our products</Link> · <Link href="/contact">Contact us</Link></p><section><h2>Explore NOIRCESS</h2><div className="grid">{sections.map(s=><article key={s.slug}><h3><Link href={'/'+s.slug}>{s.title}</Link></h3><p>{s.description}</p></article>)}</div></section></>;}

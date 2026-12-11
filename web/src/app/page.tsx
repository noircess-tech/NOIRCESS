import Link from 'next/link';
import { sections } from '@/lib/site';
import { ActionLink, Icon, Surface } from '@/components/ui';
const icons = ['layers','code','work','company','contact'] as const;
export default function Home(){
 return <><div className="ui-ambient ui-enter"><p className="ui-eyebrow">Technology. Innovation. Impact.</p><h1>Engineering what comes next.</h1><p>We build technology products and digital experiences.</p><div className="ui-actions"><ActionLink href="/products">Explore our products</ActionLink><ActionLink href="/contact" variant="outline">Contact us</ActionLink></div></div><section><h2>Explore NOIRCESS</h2><div className="ui-bento">{sections.map((s,i)=><Surface key={s.slug} kind={i===0?'glass':i===1?'raised':'flat'} className="ui-stack ui-interactive" data-wide={i===0?'true':undefined}><Icon name={icons[i]}/><h3><Link href={'/'+s.slug}>{s.title}</Link></h3><p>{s.description}</p></Surface>)}</div></section></>;
}

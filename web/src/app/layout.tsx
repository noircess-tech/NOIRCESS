import type { Metadata } from 'next';
import Link from 'next/link';
import { navigation } from '@/lib/site';
import './globals.css';
export const metadata: Metadata = { title: { default: 'NOIRCESS — Technology. Innovation. Impact.', template: '%s | NOIRCESS' }, description: 'NOIRCESS builds technology products and digital solutions.' };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><a className="skip" href="#content">Skip to content</a><header className="shell"><Link className="brand" href="/">NOIRCESS.</Link><nav aria-label="Main navigation">{navigation.map(({slug,title})=><Link key={slug} href={'/'+slug}>{title}</Link>)}</nav></header><main id="content" className="shell">{children}</main><footer className="shell"><strong>NOIRCESS.</strong><p>Technology. Innovation. Impact.</p><nav aria-label="Footer navigation">{navigation.map(({slug,title})=><Link key={slug} href={'/'+slug}>{title}</Link>)}</nav><small>© {new Date().getFullYear()} NOIRCESS.</small></footer></body></html>;
}

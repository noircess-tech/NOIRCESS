import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo.mjs';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import './globals.css';
export const metadata: Metadata = { ...pageSeo('/'), title: { default: 'NOIRCESS — Technology. Innovation. Impact.', template: '%s | NOIRCESS' }, description: 'NOIRCESS builds technology products and digital solutions.' };
const appearanceInit = "(function(){try{var t=localStorage.getItem('noircess-appearance');document.documentElement.dataset.theme=['light','dark','system'].includes(t)?t:'system';}catch(e){document.documentElement.dataset.theme='system';}})();";
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:appearanceInit}}/></head><body><a className="skip" href="#content">Skip to content</a><SiteHeader/><main id="content" className="shell" tabIndex={-1}>{children}</main><SiteFooter/></body></html>;
}

export function siteSettings(env=process.env){
 let origin;
 try{const u=new URL(env.SITE_CANONICAL_ORIGIN||'');if(u.protocol==='https:'&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&!u.hash&&!u.port)origin=u.origin;}catch{}
 return {origin,indexing:Boolean(origin&&env.SITE_INDEXING_ENABLED==='true'&&(!env.VERCEL_ENV||env.VERCEL_ENV==='production'))};
}
export function pageSeo(path,env=process.env){const {origin,indexing}=siteSettings(env);return {robots:{index:indexing,follow:indexing},...(origin?{alternates:{canonical:new URL(path,origin).href},openGraph:{url:new URL(path,origin).href,siteName:'NOIRCESS',type:'website',images:[{url:new URL('/assets/images/noircess-logo.jpeg',origin).href,alt:'NOIRCESS'}]}}:{})};}

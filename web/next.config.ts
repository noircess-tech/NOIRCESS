import type {NextConfig} from 'next';
import {legacyRedirects} from './src/lib/legacy-routes.mjs';
import {securityHeaders} from './src/lib/security.mjs';
import {siteSettings} from './src/lib/seo.mjs';
const config:NextConfig={poweredByHeader:false,images:{formats:['image/webp'],localPatterns:[{pathname:'/assets/images/**',search:''}],remotePatterns:[],dangerouslyAllowSVG:false},async redirects(){return legacyRedirects;},async headers(){return [{source:'/:path*',headers:securityHeaders(process.env.NODE_ENV==='production',siteSettings().indexing)}];}};
export default config;

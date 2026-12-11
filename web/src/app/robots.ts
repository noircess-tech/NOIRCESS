import type {MetadataRoute} from 'next';
import {siteSettings} from '@/lib/seo.mjs';
export default function robots():MetadataRoute.Robots{const {origin,indexing}=siteSettings();return indexing&&origin?{rules:{userAgent:'*',allow:'/',disallow:['/api/']},sitemap:origin+'/sitemap.xml'}:{rules:{userAgent:'*',disallow:'/'}};}

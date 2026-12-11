import type {MetadataRoute} from 'next';
import {siteSettings} from '@/lib/seo.mjs';
import {navigation} from '@/lib/site';
import {products} from '@/lib/products';
import {capabilities} from '@/lib/solutions';
import {projects} from '@/lib/work';
export default function sitemap():MetadataRoute.Sitemap{const {origin,indexing}=siteSettings();if(!origin||!indexing)return [];return [...navigation.map(n=>'/'+n.slug),...products.map(p=>'/products/'+p.slug),...capabilities.map(c=>'/solutions/'+c.slug),...projects.map(p=>'/work/'+p.slug),'/privacy','/terms'].map(path=>({url:origin+path}));}

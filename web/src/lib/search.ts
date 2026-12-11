import { sections } from './site';
import { capabilities } from './solutions';
import { projects } from './work';
import { entryId, type SearchEntry } from './experience.mjs';
export const searchIndex: SearchEntry[] = [
  { title:'Home', description:'NOIRCESS — Technology. Innovation. Impact.', href:'/', kind:'page' },
  ...sections.map(section=>({title:section.title,description:section.description,href:'/'+section.slug,kind:'page' as const})),
  ...sections.filter(section=>section.slug!=='solutions'&&section.slug!=='work').flatMap(section=>Array.from(section.entries as readonly string[]).map(entry=>({title:entry,description:section.title+' — '+section.description,href:'/'+section.slug+'#'+entryId(entry),kind:'entry' as const}))),
  ...capabilities.map(item=>({title:item.title,description:item.copy,href:'/solutions/'+item.slug,kind:'entry' as const})),
  ...projects.map(item=>({title:item.title+' — Work',description:item.summary,href:'/work/'+item.slug,kind:'entry' as const}))
];

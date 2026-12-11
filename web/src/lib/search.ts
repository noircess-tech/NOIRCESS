import { sections } from './site';
import { entryId, type SearchEntry } from './experience.mjs';
export const searchIndex: SearchEntry[] = [
  { title:'Home', description:'NOIRCESS — Technology. Innovation. Impact.', href:'/', kind:'page' },
  ...sections.map(section=>({title:section.title,description:section.description,href:'/'+section.slug,kind:'page' as const})),
  ...sections.flatMap(section=>Array.from(section.entries as readonly string[]).map(entry=>({title:entry,description:section.title+' — '+section.description,href:'/'+section.slug+'#'+entryId(entry),kind:'entry' as const})))
];

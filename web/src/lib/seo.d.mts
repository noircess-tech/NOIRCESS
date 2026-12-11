import type {Metadata} from 'next';
export function siteSettings(env?:NodeJS.ProcessEnv):{origin?:string;indexing:boolean};
export function pageSeo(path:string,env?:NodeJS.ProcessEnv):Metadata;

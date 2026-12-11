export type Appearance = 'system' | 'light' | 'dark';
export type SearchEntry = {title:string;description:string;href:string;kind:'page'|'entry'};
export const appearanceModes: Appearance[];
export function validAppearance(value: unknown): Appearance;
export function routeIsActive(pathname:string,href:string):boolean;
export function entryId(value:string):string;
export function findResults(index:readonly SearchEntry[],query:string,limit?:number):SearchEntry[];

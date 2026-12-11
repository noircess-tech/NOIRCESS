import available from './interface-assets.generated.json';
const uploaded = new Set<string>(available);
export function hasInterfaceImage(src:string){return uploaded.has(src);}

const paths={
 company:'M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1M9 13h1m4 0h1M10 21v-4h4v4',
 products:'M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
 solutions:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
 industries:'M3 21h18M4 21V11l5 3v-4l5 3V3h4l2 18M7 17h1m4 0h1m4 0h1',
 work:'M3 7h18v14H3zM8 7V3h8v4M3 12h18',
 innovation:'M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3m-8 8-3 3M9 12l3-3 3 3-3 3Z',
 contact:'M3 5h18v14H3zM3 6l9 7 9-7',
 compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3 6 7-2-2 7-7 2 2-7Z',
 team:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-1a3 3 0 1 0 0-6M2 20v-2a6 6 0 0 1 12 0v2M16 14a5 5 0 0 1 6 5v1',
 workflow:'M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7',
 screen:'M3 4h18v12H3zM8 20h8m-4-4v4',
 shield:'M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5l-8-3Zm-4 10 3 3 5-6',
 question:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3 6a3 3 0 1 1 4 3c-1 1-1 1-1 2m0 3h.01',
 link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2'
} as const;
export type SectionIconName=keyof typeof paths;
export function SectionIcon({name,label}:{name:SectionIconName;label:string}){return <span className="section-icon" title={label}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg><span className="sr-only">{label}</span></span>;}

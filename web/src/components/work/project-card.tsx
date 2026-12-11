import {InterfacePreview} from '@/components/interface-preview';
import {ActionLink} from '@/components/ui';
import type {Project} from '@/lib/work';
export function ProjectCard({project}:{project:Project}){
 return <article className="work-project-card" id={'project-'+project.slug}><InterfacePreview slug={project.slug}/><div className="work-project-copy"><p className="ui-eyebrow">{project.category} · {project.kind}</p><h3>{project.title}</h3><p>{project.summary}</p><ActionLink variant="outline" href={'/work/'+project.slug}>Explore {project.title}</ActionLink></div></article>;
}

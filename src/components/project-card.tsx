import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectArt } from "./project-art";
export function ProjectCard({project,index=0}:{project:Project;index?:number}){
 return <article className={`project-card project-card-${index%2===0?"wide":"offset"}`}>
  <Link href={`/work/${project.slug}`} className="project-visual-link" aria-label={`View ${project.name} concept case study`}><ProjectArt kind={project.display}/><span className="visual-open"><ArrowUpRight size={18}/></span></Link>
  <div className="project-card-meta"><span className="eyebrow">{project.number} / {project.sector}</span><Link href={`/work/${project.slug}`} className="project-title">{project.name}<ArrowUpRight size={18}/></Link><p>{project.summary}</p><span className="project-descriptor">{project.descriptor}</span></div>
 </article>
}

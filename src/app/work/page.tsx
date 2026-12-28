import type {Metadata} from "next";
import {projects} from "@/lib/projects";
import {ProjectCard} from "@/components/project-card";
export const metadata:Metadata={title:"Selected work",description:"Five independent concept projects exploring digital experiences for service businesses."};
export default function Work(){return <><section className="page-wrap page-intro"><div><span className="eyebrow">Portfolio / 2026</span><h1>Selected<br/><em>work.</em></h1><p>Five concept studies. Five different business contexts. Each explores a practical problem through brand direction, interface design and useful functionality.</p></div><div className="intro-aside">01—05 / CONCEPT PROJECTS<br/>ALL PROJECTS ARE FICTIONAL<br/>AND NOT CLIENT COMMISSIONS.</div></section><section className="page-wrap portfolio-list"><div className="work-grid">{projects.map((project,i)=><ProjectCard key={project.slug} project={project} index={i}/>)}</div></section></>}

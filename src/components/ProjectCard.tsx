import type { Project } from "../types";
import { getScratchId, getScratchThumbnail } from "../lib/scratch";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const id = getScratchId(project.scratch);

  return (
    <li>
      {id && <img src={getScratchThumbnail(id)} alt="" />}
      <h2>{project.title}</h2>
      <p>by {project.member}</p>
    </li>
  );
}
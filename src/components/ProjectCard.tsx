// draws one card in the gallery grid: the picture, the play button, the title and the member
import type { Project } from "../types";
import { getEmbedUrl, getThumbnail } from "../lib/project";

interface ProjectCardProps {
  project: Project;
  onPlay: (project: Project) => void;
}

export function ProjectCard({ project, onPlay }: ProjectCardProps) {
  const thumbnail = getThumbnail(project); 
  const playable = getEmbedUrl(project) !== null;

  return (
    <li className="card">
      <div className="stage">
        {thumbnail ? (
          <img src={thumbnail} alt="" />
        ) : (
          <div className="fallback">{project.title}</div>
        )}
        {playable && (
          <button
            type="button"
            className="play"
            aria-label={`Play ${project.title}`}
            onClick={() => onPlay(project)}
          >
            <span className="dot">▶</span>
          </button>
        )}
      </div>
      <h2>{project.title}</h2>
      <p className="by">by {project.member}</p>
    </li>
  );
}
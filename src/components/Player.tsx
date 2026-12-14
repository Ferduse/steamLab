// the popup window that plays a project

import { useEffect, useRef, useState } from "react";
import type { Project } from "../types";
import { getAspectRatio, getEmbedUrl } from "../lib/project";

interface PlayerProps {
  project: Project | null;
  onClose: () => void;
}

export function Player({ project, onClose }: PlayerProps) {
  // holds the actual popup box on the page so it can open or close it.
  const dialogRef = useRef<HTMLDialogElement>(null);

  // tracks whether the popup is open,  used to only load the game
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
    if (!project && dialog.open) dialog.close();
  }, [project]);

  function handleClose() {
    setIsOpen(false);
    onClose();
  }

  const src = project ? getEmbedUrl(project) : null;

  return (
    <dialog
      ref={dialogRef}
      className="player"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {project && (
        <>
          <header className="player-header">
            <div>
              <h2>{project.title}</h2>
              <p className="by">by {project.member}</p>
            </div>
            <button type="button" className="close" aria-label="Close" onClick={handleClose}>
              ×
            </button>
          </header>

          <div className="frame" style={{ aspectRatio: getAspectRatio(project) }}>
            {isOpen && src && (
              <iframe
                src={src}
                title={project.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
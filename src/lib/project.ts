// checks if its a scratch project or p5.js 
import type { Project } from "../types";
import { getScratchEmbed, getScratchId, getScratchThumbnail } from "./scratch";
import { getP5Embed } from "./p5";

// returns the web address that plays the project inside the popup or null 
export function getEmbedUrl(project: Project): string | null {
  switch (project.kind) {
    case "scratch": {
      const id = getScratchId(project.scratch);
      return id ? getScratchEmbed(id) : null;
    }
    case "p5":
      return getP5Embed(project.sketch);
  }
}
// returns the picture to show on the project's card or null 
export function getThumbnail(project: Project): string | null {
  switch (project.kind) {
    case "scratch": {
      const id = getScratchId(project.scratch);
      return id ? getScratchThumbnail(id) : null;
    }
    case "p5":
      return project.thumbnail ?? null;
  }
}

export function getAspectRatio(project: Project): string {
  switch (project.kind) {
    case "scratch":
      return "485 / 402";
    case "p5":
      return `${project.width ?? 400} / ${project.height ?? 400}`;
  }
}
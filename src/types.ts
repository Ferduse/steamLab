export const GROUPS = ["Explorers", "Juniors", "Teens"] as const;
export type Group = (typeof GROUPS)[number];

interface BaseProject {
  title: string;
  member: string;
  group?: Group;
}

export interface ScratchProject extends BaseProject {
  kind: "scratch";
  scratch: string;
}

export interface P5Project extends BaseProject {
  kind: "p5";
  sketch: string;      
  thumbnail?: string;  
  width?: number;      
  height?: number;
}

export type Project = ScratchProject | P5Project;
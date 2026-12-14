import { useState } from "react";
import { ProjectCard } from "./components/ProjectCard";
import { Player } from "./components/Player";
import { projects } from "./data/projects";
import { GROUPS, type Group, type Project } from "./types";
import "./App.css";

type Tab = Group | "All";
const TABS: Tab[] = ["All", ...GROUPS];

const KIND_LABELS: Record<Project["kind"], string> = {
  scratch: "Scratch",
  p5: "p5.js",
};
const KINDS = Object.keys(KIND_LABELS) as Project["kind"][];

function App() {
  const [selected, setSelected] = useState<Tab>("All");
  const [playing, setPlaying] = useState<Project | null>(null);

  // decides which projects to show for each tab
  const visibleProjects =
    selected === "All"
      ? projects
      : projects.filter((project) => project.group === selected);

  return (
    <>
      <header className="masthead">
        <p className="kicker">STEAM Makerspace</p>
        <h1>STEAM Gallery</h1>
        <p className="intro">Games, stories and art made by members in our BCNY STEAM Lab. Press play to try one.</p>
      </header>

      <nav className="filters">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={tab === selected}
            onClick={() => setSelected(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {KINDS.map((kind) => {
        const items = visibleProjects.filter((project) => project.kind === kind);
        if (items.length === 0) return null;

        return (
          <section key={kind} className="kind-section">
            <h2 className="section-title">
              {KIND_LABELS[kind]} <span className="count">{items.length}</span>
            </h2>
            <ul className="grid">
              {items.map((project) => (
                <ProjectCard key={project.title} project={project} onPlay={setPlaying} />
              ))}
            </ul>
          </section>
        );
      })}

      <Player project={playing} onClose={() => setPlaying(null)} />
    </>
  );
}

export default App;
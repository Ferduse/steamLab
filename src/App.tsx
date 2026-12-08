import { ProjectCard } from "./components/ProjectCard";
import { projects } from "./data/projects";
import "./App.css";

function App() {
  return (
    <ul>
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </ul>
  );
}

export default App;

import { projects } from "./data";
import ProjectPanel from "./ProjectPanel";
import MoreProjects from "./MoreProjects";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative"
    >
      <div className="px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(5rem,14vh,9rem)]">
        <h2
          id="projects-title"
          className="font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
        >
          Selected work
        </h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-paper/70">
          AI products built and deployed end to end. Each one has a live demo,
          tests, and a clear answer to where the model stops and the code takes
          over.
        </p>
      </div>

      {projects.map((project, i) => (
        // The wrapper keeps the id stable around the pinned panel, for navigation
        <div key={project.slug} id={project.slug}>
          <ProjectPanel project={project} index={i} total={projects.length} />
        </div>
      ))}

      <MoreProjects />
    </section>
  );
}

import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="site-container page-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects</h2>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article key={project.id} className="project-row" aria-labelledby={`project-${project.id}`}>
            <figure className={`project-visual project-visual-${project.id}`}>
              <img
                src={project.image}
                alt={project.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <figcaption>{project.visualLabel}</figcaption>
            </figure>
            <div className="project-copy">
              <p className="eyebrow">{project.field}</p>
              <h3 id={`project-${project.id}`}>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="tech-list" aria-label="Technologies">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="action-row project-actions">
                {project.caseStudy && (
                  <Link className="text-link" to={project.caseStudy}>
                    Read case study <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
                <a className="text-link" href={project.github} aria-label={`${project.title} on GitHub`}>
                  <Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/content";
import { ProjectImage } from "@/components/site/ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  const isSubcontract = project.category === "subcontract";

  return (
    <article className={`project-card ${isSubcontract ? "project-card-text-only" : ""}`}>
      {project.featureImage && <ProjectImage image={project.featureImage} placement="card" />}
      <div className="project-card-content">
        <div className="project-card-meta">
          <span className="category-label">{project.categoryLabel}</span>
          <span className="project-status">{project.status}</span>
          {project.period && <span className="project-period">{project.period}</span>}
        </div>
        <h3 className="project-title">
          {isSubcontract ? (
            project.title
          ) : (
            <Link to="/work/$slug" params={{ slug: project.slug }}>
              {project.title}
            </Link>
          )}
        </h3>
        <p className="project-description">{project.description}</p>
        <p className="project-role">{project.role}</p>
        <ul className="tag-list" aria-label="Project tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      {!isSubcontract && (
        <Link
          to="/work/$slug"
          params={{ slug: project.slug }}
          className="project-card-link"
          aria-label={`View ${project.title} case study`}
        >
          View case study <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}

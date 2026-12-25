import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card project-card-foldered">
      <img
        className="project-card-folder project-card-folder-light"
        src="/images/folder.png"
        alt=""
        aria-hidden="true"
      />
      <img
        className="project-card-folder project-card-folder-dark"
        src="/images/folder-darkmode.png"
        alt=""
        aria-hidden="true"
      />
      <span className="project-card-type">{project.categoryLabel}</span>
      <div className="project-card-content">
        <h3 className="project-title">
          {project.category === "subcontract" ? (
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
        {project.category !== "subcontract" && (
          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="project-card-link"
            aria-label={`View ${project.title} case study`}
          >
            View case study <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </article>
  );
}

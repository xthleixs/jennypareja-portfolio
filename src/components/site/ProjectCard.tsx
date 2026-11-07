import { Link } from "@tanstack/react-router";
import { type Project, tierLabels } from "@/data/content";
import { ImagePlaceholder } from "./Layout";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-lilac">
      {project.hasImage && <ImagePlaceholder label={project.title} className="aspect-[4/3] rounded-none" />}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs tracking-widest text-lilac uppercase">{tierLabels[project.tier]}</p>
        <h3 className="text-3xl">
          <Link to="/work/$slug" params={{ slug: project.slug }} className="hover:text-blush">
            {project.title}
          </Link>
        </h3>
        <p className="text-muted-foreground">{project.description}</p>
        <p className="text-sm">{project.role}</p>
        {project.highlights && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
        <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</li>
          ))}
        </ul>
        {project.link && (
          project.link.href ? (
            <a href={project.link.href} target="_blank" rel="noreferrer" className="text-sm text-blush underline">{project.link.label}</a>
          ) : (
            <p className="text-sm">{project.link.label}: <span className="placeholder-tag">{project.link.placeholder}</span></p>
          )
        )}
      </div>
    </article>
  );
}

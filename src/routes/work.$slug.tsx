import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find(
      (item) => item.slug === params.slug && item.category !== "subcontract",
    );
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.project.title
      ? `${loaderData.project.title} | Jenny Pareja`
      : "Jenny Pareja | Marketing Student";
    const description = loaderData?.project.description ?? "Project case study by Jenny Pareja.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: () => (
    <Section className="narrow-section">
      <h1 className="page-title">Project not found</h1>
      <Link to="/work" className="text-link">
        ← Back to work
      </Link>
    </Section>
  ),
});

function CaseStudy() {
  const { project } = Route.useLoaderData();
  return (
    <Section className="case-study">
      <Link to="/work" className="back-link">
        ← All work
      </Link>
      <div className="case-study-heading">
        <Eyebrow>
          {project.categoryLabel} · {project.status}
        </Eyebrow>
        <h1 className="page-title">{project.title}</h1>
        <p className="case-study-lede">{project.description}</p>
        <p className="case-study-role">My role: {project.role}</p>
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      {project.sections
        ?.filter(
          (section) => (section.paragraphs?.length ?? 0) > 0 || (section.bullets?.length ?? 0) > 0,
        )
        .map((section) => (
          <section key={section.heading} className="case-study-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      {project.externalLink && (
        <a
          href={project.externalLink.href}
          target="_blank"
          rel="noreferrer"
          className="button button-primary"
        >
          {project.externalLink.label} ↗
        </a>
      )}
      <Link to="/work" className="text-link">
        ← Back to all work
      </Link>
    </Section>
  );
}

import { Fragment } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";
import { ProjectImage } from "@/components/site/ProjectImage";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find(
      (item) => item.slug === params.slug && item.category !== "subcontract",
    );
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project
      ? `${project.caseStudy?.title ?? project.title} | Jenny Pareja`
      : "Jenny Pareja | Marketing Student";
    const description =
      project?.caseStudy?.summary[0] ??
      project?.description ??
      "Project case study by Jenny Pareja.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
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
        {project.caseStudy ? (
          <>
            <h1 className="page-title">{project.caseStudy.title}</h1>
            <p className="case-study-statement">
              <strong>{project.caseStudy.statement}</strong>
            </p>
            <p className="case-study-meta">
              <em>{project.caseStudy.meta}</em>
            </p>
            {project.caseStudy.summary.map((paragraph) => (
              <p key={paragraph} className="case-study-lede">
                {paragraph}
              </p>
            ))}
            {project.caseStudy.summaryLink && (
              <p className="case-study-lede">
                Instagram:{" "}
                <a
                  href={project.caseStudy.summaryLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  {project.caseStudy.summaryLink.label}
                </a>
              </p>
            )}
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
      {project.featureImage && (
        <ProjectImage image={project.featureImage} placement="feature" eager />
      )}
      {project.sections
        ?.filter(
          (section) =>
            (section.paragraphs?.length ?? 0) > 0 ||
            (section.bullets?.length ?? 0) > 0 ||
            Boolean(section.linkedParagraph),
        )
        .map((section) => (
          <Fragment key={section.heading}>
            <section className="case-study-section">
              <h2>{section.heading}</h2>
              <div>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.linkedParagraph && (
                  <p>
                    {section.linkedParagraph.before}
                    <a
                      href={section.linkedParagraph.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      {section.linkedParagraph.label}
                    </a>
                    {section.linkedParagraph.after}
                  </p>
                )}
                {section.bullets && section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.heading === "Status & links" && project.links && (
                  <ul className="tag-list">
                    {project.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-link"
                        >
                          {link.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
            {project.caseStudy && section.heading === "The Campaign Arc" && (
              <section className="case-study-gallery" aria-labelledby="campaign-gallery-heading">
                <h2 id="campaign-gallery-heading">Campaign screenshots</h2>
                <div className="case-study-gallery-grid">
                  {project.caseStudy.gallery.map((image) => (
                    <ProjectImage key={image.label} image={image} placement="gallery" />
                  ))}
                </div>
              </section>
            )}
          </Fragment>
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

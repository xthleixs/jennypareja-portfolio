import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/data/content";
import { caseStudies } from "@/data/caseStudies";
import { Section } from "@/components/site/Layout";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project, study: caseStudies[params.slug] };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.study?.title ?? loaderData?.project.title ?? "Jenny Pareja | Marketing Student";
    const description = loaderData?.study?.summary ?? loaderData?.project.description ?? "Project case study by Jenny Pareja.";
    return {
      meta: [
        { title: `${title} | Jenny Pareja` },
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
      <Link to="/work" className="text-link">← Back to work</Link>
    </Section>
  ),
});

function CaseStudy() {
  const { project, study } = Route.useLoaderData();
  const sections = study?.sections ?? project.sections ?? [];
  const desktopImages = study?.images?.desktop ?? [];
  const mobileImages = study?.images?.mobile ?? [];
  const imageCount = Math.max(desktopImages.length, mobileImages.length);

  return (
    <main className="case-study-page">
      <Section className="case-study-hero">
        <Link to="/work" className="back-link">← All work</Link>
        <div className="case-study-heading">
          <span className="case-study-type">{study?.eyebrow ?? project.categoryLabel}</span>
          <h1 className="page-title">{study?.title ?? project.title}</h1>
          {study?.meta && <p className="case-study-meta">{study.meta}</p>}
          <div className="case-study-summary">
            <p><strong>Summary:</strong> {study?.summary ?? project.description}</p>
            {study?.links && study.links.length > 0 && (
              <div className="case-study-links">
                {study.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>

      {imageCount > 0 && (
        <section className="case-study-media" aria-label="Project screenshots">
          {Array.from({ length: imageCount }, (_, index) => {
            const desktop = desktopImages[index];
            const mobile = mobileImages[index];
            const fallback = desktop ?? mobile;
            if (!fallback) return null;
            return (
              <figure className="case-study-image" key={desktop ?? mobile}>
                <picture>
                  {mobile && <source media="(max-width: 760px)" srcSet={mobile} />}
                  {desktop && <source media="(min-width: 761px)" srcSet={desktop} />}
                  <img src={fallback} alt={`${study?.title ?? project.title} project screenshot ${index + 1}`} loading="lazy" />
                </picture>
              </figure>
            );
          })}
        </section>
      )}

      <Section className="case-study-content">
        {sections.map((section) => (
          <section key={section.heading} className="case-study-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && section.bullets.length > 0 && (
              <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            )}
            {section.cards && section.cards.length > 0 && (
              <div className="case-study-cards">
                {section.cards.map((card) => (
                  <article className="case-study-card" key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        ))}
        <Link to="/work" className="text-link case-study-back">← Back to all work</Link>
      </Section>
    </main>
  );
}

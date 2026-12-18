import { createFileRoute } from "@tanstack/react-router";
import { projects, categoryOrder } from "@/data/content";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Jenny Pareja | Marketing Student" },
      {
        name: "description",
        content: "Live projects, class work, mock projects, and subcontract work by Jenny Pareja.",
      },
      { property: "og:title", content: "Jenny Pareja | Marketing Student" },
      {
        property: "og:description",
        content: "Live projects, class work, mock projects, and subcontract work by Jenny Pareja.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <Section>
      <Eyebrow>Portfolio</Eyebrow>
      <h1 className="page-title">Selected work</h1>
      <p className="section-intro">
        A collection of live projects, academic work, self-directed concepts, and selected creative
        support.
      </p>
      {categoryOrder.map(({ category, heading, description }) => {
        const items = projects.filter((project) => project.category === category);
        if (!items.length) return null;
        return (
          <section
            key={category}
            id={category}
            className="work-category"
            aria-labelledby={`category-${category}`}
          >
            <div className="work-category-heading">
              <div>
                <h2 id={`category-${category}`}>{heading}</h2>
                <p>{description}</p>
              </div>
              <span>{String(items.length).padStart(2, "0")}</span>
            </div>
            <div className="project-grid">
              {items.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        );
      })}
    </Section>
  );
}

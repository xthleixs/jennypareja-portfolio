import { createFileRoute } from "@tanstack/react-router";
import { projects, tierOrder } from "@/data/content";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Jenny Pareja | Marketing Designer" },
      { name: "description", content: "Brand systems, social media campaigns and content playbooks by Jenny Pareja, marketing designer in Cebu." },
      { property: "og:title", content: "Work — Jenny Pareja | Marketing Designer" },
      { property: "og:description", content: "Brand systems, social media campaigns and content playbooks by Jenny Pareja, marketing designer in Cebu." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <Section>
      <Eyebrow>Portfolio</Eyebrow>
      <h1 className="text-5xl md:text-7xl">Work</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Mock brands, real systems, and the projects I've built along the way.</p>
      {tierOrder.map(({ tier, heading }) => {
        const items = projects.filter((p) => p.tier === tier);
        if (!items.length) return null;
        return (
          <section key={tier} className="mt-16" aria-labelledby={`tier-${tier}`}>
            <h2 id={`tier-${tier}`} className="mb-6 border-b border-border pb-3 text-3xl">{heading}</h2>
            <div className={`grid gap-6 ${tier === "featured" ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {items.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </section>
        );
      })}
    </Section>
  );
}

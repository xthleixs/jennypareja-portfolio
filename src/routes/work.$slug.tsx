import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects, tierLabels } from "@/data/content";
import { Section, ImagePlaceholder } from "@/components/site/Layout";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.project.title} — Jenny Pareja | Marketing Designer` : "Project — Jenny Pareja";
    const desc = loaderData?.project.description ?? "Case study by Jenny Pareja.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: () => (
    <Section className="text-center">
      <h1 className="text-5xl">Project not found</h1>
      <Link to="/work" className="btn-outline mt-8">← Back to work</Link>
    </Section>
  ),
  errorComponent: () => (
    <Section className="text-center">
      <h1 className="text-5xl">This project didn't load</h1>
      <Link to="/work" className="btn-outline mt-8">← Back to work</Link>
    </Section>
  ),
});

function CaseStudy() {
  const { project } = Route.useLoaderData();
  return (
    <Section>
      <Link to="/work" className="text-sm text-blush hover:underline">← Back to work</Link>
      <p className="mt-10 text-xs tracking-widest text-lilac uppercase">{tierLabels[project.tier]}</p>
      <h1 className="mt-3 text-5xl md:text-7xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{project.description}</p>
      {project.hasImage && <ImagePlaceholder label={project.title} className="mt-10 aspect-[16/7]" />}
      <div className="mt-10 rounded-xl border border-dashed border-blush p-8 text-center">
        <h2 className="text-3xl">Case study coming soon</h2>
        <p className="mt-2 text-muted-foreground">The full write-up for this project is being prepared.</p>
      </div>
    </Section>
  );
}

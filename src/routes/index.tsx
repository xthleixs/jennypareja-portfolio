import { createFileRoute, Link } from "@tanstack/react-router";
import { site, projects, about } from "@/data/content";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jenny Pareja | Marketing Designer" },
      { name: "description", content: "Marketing designer in Cebu blending social media, brand identity and strategy. Design that thinks. Strategy that shows." },
      { property: "og:title", content: "Jenny Pareja | Marketing Designer" },
      { property: "og:description", content: "Marketing designer in Cebu blending social media, brand identity and strategy. Design that thinks. Strategy that shows." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = projects.filter((p) => p.tier === "featured").slice(0, 3);
  return (
    <>
      <section className="bg-hero flex min-h-[calc(100svh-4rem)] items-center justify-center">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center md:py-32">
          <Eyebrow>{site.name} · {site.role}</Eyebrow>
          <h1 className="mt-5 max-w-5xl text-5xl leading-[1.05] md:text-8xl">
            Design that thinks. <span className="text-gradient italic">Strategy that shows.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground">{site.bioLine}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/work" className="btn-primary">View work</Link>
            <Link to="/contact" className="btn-outline">Get in touch</Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div><Eyebrow>Selected projects</Eyebrow><h2 className="text-4xl md:text-5xl">Featured work</h2></div>
          <Link to="/work" className="text-sm text-blush underline-offset-4 hover:underline">All work →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </Section>

      <Section className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <div><Eyebrow>About</Eyebrow><h2 className="text-4xl md:text-5xl">Hi, I'm Jenny.</h2></div>
        <div>
          <p className="text-xl leading-relaxed text-muted-foreground">{about.teaser}</p>
          <Link to="/about" className="btn-outline mt-8">More about me</Link>
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border border-border bg-hero px-6 py-16 text-center md:px-16">
          <h2 className="text-4xl md:text-6xl">Have a brand that needs a <span className="text-gradient italic">story?</span></h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">I'm open to marketing designer roles in social media and graphic design.</p>
          <Link to="/contact" className="btn-primary mt-8">Get in touch</Link>
        </div>
      </Section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { site, projects, about } from "@/data/content";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section, Eyebrow, MonogramPanel } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      {
        name: "description",
        content:
          "Portfolio of Jenny Pareja, BSBA Marketing Management student interested in marketing design, social media, and graphic design.",
      },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = projects.filter((project) => project.featured);
  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <Eyebrow>
              {site.name} · {site.role}
            </Eyebrow>
            <h1>
              Creating with purpose. <em>Learning through practice.</em>
            </h1>
            <p>{site.bioLine}</p>
            <div className="hero-actions">
              <Link to="/work" className="button button-primary">
                View work
              </Link>
              <Link to="/contact" className="button button-secondary">
                Get in touch
              </Link>
            </div>
          </div>
          <MonogramPanel className="hero-artwork" />
        </div>
      </section>

      <Section className="reading-section">
        <Eyebrow>Portfolio guide</Eyebrow>
        <h2>How to read my work</h2>
        <p className="section-intro">
          The labels tell you what kind of work you're looking at and where it sits today.
        </p>
        <div className="category-guide">
          <Link to="/work" hash="live" className="category-guide-link">
            <span>01</span>
            <h3>Live projects</h3>
            <p>
              Self-initiated projects developed from personal ideas and carried through to
              execution.
            </p>
          </Link>
          <Link to="/work" hash="class" className="category-guide-link">
            <span>02</span>
            <h3>Class work</h3>
            <p>Academic projects and collaborative coursework.</p>
          </Link>
          <Link to="/work" hash="mock" className="category-guide-link">
            <span>03</span>
            <h3>Mock projects</h3>
            <p>Self-directed concepts created to explore brand and campaign thinking.</p>
          </Link>
          <Link to="/work" hash="subcontract" className="category-guide-link">
            <span>04</span>
            <h3>Subcontract work</h3>
            <p>Selected support work, with confidential client details kept private.</p>
          </Link>
        </div>
      </Section>

      <Section>
        <div className="section-heading-row">
          <div>
            <Eyebrow>Selected projects</Eyebrow>
            <h2>Featured work</h2>
          </div>
          <Link to="/work" className="text-link">
            All work ↗
          </Link>
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section className="home-about">
        <div>
          <Eyebrow>A little about me</Eyebrow>
          <h2>Marketing through a creative lens.</h2>
        </div>
        <div>
          <p>{about.teaser}</p>
          <Link to="/about" className="text-link">
            More about me ↗
          </Link>
        </div>
      </Section>

      <Section>
        <div className="contact-band">
          <Eyebrow>Start a conversation</Eyebrow>
          <h2>Have a project or role in mind?</h2>
          <p>I'm open to marketing designer roles in social media and graphic design.</p>
          <Link to="/contact" className="button button-primary">
            Get in touch
          </Link>
        </div>
      </Section>
    </>
  );
}

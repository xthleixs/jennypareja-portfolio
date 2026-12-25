import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Instagram, Linkedin, Mail } from "lucide-react";
import { site, projects, about, contact } from "@/data/content";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      {
        name: "description",
        content:
          "Portfolio of Jenny Pareja, BSBA Marketing Management student creating brand, social media, and digital work through practice.",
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
  const featuredTrack = useRef<HTMLDivElement>(null);

  function moveFeatured(direction: "previous" | "next") {
    featuredTrack.current?.scrollBy({
      left: direction === "next" ? 420 : -420,
      behavior: "smooth",
    });
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <Eyebrow>
              {site.name} · {site.role}
            </Eyebrow>
            <h1>
              Creating with purpose.
              <em>Learning through practice.</em>
            </h1>
            <p>
              BSBA Marketing Management student at Cebu Technological University, building digital
              projects and creating brand and social media work through hands-on practice.
            </p>
            <div className="hero-actions">
              <Link to="/work" className="button button-primary">
                View work
              </Link>
              <Link to="/contact" className="button button-secondary">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-orbit" aria-hidden="true" />
            <img
              className="hero-portrait"
              src="/images/hero-portrait.png"
              alt="Portrait of Jenny Pareja"
              width={1200}
              height={1200}
              fetchPriority="high"
            />
            <span className="hero-portrait-caption">JENNY PAREJA · MARKETING & DESIGN</span>
          </div>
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
            <p>
              Academic projects, research, and collaborative coursework.
            </p>
          </Link>
          <Link to="/work" hash="mock" className="category-guide-link">
            <span>03</span>
            <h3>Mock projects</h3>
            <p>
              Self-directed concepts created to explore brand and campaign thinking.
            </p>
          </Link>
          <Link to="/work" hash="subcontract" className="category-guide-link">
            <span>04</span>
            <h3>Subcontract work</h3>
            <p>
              Selected support work, with confidential client details kept private.
            </p>
          </Link>
        </div>
      </Section>

      <Section className="featured-section">
        <div className="section-heading-row">
          <div>
            <Eyebrow>Selected projects</Eyebrow>
            <h2>Featured work</h2>
          </div>
          <div className="featured-controls">
            <button
              type="button"
              className="slider-control"
              onClick={() => moveFeatured("previous")}
              aria-label="Previous featured projects"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="slider-control"
              onClick={() => moveFeatured("next")}
              aria-label="Next featured projects"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link to="/work" className="text-link">
              All work ↗
            </Link>
          </div>
        </div>
        <div className="featured-work-track" ref={featuredTrack} aria-label="Featured projects">
          {featured.map((project) => (
            <div className="featured-work-slide" key={project.slug}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <p className="slider-caption">
          A selection of live, academic, and concept work. Scroll to explore.
        </p>
      </Section>

      <Section className="home-about">
        <div className="home-about-image-wrap">
          <img
            className="home-about-image"
            src="/images/about-portrait.png"
            alt="Jenny Pareja smiling in a portrait"
            width={1200}
            height={1200}
            loading="lazy"
          />
        </div>
        <div className="home-about-copy">
          <Eyebrow>A little about me</Eyebrow>
          <h2>Marketing, with a design lens.</h2>
          <p>{about.teaser}</p>
          <Link to="/about" className="text-link">
            More about me ↗
          </Link>
        </div>
      </Section>

      <Section className="home-contact-section">
        <div className="home-contact-copy">
          <Eyebrow>Contact</Eyebrow>
          <h2>Let's talk about good work.</h2>
          <p>{contact.intro}</p>
        </div>
        <div className="home-contact-links">
          {contact.email && (
            <a className="home-contact-row" href={`mailto:${contact.email}`}>
              <Mail aria-hidden="true" />
              <span>
                <small>Email</small>
                {contact.email}
              </span>
            </a>
          )}
          {contact.linkedIn && (
            <a
              className="home-contact-row"
              href={contact.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" />
              <span>
                <small>LinkedIn</small>Jenny Pareja
              </span>
            </a>
          )}
          {contact.instagram && (
            <a
              className="home-contact-row"
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram aria-hidden="true" />
              <span>
                <small>Instagram</small>@jensight_
              </span>
            </a>
          )}
        </div>
      </Section>
    </>
  );
}

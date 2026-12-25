import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Instagram, Linkedin, Mail } from "lucide-react";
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
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email ?? "");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>
              Creating with purpose.
              <em>Learning through practice.</em>
            </h1>
            <p>
              BSBA Marketing Management student at Cebu Technological University. I build sites and
              apps and design social media content to learn what I study.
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
          </div>
        </div>
      </section>

      <Section className="reading-section">
        <Eyebrow>Portfolio guide</Eyebrow>
        <h2>How to read my work</h2>
        <p className="section-intro">
          Browse by work category. Select a category to jump to its projects on the Work page.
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
            <p>Academic projects, research, and collaborative coursework.</p>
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

      <Section className="featured-section home-project-preview">
        <div className="section-heading-row">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <h2>Work</h2>
            <p className="section-intro">
              A preview of all my projects. Scroll sideways to explore the collection.
            </p>
          </div>
        </div>
        <div className="featured-work-track" aria-label="All project previews">
          {projects.map((project) => (
            <div className="featured-work-slide" key={project.slug}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <p className="slider-caption">Scroll or swipe left and right to browse all projects.</p>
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
          <div className="home-about-skills">
            <h3>Skills &amp; tools</h3>
            <ul className="tag-list">
              {[...about.skills.professional, ...about.skills.soft].map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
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
            <div className="home-contact-row email-address-row">
              <Mail aria-hidden="true" />
              <span>
                <small>Email</small>
                <span className="email-address-value">{contact.email}</span>
              </span>
              <button className="email-copy-button" type="button" onClick={copyEmail} aria-label="Copy email address">
                {emailCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                <span>{emailCopied ? "Copied" : "Copy"}</span>
              </button>
            </div>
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
        <div className="contact-action-row">
          <a className="button button-secondary" href="/files/Jenny-Pareja-CV.pdf" download>
            Download my CV
          </a>
          {contact.email && (
            <a className="button button-primary contact-email-button" href={`mailto:${contact.email}`}>
              <Mail aria-hidden="true" />
              Email me
            </a>
          )}
        </div>
      </Section>
    </>
  );
}

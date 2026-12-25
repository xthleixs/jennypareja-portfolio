import { createFileRoute } from "@tanstack/react-router";
import { about } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Jenny Pareja | Marketing Student" },
      {
        name: "description",
        content: "About Jenny Pareja, marketing student and creative practitioner.",
      },
      { property: "og:title", content: "Jenny Pareja | Marketing Student" },
      {
        property: "og:description",
        content: "About Jenny Pareja, marketing student and creative practitioner.",
      },
      { property: "og:type", content: "profile" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Section className="about-layout about-page-intro">
        <div className="about-page-portrait">
          <img
            className="about-hero-portrait"
            src="/images/hero-portrait.png"
            alt="Portrait of Jenny Pareja"
            width={1200}
            height={1200}
          />
        </div>
        <div className="about-copy">
          <Eyebrow>About</Eyebrow>
          <h1 className="page-title">A little about me.</h1>
          {about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section className="about-details-section">
        <div className="about-details-heading">
          <div>
            <Eyebrow>Background &amp; capabilities</Eyebrow>
            <h2>More about my work.</h2>
          </div>
          <p>Scroll horizontally to explore each section.</p>
        </div>
        <div className="about-details-track" aria-label="About details, scroll horizontally">
          <article className="about-details-slide">
            <h3>Education</h3>
            <div className="about-record-list">
              {about.education.map((item) => (
                <div className="about-record" key={item.institution}>
                  <h4>{item.institution}</h4>
                  <p>{item.qualification}</p>
                  <span>{item.period}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="about-details-slide">
            <h3>Certifications</h3>
            <div className="about-record-list">
              {about.certifications.map((item) => (
                <div className="about-record" key={item.name}>
                  <h4>{item.name}</h4>
                  <p>{item.issuer}</p>
                  <span>{item.date}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="about-details-slide about-skills-slide">
            <h3>Skills &amp; tools</h3>
            <div className="about-skill-group">
              <h4>Marketing, design &amp; tools</h4>
              <ul className="tag-list">
                {about.skills.professional.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="about-skill-group">
              <h4>Soft skills</h4>
              <ul className="tag-list">
                {about.skills.soft.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}

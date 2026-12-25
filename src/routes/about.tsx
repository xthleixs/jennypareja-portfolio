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
      <Section className="about-layout">
        <div className="about-copy">
          <Eyebrow>About</Eyebrow>
          <h1 className="page-title">A little about me.</h1>
          {about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="home-about-image-wrap about-page-portrait">
          <img
            className="home-about-image"
            src="/images/about-portrait.png"
            alt="Jenny Pareja portrait"
            width={1200}
            height={1200}
          />
        </div>
      </Section>

      <Section className="about-detail-section">
        <h2>Education</h2>
        <div className="about-record-list">
          {about.education.map((item) => (
            <article className="about-record" key={item.institution}>
              <h3>{item.institution}</h3>
              <p>{item.qualification}</p>
              <span>{item.period}</span>
            </article>
          ))}
        </div>
      </Section>

      <Section className="about-detail-section">
        <h2>Certifications</h2>
        <div className="about-record-list">
          {about.certifications.map((item) => (
            <article className="about-record" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.issuer}</p>
              <span>{item.date}</span>
            </article>
          ))}
        </div>
      </Section>

      <Section className="about-detail-section">
        <h2>Skills &amp; tools</h2>
        <div className="about-skill-group">
          <h3>Marketing, design &amp; tools</h3>
          <ul className="tag-list">
            {about.skills.professional.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <div className="about-skill-group">
          <h3>Soft skills</h3>
          <ul className="tag-list">
            {about.skills.soft.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { about } from "@/data/content";
import { Section, Eyebrow, MonogramPanel } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Jenny Pareja | Marketing Student" },
      {
        name: "description",
        content:
          "About Jenny Pareja, BSBA Marketing Management student at Cebu Technological University, Main Campus.",
      },
      { property: "og:title", content: "Jenny Pareja | Marketing Student" },
      {
        property: "og:description",
        content:
          "About Jenny Pareja, BSBA Marketing Management student at Cebu Technological University, Main Campus.",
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
          <Link to="/contact" className="text-link about-contact-link">
            Get in touch ↗
          </Link>
        </div>
        <MonogramPanel className="about-artwork" />
      </Section>

      {about.education.length > 0 && (
        <Section className="about-detail-section">
          <h2>Education</h2>
          <div className="about-detail-list">
            {about.education.map((item) => (
              <article className="about-detail-item" key={item.institution}>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                <span>{item.period}</span>
              </article>
            ))}
          </div>
        </Section>
      )}

      {(about.skills.professional.length > 0 || about.skills.soft.length > 0) && (
        <Section className="about-detail-section">
          <h2>Skills &amp; tools</h2>
          {about.skills.professional.length > 0 && (
            <div className="about-skill-group">
              <h3>Marketing, design &amp; tools</h3>
              <ul className="tag-list">
                {about.skills.professional.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          )}
          {about.skills.soft.length > 0 && (
            <div className="about-skill-group">
              <h3>Soft skills</h3>
              <ul className="tag-list">
                {about.skills.soft.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {about.certifications.length > 0 && (
        <Section className="about-detail-section">
          <h2>Certifications</h2>
          <div className="about-detail-list">
            {about.certifications.map((item) => (
              <article className="about-detail-item" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.issuer} · Certificate of completion</p>
                <span>{item.date}</span>
              </article>
            ))}
          </div>
        </Section>
      )}

      {about.experience.length > 0 && (
        <Section className="about-detail-section">
          <h2>Experience</h2>
          <div className="about-detail-list">
            {about.experience.map((item) => (
              <article className="about-detail-item" key={`${item.role}-${item.organization}`}>
                <h3>{item.role}</h3>
                <p>
                  {item.organization}
                  {item.context ? ` · ${item.context}` : ""}
                </p>
                {item.location && <span>{item.location}</span>}
                {item.period && <span>{item.period}</span>}
                {item.responsibilities && (
                  <ul>
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

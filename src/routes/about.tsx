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
        <div className="about-copy">
          <Eyebrow>About</Eyebrow>
          <h1 className="page-title">A little about me.</h1>
          {about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="about-page-portrait">
          <img
            className="home-about-image"
            src="/images/about-portrait.png"
            alt="Jenny Pareja smiling in a portrait"
            width={1200}
            height={1200}
          />
        </div>
      </Section>

      <Section className="about-details-section">
        <div className="about-details-heading">
          <div>
            <Eyebrow>A few details</Eyebrow>
            <h2>A little more about me.</h2>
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

          <article className="about-details-slide">
            <h3>Experience</h3>
            <div className="about-record-list">
              {about.experience.map((item) => (
                <div className="about-record" key={item.organization}>
                  <h4>{item.role}</h4>
                  <p>{item.organization}</p>
                  {item.context && <p>{item.context}</p>}
                  {item.period && <span>{item.period}</span>}
                  {item.responsibilities && (
                    <ul className="about-experience-list">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  )}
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

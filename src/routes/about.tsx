import { createFileRoute } from "@tanstack/react-router";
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
    <Section className="about-layout">
      <div className="about-copy">
        <Eyebrow>About</Eyebrow>
        <h1 className="page-title">A little about me.</h1>
        {about.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <MonogramPanel className="about-artwork" />
    </Section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { contact } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jenny Pareja | Marketing Designer" },
      {
        name: "description",
        content:
          "Contact Jenny Pareja about marketing designer roles in social media and graphic design.",
      },
      { property: "og:title", content: "Contact — Jenny Pareja | Marketing Designer" },
      {
        property: "og:description",
        content:
          "Contact Jenny Pareja about marketing designer roles in social media and graphic design.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Section className="contact-page">
      <Eyebrow>Contact</Eyebrow>
      <h1 className="page-title">Let's talk about good work.</h1>
      <p className="contact-lede">{contact.intro}</p>
      <p className="contact-note">Contact details will be added here.</p>
      <Link to="/work" className="text-link">
        Explore selected work ↗
      </Link>
    </Section>
  );
}

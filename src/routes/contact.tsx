import { createFileRoute, Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail } from "lucide-react";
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
      <div className="contact-links">
        {contact.email && (
          <a
            className="contact-link-row"
            href={"mailto:" + contact.email}
            aria-label={"Email Jenny Pareja at " + contact.email}
          >
            <Mail aria-hidden="true" />
            <span className="contact-link-label">Email</span>
            <span className="contact-link-value">{contact.email}</span>
          </a>
        )}
        {contact.linkedIn && (
          <a
            className="contact-link-row"
            href={contact.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn: Jenny Pareja"
          >
            <Linkedin aria-hidden="true" />
            <span className="contact-link-label">LinkedIn</span>
            <span className="contact-link-value">Jenny Pareja</span>
          </a>
        )}
        {contact.instagram && (
          <a
            className="contact-link-row"
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram: @jensight_"
          >
            <Instagram aria-hidden="true" />
            <span className="contact-link-label">Instagram</span>
            <span className="contact-link-value">@jensight_</span>
          </a>
        )}
      </div>
      <Link to="/work" className="text-link">
        Explore selected work ↗
      </Link>
    </Section>
  );
}

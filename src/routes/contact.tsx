import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Instagram, Linkedin, Mail } from "lucide-react";
import { contact } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Jenny Pareja | Marketing Student" },
      {
        name: "description",
        content: "Contact Jenny Pareja about marketing and social media.",
      },
      { property: "og:title", content: "Jenny Pareja | Marketing Student" },
      {
        property: "og:description",
        content: "Contact Jenny Pareja about marketing and social media.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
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
    <Section className="contact-page">
      <Eyebrow>Contact</Eyebrow>
      <h1 className="page-title">Let's talk about good work.</h1>
      <p className="contact-lede">{contact.intro}</p>
      <div className="contact-links">
        {contact.email && (
          <div className="contact-link-row email-address-row">
            <Mail aria-hidden="true" />
            <span className="contact-link-label">Email</span>
            <span className="contact-link-value email-address-value">{contact.email}</span>
            <button className="email-copy-button" type="button" onClick={copyEmail} aria-label="Copy email address">
              {emailCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span>{emailCopied ? "Copied" : "Copy"}</span>
            </button>
          </div>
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
      <Link to="/work" className="text-link">
        Explore selected work ↗
      </Link>
    </Section>
  );
}

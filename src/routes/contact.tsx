import { createFileRoute } from "@tanstack/react-router";
import { contact } from "@/data/content";
import { Section, Eyebrow } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jenny Pareja | Marketing Designer" },
      { name: "description", content: "Get in touch with Jenny Pareja about marketing designer roles in social media and graphic design." },
      { property: "og:title", content: "Contact — Jenny Pareja | Marketing Designer" },
      { property: "og:description", content: "Get in touch with Jenny Pareja about marketing designer roles in social media and graphic design." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Section className="max-w-3xl">
      <Eyebrow>Contact</Eyebrow>
      <h1 className="text-5xl md:text-7xl">Let's make something <span className="text-gradient italic">worth sharing.</span></h1>
      <p className="mt-6 text-lg text-muted-foreground">{contact.intro}</p>
      <a href={`mailto:${contact.email}`} className="btn-primary mt-10 text-lg">{contact.email}</a>
      <p className="mt-2 text-sm text-muted-foreground">Placeholder email — <span className="placeholder-tag">[add real email]</span></p>
      <section className="mt-16 border-t border-border pt-6" aria-labelledby="socials">
        <h2 id="socials" className="mb-4 text-3xl">Find me elsewhere</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {contact.socials.map((s) => (
            <li key={s.name} className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
              {s.href ? (
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-blush">{s.name}</a>
              ) : (
                <><span>{s.name}</span><span className="placeholder-tag">[add link]</span></>
              )}
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}

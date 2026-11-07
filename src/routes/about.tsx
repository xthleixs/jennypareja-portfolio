import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { about } from "@/data/content";
import { Section, Eyebrow, ImagePlaceholder } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jenny Pareja | Marketing Designer" },
      { name: "description", content: "BSBA Marketing Management student at Cebu Technological University with skills in social media design, brand identity and content systems." },
      { property: "og:title", content: "About — Jenny Pareja | Marketing Designer" },
      { property: "og:description", content: "BSBA Marketing Management student at Cebu Technological University with skills in social media design, brand identity and content systems." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: About,
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-6">
      <h2 className="mb-4 text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function About() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
        <div>
          <Eyebrow>About</Eyebrow>
          <h1 className="text-5xl md:text-7xl">Hello, I'm Jenny.</h1>
          <div className="mt-8 space-y-4 text-lg text-muted-foreground">
            {about.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8">
            {about.resume.href ? (
              <a href={about.resume.href} className="btn-primary" download>{about.resume.label}</a>
            ) : (
              <p className="flex flex-wrap items-center gap-3">
                <span className="btn-outline cursor-not-allowed opacity-60" aria-disabled="true">{about.resume.label}</span>
                <span className="placeholder-tag">{about.resume.placeholder}</span>
              </p>
            )}
          </div>
        </div>
        <ImagePlaceholder label="Portrait of Jenny" className="aspect-[3/4]" />
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <Block title="Skills">
          <ul className="space-y-2 text-muted-foreground">{about.skills.map((s) => <li key={s}>— {s}</li>)}</ul>
        </Block>
        <Block title="Tools">
          <ul className="flex flex-wrap gap-2">{about.tools.map((t) => <li key={t} className="rounded-full border border-border px-4 py-1.5 text-sm">{t}</li>)}</ul>
        </Block>
        <Block title="Education">
          {about.education.map((e) => (
            <div key={e.school}>
              <p className="text-lg">{e.program}</p>
              <p className="text-muted-foreground">{e.school} · <span className="placeholder-tag">{e.years}</span></p>
            </div>
          ))}
        </Block>
        <Block title="Certifications">
          <ul className="space-y-2">
            {about.certifications.map((c) => (
              <li key={c.name}>{c.name} <span className="text-muted-foreground">·</span>{" "}
                {c.issuer.startsWith("[") ? <span className="placeholder-tag">{c.issuer}</span> : <span className="text-muted-foreground">{c.issuer}</span>}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Languages">
          <p className="text-muted-foreground">{about.languages.join(" · ")}</p>
        </Block>
      </div>
    </Section>
  );
}

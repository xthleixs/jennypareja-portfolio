import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { nav, site, contact } from "@/data/content";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 btn-primary">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-lilac font-display text-xl text-blush">
            {site.monogram}
          </span>
          <span className="hidden text-sm tracking-wide text-muted-foreground sm:inline">{site.name}</span>
        </Link>
        <button
          className="rounded-md px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={`${open ? "block" : "hidden"} absolute left-0 right-0 top-full border-b border-border bg-background md:static md:block md:border-0 md:bg-transparent`}>
          <ul className="flex flex-col gap-1 px-5 py-3 md:flex-row md:gap-8 md:p-0">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="block py-2 text-sm text-muted-foreground transition-colors hover:text-blush data-[status=active]:text-blush"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p className="font-display text-xl text-foreground">{site.tagline}</p>
        <div className="flex flex-wrap gap-6">
          <a href={`mailto:${contact.email}`} className="hover:text-blush">{contact.email}</a>
          <Link to="/contact" className="hover:text-blush">Contact</Link>
        </div>
        <p>© {site.name}</p>
      </div>
    </footer>
  );
}

export function ImagePlaceholder({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div role="img" aria-label={`Image placeholder${label ? `: ${label}` : ""}`} className={`bg-placeholder grid place-items-center rounded-lg ${className}`}>
      <span className="rounded-full bg-navy/70 px-3 py-1 text-xs tracking-widest text-mist uppercase">Image placeholder</span>
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-5 py-16 md:py-24 ${className}`}>{children}</section>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs tracking-[0.25em] text-lilac uppercase">{children}</p>;
}

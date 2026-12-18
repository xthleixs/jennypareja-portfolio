import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.dataset["theme"] === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset["theme"] = next;
    try {
      window.localStorage.setItem("jp-theme", next);
    } catch {
      // The theme still changes for this session when storage is unavailable.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
      <span className="sr-only">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-header-inner">
        <Link to="/" className="brand-mark" aria-label={`${site.name}, home`}>
          <img
            src="/jp-monogram.png"
            alt=""
            width={42}
            height={42}
            className="brand-monogram"
          />
          <span className="brand-name">{site.name}</span>
        </Link>
        <div className="header-actions">
          <button
            type="button"
            className="mobile-menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            id="site-nav"
            aria-label="Main navigation"
            className={open ? "site-nav is-open" : "site-nav"}
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="footer-tagline">{site.tagline}</p>
        <p>© {site.name}</p>
      </div>
    </footer>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={`page-section ${className}`}>{children}</section>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function MonogramPanel({ className = "" }: { className?: string }) {
  return (
    <div className={`monogram-panel ${className}`} aria-label="JP monogram artwork">
      <span aria-hidden="true">JP</span>
      <span className="monogram-caption">Jenny Pareja · Marketing Designer</span>
    </div>
  );
}

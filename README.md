# Jennypareja Portfolio

Build Phase 1 of a personal portfolio website for Jenny Pareja, a BSBA Marketing Management student in Cebu, Philippines, targeting marketing designer roles (social media management plus graphic design). Tagline: "Design that thinks. Strategy that shows." Short bio line: "BSBA Marketing student designing brand campaigns that actually convert. Mock projects. Real strategy." Name the site "Jenny Pareja | Marketing Designer". Use Lovable's default stack and file-based routes. Do not deploy or publish. No backend, database, auth, analytics, or paid services. Keep it credit-efficient: one coherent build, no extra polish passes.

PAGES (multi-page, shared header with nav and footer): Home (/), Work (/work), About (/about), Contact (/contact). Also one generic placeholder route /work/$slug that shows the project title, tier label, and a clear "Case study coming soon" state with a back link. Add a friendly 404 page.

DESIGN: elegant, editorial, dark navy-to-blush feel. Palette: navy #1e1145, deep purple #4c1d95, violet #7c3aed, lilac #c084fc, blush pink #f0abfc, mist #fdf4ff. Display font Cormorant Garamond Light, body font DM Sans (load from Google Fonts with fallbacks). Logo: a simple "JP" text monogram placeholder. Responsive desktop and mobile, strong contrast, semantic HTML, visible focus states, reduced-motion awareness, subtle transitions only. Add page titles and meta descriptions per route.

CONTENT STRUCTURE: Keep ALL site content in one typed data file (src/data/content.ts) covering projects, bio, skills, tools, education, certifications, and links, so text can later be edited without changing components.

HOME: hero with name, tagline, bio line, and two buttons (View work, Get in touch); a "Featured work" row of 3 project cards; a short About teaser; a closing contact CTA.

WORK: a grid of all projects grouped by tier, each card with title, one-line description, role/tags, and a placeholder image block.
- Featured: (1) THE POP. Pickleball Club, a Shopee affiliate content brand: brand system, tagline "play more. spend less.", content playbook SOP, hook library, naming convention system, and a companion gear-guide website. (2) SOLV, a mock Filipino Gen Z energy and focus powder drink: tropical palette, Taglish copy, 12-post Instagram campaign in a checkerboard grid, creative brief and brand guidelines. (3) BNPL finance tracker (thesis project): a personal finance app for buy-now-pay-later users in the Philippines; description kept brief with "[add problem, audience, my role]" placeholders.
- Summary cards: Likha Attelier (mock elevated Filipino fashion brand, Cream/Noir/Gold, creative brief and brand guidelines); Social media design and ads support (sub-contracted remote work: social media post design, Meta and TikTok ads uploads, a 9-phase implementation process document). Do NOT name the client.
- Side build: Any Lab, a music-learning web app (music theory, piano, guitar, ear training) built with Lovable. Mark its link as "[add public link]".
- Text-only entry: E-commerce social media marketing project: a class project helping a small e-commerce business upgrade its social media marketing. Keep it vague. Do NOT name the business and show no visuals or numbers.

ABOUT: first-person bio placeholder drawn from this: BSBA Marketing Management student at Cebu Technological University, based in Lapu-Lapu City, Cebu; hands-on with social media design, brand identity, and content systems; runs a pickleball affiliate content brand. Sections: skills (social media design and content planning, brand identity and guidelines, short-form video editing, Shopee affiliate marketing, website building with Lovable, process documentation and SOPs), tools (Canva, Meta Ads Manager, TikTok Ads Manager, Lovable), education, certifications (Social Media Management course, Social Media Marketing on Coursera, Write Impactful Briefs on Coursera, Canva design courses), languages (English, Filipino), and a "Download resume" button with a "[add resume link]" placeholder state.

CONTACT: a friendly intro, an email link using the placeholder "hello@example.com", and placeholder social links (LinkedIn, Instagram, TikTok, Behance) each marked "[add link]". No contact form. Do NOT include any phone number.

PLACEHOLDER RULES: every image is a labeled gradient block reading "Image placeholder". Never invent metrics, results, testimonials, client names, or dates; use visible "[add ...]" markers where real info is needed. No inert buttons: every button or link either navigates somewhere real or clearly shows its placeholder state.

When done, summarize what was built, what is placeholder, and the most credit-efficient next step.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1ad1df84-6efd-49c0-a1ab-8d41aa4ada7d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

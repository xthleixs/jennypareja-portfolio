// All site content lives here. Edit text without touching components.
// Anything in [brackets] is a placeholder that still needs real info.

export type Tier = "featured" | "summary" | "side" | "text";

export interface Project {
  slug: string;
  title: string;
  tier: Tier;
  description: string;
  role: string;
  tags: string[];
  highlights?: string[];
  link?: { label: string; href?: string; placeholder?: string };
  hasImage: boolean;
}

export const tierLabels: Record<Tier, string> = {
  featured: "Featured project",
  summary: "Project summary",
  side: "Side build",
  text: "Class project",
};

export const site = {
  name: "Jenny Pareja",
  title: "Jenny Pareja | Marketing Designer",
  role: "Marketing Designer",
  monogram: "JP",
  tagline: "Design that thinks. Strategy that shows.",
  bioLine: "BSBA Marketing student designing brand campaigns that actually convert. Mock projects. Real strategy.",
  location: "Lapu-Lapu City, Cebu, Philippines",
};

export const projects: Project[] = [
  {
    slug: "the-pop-pickleball-club",
    title: "THE POP. Pickleball Club",
    tier: "featured",
    description: "A Shopee affiliate content brand for pickleball players: “play more. spend less.”",
    role: "Founder · Brand & content designer",
    tags: ["Brand system", "Content SOP", "Affiliate marketing", "Website"],
    highlights: [
      "Brand system and tagline “play more. spend less.”",
      "Content playbook SOP",
      "Hook library",
      "Naming convention system",
      "Companion gear-guide website",
    ],
    hasImage: true,
  },
  {
    slug: "solv",
    title: "SOLV",
    tier: "featured",
    description: "A mock Filipino Gen Z energy and focus powder drink with a tropical, Taglish voice.",
    role: "Brand & campaign designer (mock project)",
    tags: ["Brand identity", "Instagram campaign", "Copywriting"],
    highlights: [
      "Tropical color palette",
      "Taglish copy",
      "12-post Instagram campaign in a checkerboard grid",
      "Creative brief and brand guidelines",
    ],
    hasImage: true,
  },
  {
    slug: "bnpl-finance-tracker",
    title: "BNPL Finance Tracker",
    tier: "featured",
    description: "Thesis project: a personal finance app for buy-now-pay-later users in the Philippines.",
    role: "[add my role]",
    tags: ["Thesis", "Fintech", "App concept"],
    highlights: ["Problem: [add problem]", "Audience: [add audience]", "My role: [add my role]"],
    hasImage: true,
  },
  {
    slug: "likha-attelier",
    title: "Likha Attelier",
    tier: "summary",
    description: "A mock elevated Filipino fashion brand in Cream, Noir and Gold.",
    role: "Brand designer (mock project)",
    tags: ["Brand identity", "Creative brief", "Brand guidelines"],
    hasImage: true,
  },
  {
    slug: "social-media-ads-support",
    title: "Social media design and ads support",
    tier: "summary",
    description: "Sub-contracted remote work on social posts, ad uploads and process documentation.",
    role: "Remote social media designer",
    tags: ["Social media design", "Meta Ads", "TikTok Ads", "SOP"],
    highlights: [
      "Social media post design",
      "Meta and TikTok ads uploads",
      "A 9-phase implementation process document",
    ],
    hasImage: true,
  },
  {
    slug: "any-lab",
    title: "Any Lab",
    tier: "side",
    description: "A music-learning web app for music theory, piano, guitar and ear training, built with Lovable.",
    role: "Builder",
    tags: ["Web app", "Lovable", "Education"],
    link: { label: "Visit Any Lab", placeholder: "[add public link]" },
    hasImage: true,
  },
  {
    slug: "e-commerce-social-media",
    title: "E-commerce social media marketing project",
    tier: "text",
    description: "A class project helping a small e-commerce business upgrade its social media marketing.",
    role: "Student team member",
    tags: ["Class project", "Social media strategy"],
    hasImage: false,
  },
];

export const tierOrder: { tier: Tier; heading: string }[] = [
  { tier: "featured", heading: "Featured" },
  { tier: "summary", heading: "More projects" },
  { tier: "side", heading: "Side build" },
  { tier: "text", heading: "Class work" },
];

export const about = {
  intro: [
    "Hi, I’m Jenny. I’m a BSBA Marketing Management student at Cebu Technological University, based in Lapu-Lapu City, Cebu.",
    "I work hands-on with social media design, brand identity and content systems. I also run THE POP. Pickleball Club, a pickleball affiliate content brand where I test my ideas in the real world.",
    "[add a personal line about what drives you]",
  ],
  teaser:
    "Marketing student in Cebu working at the intersection of design and strategy: social media, brand identity and the systems that keep content consistent.",
  skills: [
    "Social media design and content planning",
    "Brand identity and guidelines",
    "Short-form video editing",
    "Shopee affiliate marketing",
    "Website building with Lovable",
    "Process documentation and SOPs",
  ],
  tools: ["Canva", "Meta Ads Manager", "TikTok Ads Manager", "Lovable"],
  education: [
    { school: "Cebu Technological University", program: "BSBA Marketing Management", years: "[add years]" },
  ],
  certifications: [
    { name: "Social Media Management course", issuer: "[add issuer]" },
    { name: "Social Media Marketing", issuer: "Coursera" },
    { name: "Write Impactful Briefs", issuer: "Coursera" },
    { name: "Canva design courses", issuer: "Canva" },
  ],
  languages: ["English", "Filipino"],
  resume: { label: "Download resume", href: undefined as string | undefined, placeholder: "[add resume link]" },
};

export const contact = {
  intro:
    "Looking for a marketing designer who thinks about strategy as much as visuals? I’d love to hear about your brand, role or project.",
  email: "hello@example.com",
  socials: [
    { name: "LinkedIn", href: undefined as string | undefined },
    { name: "Instagram", href: undefined as string | undefined },
    { name: "TikTok", href: undefined as string | undefined },
    { name: "Behance", href: undefined as string | undefined },
  ],
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

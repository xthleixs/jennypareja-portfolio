export type ProjectCategory = "live" | "class" | "mock" | "subcontract";

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  description: string;
  role: string;
  tags: string[];
  featured?: boolean;
  sections?: CaseStudySection[];
  externalLink?: { label: string; href: string };
}

export const categoryOrder: { category: ProjectCategory; heading: string; description: string }[] =
  [
    {
      category: "live",
      heading: "Live projects",
      description: "Work developed beyond the classroom and used in real settings.",
    },
    {
      category: "class",
      heading: "Class work",
      description: "Academic projects, research, and collaborative coursework.",
    },
    {
      category: "mock",
      heading: "Mock projects",
      description: "Self-directed concepts built to explore brand and campaign thinking.",
    },
    {
      category: "subcontract",
      heading: "Subcontract work",
      description: "Selected support work completed for other teams.",
    },
  ];

export const site = {
  name: "Jenny Pareja",
  title: "Jenny Pareja | Marketing Designer",
  role: "Marketing Designer",
  monogram: "JP",
  tagline: "Design that thinks. Strategy that shows.",
  bioLine:
    "BSBA Marketing Management student designing brand campaigns that connect creative decisions with marketing strategy.",
};

export const projects: Project[] = [
  {
    slug: "the-pop-pickleball-club",
    title: "THE POP. Pickleball Club",
    category: "live",
    categoryLabel: "Live project",
    status: "Live · Website published; social content not yet launched",
    description:
      "A Philippine budget-pickleball affiliate brand built around helping casual players find accessible gear.",
    role: "Founder · Brand and content direction",
    tags: ["Brand identity", "Affiliate content", "Website", "Buying guides"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "THE POP. is a Philippine budget-pickleball affiliate brand. It helps people discover pickleball gear and sends interested visitors to external product checkouts through affiliate links.",
        ],
      },
      {
        heading: "Backstory",
        paragraphs: [
          "The project began as an affiliate-content experiment and developed into a focused pickleball brand. The positioning is built around accessible gear and a straightforward, honest tone.",
        ],
      },
      {
        heading: "Audience",
        paragraphs: [
          "The content is aimed at casual players, beginners, and lifestyle buyers who want practical, budget-conscious gear recommendations.",
        ],
      },
      {
        heading: "My role",
        bullets: [
          "Founder and brand direction",
          "Content strategy and planning",
          "Website planning and structure",
        ],
      },
      {
        heading: "What I made",
        bullets: [
          "Brand identity and visual direction",
          "Content playbook and hook library",
          "Website structure for buying guides and product discovery",
        ],
      },
      {
        heading: "Status & links",
        paragraphs: ["The website is live. Social content has not yet launched."],
      },
    ],
  },
  {
    slug: "any-lab",
    title: "Any Lab",
    category: "live",
    categoryLabel: "Live project",
    status: "Live personal project",
    description:
      "A personal music-learning web application for exploring music theory, piano, guitar, and ear training.",
    role: "Builder",
    tags: ["Web application", "Music learning", "Product building"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Any Lab is a personal project focused on creating a place to learn and practise music skills.",
        ],
      },
      { heading: "My role", bullets: ["Product concept and application building"] },
    ],
  },
  {
    slug: "pocketvault",
    title: "PocketVault",
    category: "class",
    categoryLabel: "Class work",
    status: "Academic project",
    description: "A thesis-related BNPL finance tracker developed as part of a team project.",
    role: "Team leadership · Application development",
    tags: ["BNPL", "Financial literacy", "Application development", "Team project"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "PocketVault is a class project connected to research on Buy Now, Pay Later use and financial strain. The project includes the development of a finance-tracking application.",
        ],
      },
      { heading: "My role", bullets: ["Team leadership", "Application development"] },
    ],
  },
  {
    slug: "reign-digital-team-leadership",
    title: "Reign Digital: Team Leadership & Workflow",
    category: "class",
    categoryLabel: "Class work",
    status: "Academic project · Workflow visual not yet available",
    description: "A class project focused on team leadership and workflow planning.",
    role: "Team leadership and workflow planning",
    tags: ["Strategic management", "Team leadership", "Workflow"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "A class project examining team leadership and the organization of work within a digital business context.",
        ],
      },
      { heading: "My role", bullets: ["Team leadership", "Workflow planning"] },
    ],
  },
  {
    slug: "solv",
    title: "SOLV",
    category: "mock",
    categoryLabel: "Mock project",
    status: "Concept project",
    description:
      "A mock Filipino Gen Z energy and focus drink brand with a tropical visual direction and Taglish voice.",
    role: "Brand and campaign designer",
    tags: ["Brand identity", "Creative direction", "Taglish copywriting", "Instagram campaign"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "SOLV is a mock Filipino Gen Z energy and focus drink concept. The visual direction uses a tropical palette and a direct, approachable Taglish voice.",
        ],
      },
      {
        heading: "My role",
        bullets: [
          "Brand identity and creative direction",
          "Taglish copywriting",
          "Instagram campaign design",
        ],
      },
      {
        heading: "What I made",
        bullets: [
          "Brand visual direction",
          "Product packaging concepts",
          "Instagram campaign assets",
        ],
      },
    ],
  },
  {
    slug: "social-media-design-ads-support",
    title: "Social Media Design & Ads Support",
    category: "subcontract",
    categoryLabel: "Subcontract work",
    status: "Selected support work",
    description:
      "Subcontracted support across social media design, ad uploads, and process documentation.",
    role: "Remote social media designer",
    tags: ["Social media design", "Ad operations", "Process documentation"],
  },
];

export const about = {
  intro: [
    "I'm a BSBA Marketing Management student at Cebu Technological University, Main Campus, in Cebu.",
    "I'm open to marketing designer roles focused on social media and graphic design.",
  ],
  teaser:
    "BSBA Marketing Management student at Cebu Technological University, interested in marketing design, social media, and graphic design.",
};

export const contact = {
  intro:
    "I'm open to conversations about marketing designer roles in social media and graphic design.",
  email: "parejajenny13@gmail.com",
  linkedIn: "https://www.linkedin.com/in/jenny-pareja-236a39369/",
  instagram: "https://www.instagram.com/jensight_/",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

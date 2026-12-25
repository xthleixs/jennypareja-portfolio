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
  period?: string;
  tags: string[];
  featured?: boolean;
  sections?: CaseStudySection[];
  externalLink?: { label: string; href: string };
}

export const categoryOrder: {
  category: ProjectCategory;
  heading: string;
  description: string;
}[] = [
  {
    category: "live",
    heading: "Live projects",
    description:
      "Self-initiated projects developed from personal ideas and carried through to execution.",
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
  title: "Jenny Pareja | Marketing Student",
  role: "Marketing Student",
  monogram: "JP",
  tagline: "Creating with purpose. Learning through practice.",
  bioLine:
    "BSBA Marketing Management student at Cebu Technological University. Exploring marketing through design, digital projects, and hands-on work.",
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
      "Designed social media posts and uploaded ads on Meta Ads Manager and TikTok Ads Manager as a subcontractor for a client brand (name withheld).",
    role: "Designer and Assistant, Social Media Management (Sub-contract)",
    period: "October 2025 to October 2026",
    tags: ["Social media design", "Meta Ads Manager", "TikTok Ads Manager"],
  },
];

export const about = {
  intro: [
    "I'm a Marketing Management student who brings creativity into the way I approach ideas and projects. From building digital experiences to developing brand concepts, I enjoy combining marketing principles with design to turn ideas into something tangible.",
  ],
  teaser:
    "I'm a Marketing Management student who brings creativity into the way I approach ideas and projects. From building digital experiences to developing brand concepts, I enjoy combining marketing principles with design to turn ideas into something tangible.",
  education: [
    {
      institution: "Cebu Technological University, Main Campus",
      qualification: "BSBA, Major in Marketing Management",
      period: "2023 to present",
    },
    {
      institution: "ACLC College of Mandaue",
      qualification: "Senior High, Accountancy, Business, and Management strand",
      period: "2021–2023",
    },
  ],
  skills: {
    professional: [
      "Social Media Design",
      "Brand Identity and Guidelines",
      "Content Planning",
      "Copywriting",
      "Meta Ads Manager",
      "TikTok Ads Manager",
      "Canva",
      "Social Media Management",
      "Creative Brief Writing",
      "Process Documentation and SOPs",
    ],
    soft: [
      "Leadership",
      "Time Management",
      "Adaptability",
      "Problem Solving",
      "Communication Skills",
    ],
  },
  certifications: [
    {
      name: "Write Impactful Briefs",
      issuer: "Coursera",
      date: "April 3, 2026",
    },
    {
      name: "Social Media Management",
      issuer: "Meta (via Coursera)",
      date: "January 16, 2026",
    },
    {
      name: "Canva Essentials",
      issuer: "Canva Design School",
      date: "December 5, 2025",
    },
    {
      name: "Marketing with Canva",
      issuer: "Canva Design School",
      date: "November 28, 2025",
    },
    {
      name: "Graphic Design Essentials",
      issuer: "Canva Design School",
      date: "November 21, 2025",
    },
  ],
  experience: [
    {
      role: "Designer and Assistant, Social Media Management (Sub-contract)",
      organization: "Client brand (name withheld)",
      location: "Remote",
      period: "October 2025 to October 2026",
      responsibilities: [
        "Designed social media posts for the client brand.",
        "Uploaded ads on Meta Ads Manager and TikTok Ads Manager for the client brand.",
      ],
    },
    {
      role: "Team Leader",
      organization: "PocketVault",
      context: "Thesis project",
    },
    {
      role: "Team Leader",
      organization: "Reign Digital",
      context: "Class project",
    },
  ],
};

export const contact = {
  intro: "I'm a student looking for an OJT in marketing and social media. Reach me here.",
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

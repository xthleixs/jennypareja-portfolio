export type ProjectCategory = "live" | "class" | "mock" | "subcontract";

export interface ProjectImage {
  src?: string;
  alt: string;
  label: string;
  format: "desktop" | "mobile" | "feature";
}

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  linkedParagraph?: {
    before: string;
    label: string;
    href: string;
    after: string;
  };
}

export interface CaseStudy {
  title: string;
  statement: string;
  meta: string;
  summary: string[];
  summaryLinks?: { label: string; href: string }[];
  gallery: ProjectImage[];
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
  caseStudy?: CaseStudy;
  featureImage?: ProjectImage;
  externalLink?: { label: string; href: string };
  summaryLinks?: { label: string; href: string }[];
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
    status: "Live · Website and social profiles available",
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
        paragraphs: ["The website and social profiles are available."],
      },
    ],
    summaryLinks: [
      { label: "Website", href: "https://thepoppickleballclub.lovable.app/" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595394297764" },
      { label: "Instagram", href: "https://www.instagram.com/the_poppickleball/?hl=en" },
      { label: "TikTok", href: "https://www.tiktok.com/@thepoppickleballclub" },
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
          "Any Lab is a personal music project focused on creating a place to learn and practise music skills. The name comes from my nickname, Enny (Jenny without the “J”), adapted to “ANY” to express unrestricted choice. I also designed the logo myself.",
        ],
      },
      { heading: "My role", bullets: ["Product concept and application building", "Logo design"] },
    ],
    summaryLinks: [
      { label: "Website", href: "https://anylabmusic.lovable.app/" },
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
    summaryLinks: [
      { label: "Application", href: "https://pocket-vault-bnpl.lovable.app/auth" },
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
    status: "Concept project · Campaign published on Instagram",
    description:
      "A Filipino focus drink concept built around “solve na,” with a tropical identity and a suspense-led 12-post Instagram campaign.",
    role: "Brand and campaign designer",
    tags: ["Brand identity", "Creative direction", "Taglish copywriting", "Instagram campaign"],
    featured: true,
    featureImage: {
      src: "/__l5e/assets-v1/cd15cdde-e2a4-48c1-8735-f58beb036ddf/solv-feature-grid.jpg",
      label: "Feature image — cropped mobile photo showing all 12 posts.",
      alt: "SOLV Instagram campaign on mobile, cropped to show all 12 posts.",
      format: "feature",
    },
    caseStudy: {
      title: "SOLV: Brand Awareness Campaign",
      statement:
        "A focus drink concept built around a familiar Filipino expression, an eco-conscious lifestyle direction, and a suspense-led social media launch.",
      meta: "Mock project · Brand development · Social media design · Campaign strategy · Canva, Instagram",
      summary: [
        "SOLV is a Filipino focus drink concept for tired Gen Z students and creatives. I developed its name, brand identity, packaging direction, and a 12-post Instagram campaign that builds a connection with the audience before revealing the product.",
        "The campaign takes inspiration from a launch style that uses minimal typography, visual restraint, and product suspense. I adapted that approach into a shorter, more cohesive story designed for a brand starting without an established audience.",
      ],
      summaryLinks: [
        { label: "Instagram: @solv_na_solv", href: "https://www.instagram.com/solv_na_solv/" },
      ],
      gallery: [
        {
          src: "/__l5e/assets-v1/68ff5534-dead-4c4e-9173-c8686b3668f3/solv-desktop-header.png",
          label: "Desktop image 1 — brand name and latest 5 posts.",
          alt: "SOLV on desktop showing the brand name and latest five campaign posts.",
          format: "desktop",
        },
        {
          src: "/__l5e/assets-v1/b4f24d99-1353-40d6-a0e0-059116effb7f/solv-desktop-posts.png",
          label: "Desktop image 2 — the rest of the posts.",
          alt: "SOLV on desktop showing the remaining campaign posts.",
          format: "desktop",
        },
        {
          src: "/__l5e/assets-v1/a355036d-9cd7-41f3-89f9-abfe4e95fc34/solv-mobile-header.jpg",
          label: "Mobile image 1 — brand name and latest 6 posts.",
          alt: "SOLV on mobile showing the brand name and latest six campaign posts.",
          format: "mobile",
        },
        {
          src: "/__l5e/assets-v1/004a4cf0-0d4c-44d8-ba0d-7022645568a6/solv-mobile-grid.jpg",
          label: "Mobile image 2 — all 12 posts.",
          alt: "SOLV Instagram grid on mobile showing all 12 campaign posts.",
          format: "mobile",
        },
      ],
    },
    sections: [
      {
        heading: "The Brief",
        paragraphs: [
          "I built SOLV as a mock brand after doing real social media design work for a wellness drink brand. I kept what I learned about bold type, product-led layouts and an energetic feed, then rebuilt everything else: a new product, a new market and a new identity.",
          "The gap I saw: from my own observation, energy drinks in the Philippines, such as Sting and Cobra, tend to lean on loud, high-energy branding. Few speak to mental exhaustion, which is what students and creatives actually feel.",
          "Audience: Filipino Gen Z, 16–24, students and creatives. Overwhelmed but optimistic.",
        ],
      },
      {
        heading: "The Idea: Name and Voice",
        paragraphs: [
          "The name comes from a phrase Filipinos already say: “solve na”, meaning “it’s handled.” SOLV also reads as the English “solve,” which fits a focus product. Tagline: “Solv na.”",
          "I kept the voice in Taglish on purpose. I considered English for wider reach, but cultural specificity is the differentiator, and I wanted to show I can build a voice rooted in a market.",
        ],
      },
      {
        heading: "Brand System",
        bullets: [
          "Wordmark: Bebas Neue Bold, chosen after testing three weights. The heaviest held up at pouch scale.",
          "Body font: Plus Jakarta Sans.",
          "Palette: deep green, tropical green, calamansi yellow, mango orange and off-white, drawn from Philippine fruit and foliage.",
          "Flavor: Calamansi Burst, for brand-color cohesion and local identity.",
          "Tone: confident chill, culturally Filipino, witty, energetic.",
        ],
      },
      {
        heading: "Strategy: Story First",
        paragraphs: [
          "From my social media marketing coursework: people connect to stories before products. So the campaign opens with the audience’s pain and shows the product last.",
          "I studied the launch feed of a brand I admire, with single-word posts, restraint and a withheld product. I borrowed the suspense and typographic restraint but compressed the timeline. A brand with no audience can’t afford weeks of mystery, and a reviewer needs to follow the arc quickly.",
          "The feed is a 12-post, 3-column checkerboard in deep green and off-white, planned one row at a time so the colors stay coherent. Text on each post is only a one-to-three-word hook. The caption carries the emotional weight.",
        ],
      },
      {
        heading: "The Campaign Arc",
        paragraphs: [
          "Rows are labeled in story order. Because Instagram shows newest posts first, the finished grid reads bottom to top.",
        ],
        bullets: [
          "Posts 1–3, tension: “PAGOD KA?” and “KAILAN PA?” around a calamansi-only relief post.",
          "Posts 4–6, the search and the turn: spilled coffee, “TAMA NA” with calamansi bleeding in, then the first brand element, a green wave with a calamansi.",
          "Posts 7–9, the tease: a blurred pouch behind outlined type, a hand silhouette with a “loading” pouch, then a hand reaching for a partial pouch.",
          "Posts 10–12, the reveal: the full pouch with four callouts (Focus Drink, Calamansi Burst, Zero Sugar, “Para sa pagod na Pinoy”), a “SOLV NA” hero shot of the finished drink, and a tilted-pouch product shot on a green gradient.",
        ],
      },
      {
        heading: "Decisions and Pivots",
        bullets: [
          "Replaced English “COMING SOON” with Taglish to keep the voice consistent.",
          "Moved post 9 to a dark background to fit the checkerboard and make the pouch stand out.",
          "Switched packaging from a glossy dark pouch to kraft paper. The first version looked too close to the brand that inspired it, and kraft gives an eco, lifestyle feel. This was a deliberate positioning decision to appeal to the intended young, lifestyle-conscious audience, not merely a visual change.",
          "Reduced the label to about 60% of the pouch face so the kraft shows and it reads as a real product. Dropped single-serve sachets for loose powder with a scoop, to match the eco-friendly positioning.",
          "Reused layout structures from my earlier client work for the reveal posts, rebuilt entirely with SOLV’s palette, product and copy.",
        ],
      },
      {
        heading: "If I Ran This as a Real Launch",
        paragraphs: [
          "I would measure saves and shares per post, profile visits after the reveal, and how many people view the full grid.",
        ],
      },
      {
        heading: "What I’d Change",
        bullets: [
          "Plan the reveal posts earlier. I had nine designed posts and three blank pages for a while, and a teaser without a payoff is half a campaign.",
          "Use one consistent photo treatment across stock and AI-generated images so the set reads as one shoot. AI-generated photos were used for scenes that would normally require a proper shoot; this was a mock project with no allocated shoot budget and without access to equipment for high-quality product photography.",
          "Test the caption tone with real students before locking the voice.",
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

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: { title: string; text: string }[];
}
export interface CaseStudyContent {
  eyebrow: string;
  title: string;
  meta: string;
  summary: string;
  links?: { label: string; href: string }[];
  sections: CaseStudySection[];
  images?: { desktop?: string[]; mobile?: string[] };
}
export const caseStudies: Record<string, CaseStudyContent> = {
  solv: {
    eyebrow: "Mock project",
    title: "SOLV: Brand Awareness Campaign",
    meta: "Social media design and campaign strategy · Jenny Pareja · Canva, Instagram",
    summary: "SOLV is a mock Filipino focus drink for tired Gen Z students and creatives. I built the name, Taglish voice, brand system and packaging direction, then designed a 12-post Instagram grid that opens with the audience’s exhaustion and reveals the product last. The campaign is live on Instagram.",
    links: [{label:"Instagram: @solv_na_solv",href:"https://www.instagram.com/solv_na_solv/"}],
    images: {
      desktop: ["/images/projects/solv/desktop.png"],
      mobile: ["/images/projects/solv/mobile.jpg"],
    },
    sections: [
      {heading:"The brief",paragraphs:["I built SOLV as a mock brand after doing real social media design work for a brand. I kept what I learned about bold type, product-led layouts and an energetic feed, then rebuilt everything else: a new product, a new market and a new identity.","The gap I saw: from my own observation, energy drinks in the Philippines, such as Sting and Cobra, tend to lean on loud, high-energy branding. Few speak to mental exhaustion, which is what students and creatives actually feel.","Audience: Filipino Gen Z, 16–24, students and creatives. Overwhelmed but optimistic."]},
      {heading:"The idea",paragraphs:["The name comes from a phrase Filipinos already say: “solve na”, meaning “it’s handled.” SOLV also reads as the English “solve,” which fits a focus product. Tagline: “Solv na.”","I kept the voice in Taglish on purpose. I considered English for wider reach, but cultural specificity is the differentiator, and I wanted to show I can build a voice rooted in a market."]},
      {heading:"Brand system",bullets:["Wordmark: Bebas Neue Bold, chosen after testing three weights. The heaviest held up at pouch scale.","Body font: Plus Jakarta Sans.","Palette: deep green, tropical green, calamansi yellow, mango orange and off-white, drawn from Philippine fruit and foliage.","Flavor: Calamansi Burst, for brand-color cohesion and local identity.","Tone: confident chill, culturally Filipino, witty and energetic."]},
      {heading:"Strategy: story first",paragraphs:["People connect to stories before products, so the campaign opens with the audience’s pain and shows the product last.","I studied the launch feed of a brand I admire, with single-word posts, restraint and a withheld product. I borrowed the suspense and typographic restraint but compressed the timeline. A brand with no audience can’t afford weeks of mystery, and a reviewer needs to follow the arc quickly.","The feed is a 12-post, 3-column checkerboard in deep green and off-white, planned one row at a time so the colors stay coherent. Text on each post is only a one-to-three-word hook. The caption carries the emotional weight."]},
      {heading:"The campaign arc",cards:[{title:"Posts 1–3 · Tension",text:"“PAGOD KA?” and “KAILAN PA?” around a calamansi-only relief post."},{title:"Posts 4–6 · Search and turn",text:"Spilled coffee, “TAMA NA” with calamansi bleeding in, then the first brand element: a green wave with a calamansi."},{title:"Posts 7–9 · Tease",text:"A blurred pouch behind outlined type, a hand silhouette with a “loading” pouch, then a hand reaching for a partial pouch."},{title:"Posts 10–12 · Reveal",text:"The full pouch with four callouts, a “SOLV NA” hero shot of the finished drink, and a tilted-pouch product shot on a green gradient."}]},
      {heading:"Decisions and pivots",bullets:["Replaced English “COMING SOON” with Taglish to keep the voice consistent.","Moved post 9 to a dark background to fit the checkerboard and make the pouch stand out.","Switched packaging from a glossy dark pouch to kraft paper. The first version looked too close to the brand that inspired it, and kraft gives an eco, lifestyle feel.","Reduced the label to about 60% of the pouch face so the kraft shows and it reads as a real product. Dropped single-serve sachets for loose powder with a scoop, to match the eco-friendly positioning.","Reused layout structures from my earlier client work for the reveal posts, rebuilt entirely with SOLV’s palette, product and copy."]},
      {heading:"Outcome",paragraphs:["SOLV is a concept project. The campaign is live on Instagram at @solv_na_solv.","If I ran this as a real launch, I would measure saves and shares per post, profile visits after the reveal, and how many people view the full grid."]},
      {heading:"What I’d change",bullets:["Plan the reveal posts earlier. I had nine designed posts and three blank pages for a while, and a teaser without a payoff is half a campaign.","Use one consistent photo treatment across stock and AI-generated images so the set reads as one shoot. AI-generated photos were used for specific scenes that would require a proper shoot; this mock project had no shoot budget or professional photo equipment.","Test the caption tone with real students before locking the voice."]}
    ]
  },
  "the-pop-pickleball-club": {
    eyebrow:"Live project · In progress",title:"The Pop.: Building a Pickleball Content Brand",meta:"Rebrand · Web design · Content strategy · Jenny Pareja · ChatGPT, Lovable",
    summary:"The Pop. is a pickleball brand and recommendation website I run, built to help players find the gear they need, from everyday picks to higher-end equipment. I rebranded it from Creatr Finds, widened it beyond budget finds, and built the website with Lovable.",
    images: { desktop: ["/images/projects/thepop/desktop.png"], mobile: ["/images/projects/thepop/mobile.jpg"] },
    links:[{label:"Website",href:"https://thepoppickleballclub.lovable.app/"},{label:"Facebook",href:"https://www.facebook.com/profile.php?id=61595394297764"},{label:"Instagram",href:"https://www.instagram.com/the_poppickleball/?hl=en"},{label:"TikTok",href:"https://www.tiktok.com/@thepoppickleballclub"}],
    sections:[
      {heading:"The brief",paragraphs:["Create one place where pickleball players can easily find the gear they are looking for, whether it is an affordable pick or a higher-end one.","Audience: Filipino pickleball players of every skill level and budget."]},
      {heading:"The voice",paragraphs:["The Pop. sounds warm, honest and relatable. It is English-first and avoids hype such as “game changer” or “must-have.”","The planned videos use no face and no voiceover. Text overlays, trending audio and the product carry the story."]},
      {heading:"Brand system",bullets:["Tagline: “Find your gear. Find your game.”","Palette: Rally Pink (#F2547D), Court Green (#5DBE75) and Night Court (#1A1A2E).","Logo type: Playfair Display Bold for “POP,” TAN Harmoni for “PICKLEBALL” and ITC Edwardian Script for “Club.”"]},
      {heading:"The website",paragraphs:["The website is built and still being improved. It is a one-link hub where people can find products and follow a link to buy them. It is a recommendation guide, not a shop. I used Lovable to build it."]},
      {heading:"Content plan",paragraphs:["I have run early video tests on Shopee Video, including ball sound checks. The full content system has not launched yet. The weekly plan puts references and captions on Saturday, filming and first edits on Sunday, and daily posting from Monday to Friday. A Google Sheets tracker is set up to record results."]},
      {heading:"Decisions and pivots",bullets:["Rebranded from Creatr Finds to The Pop. and focused on pickleball.","Moved away from budget-first positioning so the brand can include higher-priced gear.","Replaced “Good gear, less gastos” with “Find your gear. Find your game.”","Framed the website as a recommendation guide rather than a shop."]},
      {heading:"Outcome",paragraphs:["The website is live and still being improved. The full content system has not launched yet."]},
      {heading:"What’s next",bullets:["Finish improving the website and its product listings.","Put the content plan into action."]}
    ]
  },
  "any-lab": {
    eyebrow:"Personal project",title:"Any Lab: Music Learning App",meta:"UI/UX design · Website redesign · Visual identity · Creative direction · Lovable, GitHub, ChatGPT",
    summary:"Any Lab is a personal music-learning web app that started as a solution to my search for accessible, subscription-free learning resources. What began as a practical idea evolved into a digital design project, allowing me to explore branding, UI/UX, and creative direction. Inspired by my nickname, Enny, and the idea of unrestricted creativity, I developed the ANY identity and translated it into a cohesive website experience.",
    links:[{label:"Live website",href:"https://anylabmusic.lovable.app/"}],
    sections:[
      {heading:"The brief",paragraphs:["I wanted to learn music, but many apps required a paid subscription. I built one space to learn, play and practice, drawing on music-learning PDF books I had bought. It is made for self-taught beginners, starting with me."]},
      {heading:"The name",paragraphs:["The name comes from my nickname, Enny (Jenny without the J), which became ANY: freedom and possibility. The project went from Harmony Lab to Aura Lab to Any Lab. I designed the ANY logo, and its blue-to-pink gradient shaped the interface."]},
      {heading:"Brand identity",bullets:["Logo: an ANY monogram I designed myself.","Signature gradient: blue to violet to pink, saved for primary actions.","Colors: deep indigo backgrounds and soft lavender-white text, with coral for Theory, teal for Studio and violet for Producer’s Lab.","Personality: modern, creative and expressive, yet comfortable for longer use.","Tagline: “Understand the music. Play it. Make your own sound.”"]},
      {heading:"UI and UX improvements",bullets:["Navigation: a mobile bottom bar with Home, Learn, Studio, Practice and More.","Dashboard: “Continue Learning” comes first, so the next step is clear.","Visual system: deep indigo surfaces, section accent colors and a gradient saved for primary actions.","Mobile readability: better typography, spacing and tap areas."]},
      {heading:"Outcome",paragraphs:["Any Lab is now a published web app with a recognizable identity and a more intentional mobile experience. It showed me that a functional website and a well-designed one are not the same thing."]},
      {heading:"What’s next",paragraphs:["I plan to keep refining the interface and mobile experience, and to bring the Any Lab identity into more digital touchpoints."]}
    ]
  },
  pocketvault: {
    eyebrow:"Undergraduate thesis",title:"PocketVault: BNPL Tracker and Thesis Output",meta:"Product development · Research leadership · Jenny Pareja · Lovable, GitHub, ChatGPT, R",
    summary:"PocketVault is a personal finance web app I started for my own money, then turned into the output of our thesis on how Buy Now, Pay Later (BNPL) affects financial strain among Gen Z students. It tracks BNPL installments, sets a monthly BNPL budget and shows what a purchase will cost. I built the app while leading a five-person thesis group.",
    images: { desktop: ["/images/projects/pocketvault/desktop.png"], mobile: ["/images/projects/pocketvault/mobile.jpg"] },
    links:[{label:"Website",href:"https://pocket-vault-bnpl.lovable.app/"}],
    sections:[
      {heading:"Where it started",paragraphs:["PocketVault began as a personal problem, not a school requirement. I had made an app with Lovable a couple of weeks earlier to track my own finances. On November 4, 2026, I had the idea to build a financial tracker, or add one to that app.","The existing trackers I knew didn’t fit my lifestyle."]},
      {heading:"Decisions and pivots",paragraphs:["Separate my money from money I only manage. This was the core idea. I wanted one app that could handle my own expenses and separate subspaces for other people’s money, such as the sinking fund I manage for my friends.","Turn a personal tool into a thesis output. Our thesis, “Influence of Buy Now, Pay Later on Financial Strain Through Impulse Buying and Payment Decoupling,” studies Gen Z university students in Cebu City. Our Google Form ended with an open question: what would help Gen Z students use BNPL more responsibly? After we created the form, that question gave me the idea. Students need a financial tracker that can follow their BNPL use.","Marketing completes it: PocketVault is the product, and marketing helps students use BNPL responsibly. The goal is a customer who keeps coming back to BNPL without falling into debt."]},
      {heading:"Refine the app",bullets:["Made plan durations editable, with each month’s exact amount typed in by the user.","Cut the Investments module.","Dropped the Reimbursements option, although repayments were part of my original idea.","Folded Analysis into Activity as “Insights”."]},
      {heading:"What I built",bullets:["BNPL tracking: preset or custom plan durations, with each month’s exact amount typed in by the user.","Monthly BNPL budget: a limit to check installments against.","Cost calculator: shows what a plan costs.","In-app reminders: keeps due payments in view.","Guest mode: lets people try the app without an account."]},
      {heading:"Leading the thesis",paragraphs:["As group leader of a five-person team, I assigned manuscript sections to each member and tracked revisions with a checklist, kept a decision log so agreed changes stayed agreed, turned adviser and panel consultation comments into revision tasks, and planned the timeline for consultations, panel copies and video submissions.","The study is quantitative, with a target of 385 respondents and path analysis in R (lavaan). After adviser consultation, we widened it from one campus to universities across Cebu City."]},
      {heading:"Outcome",paragraphs:["PocketVault is a working app, live at pocket-vault-bnpl.lovable.app. People can try it as a guest, without an account."]},
      {heading:"How I’d measure it",paragraphs:["I would survey users on whether they track their due dates, stick to their BNPL budget and check the cost before buying."]},
      {heading:"What I’d change",bullets:["Test the app with students earlier, while features are still cheap to change.","Define the app’s scope before building, so fewer features get cut later."]}
    ]
  },
  "reign-digital-team-leadership": {
    eyebrow:"Academic project · BSBA Marketing Management",title:"Reign Digital: Leading a 7-Member Digital Marketing Team",meta:"Jenny Pareja · Role: Project Lead",
    summary:"I led a seven-member student team through a semester-long digital marketing project with a small business. I set the team’s roles and rhythm, organized how we communicated and built a repeatable content workflow. When partner feedback changed the plan, we adapted, and the team finished with a working content process, calendar templates and a website prepared for handover.",
    sections:[
      {heading:"My role",bullets:["Led the team and assigned tasks.","Managed team communication and coordination.","Planned the content workflow and calendar system.","Checked that our working systems were running."]},
      {heading:"What I did",paragraphs:["Matched ownership to strengths. Roles covered project leadership, a vice lead for partner communication, research and strategy, e-commerce and user experience, creative, community and copy, and analytics and documentation.","Set a team rhythm. We held a weekly Tuesday meeting, decided by majority vote and kept a shared project summary as our source of truth.","Gave conversations a home. I organized our group chat community around focused spaces for announcements, general talk, task documentation, content, website and brand, and user experience and campaigns.","Split the work into two streams. The front end handled content strategy, creative direction and copy. The back end handled inventory, orders and weekly reporting."]},
      {heading:"The content workflow",bullets:["Gather references and tag each as imitation, iteration or innovation.","Add ideas to a shared sheet for partner approval.","Plan the week before filming.","Film, edit and schedule approved content.","Keep up daily engagement.","Review progress in a weekly status report."]},
      {heading:"Adapting along the way",paragraphs:["When partner feedback ruled out some of our planned features, we dropped them and reassigned effort to what the business could realistically use. I also redistributed responsibilities as workloads and needs became clearer."]},
      {heading:"Outcome",paragraphs:["The team completed the project with a working content process, calendar templates and a website prepared for handover to the business."]},
      {heading:"What I learned",paragraphs:["Leading a team taught me that clear ownership matters as much as good ideas. When each person knows what they are responsible for and where to report it, work moves with less follow-up.","I also learned to treat a plan as something to revise. Partner feedback and uneven workloads meant changing priorities, and adjusting early was better than holding on to the original plan."]}
    ]
  }
};

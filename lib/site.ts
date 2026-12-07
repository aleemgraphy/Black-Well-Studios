export const site = {
  name: "Black Well Studios",
  legalName: "Black Well Studios",
  shortName: "Black Well",
  url: "https://blackwellstudios.com",
  description:
    "Black Well Studios is a film and visual storytelling studio in Kampala, Uganda, creating documentaries, branded films and campaign work across East Africa.",
  tagline: "Stories. Brands. Africa.",
  email: "hello@blackwellstudios.com",
  city: "Kampala",
  country: "Uganda",
  coverage: "Uganda · Kenya · Tanzania · Remote",
  coordinates: "00°18′N 32°34′E",
  founded: "2017",
  socials: [
    { label: "Instagram", href: "https://instagram.com/blackwellstudios" },
    { label: "Vimeo", href: "https://vimeo.com/blackwellstudios" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work", index: "01" },
  { label: "Studio", href: "/studio", index: "02" },
  { label: "Services", href: "/services", index: "03" },
  { label: "Contact", href: "/contact", index: "04" },
] as const;

export type Palette = "olive" | "ember" | "teal" | "sand" | "plum" | "mono";

export type WorkCategory =
  | "Documentary"
  | "Impact"
  | "Commercial"
  | "Production"
  | "Post"
  | "Photography";

export type Project = {
  slug: string;
  title: string;
  category: string;
  filter: WorkCategory;
  client: string;
  year: string;
  location: string;
  summary: string;
  intro: string;
  brief: string;
  approach: string[];
  services: string[];
  deliverables: string[];
  palette: Palette;
  size: "wide" | "tall" | "standard";
  index: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "threads-of-hope",
    title: "Threads of Hope",
    category: "Documentary",
    filter: "Documentary",
    client: "Educare Now",
    year: "2025",
    location: "Tanzania",
    summary:
      "Human stories from Tanzania, told with intimacy, patience and a reason to exist.",
    intro:
      "A portrait-led documentary series following the people behind a community education programme in Tanzania — their work, their families and the futures they are trying to build.",
    brief:
      "Educare Now needed to move beyond outcomes and statistics. The organisation wanted its partners and supporters to understand the programme through the people who live it every day, without turning them into symbols.",
    approach: [
      "We started with listening. Several days of conversations before a camera was opened shaped who we filmed, where we filmed and what we chose not to ask.",
      "The production stayed small on purpose: a two-person field crew, available light and long observational passages. Interviews were led by curiosity rather than a script.",
      "The final series balances a four-minute impact film with a set of standalone portraits, giving the organisation material for campaigns, events and long-form reporting.",
    ],
    services: [
      "Story development",
      "Direction",
      "Cinematography",
      "Interview production",
      "Edit & colour",
    ],
    deliverables: ["4-minute impact film", "Six-part portrait series", "Campaign stills"],
    palette: "olive",
    size: "wide",
    index: "01",
    featured: true,
  },
  {
    slug: "entrepreneur-stories",
    title: "Entrepreneur Stories",
    category: "Impact",
    filter: "Impact",
    client: "Development programme",
    year: "2025",
    location: "Uganda & Kenya",
    summary:
      "Documenting the people building businesses — and the realities behind the growth.",
    intro:
      "A collection of short films following entrepreneurs across Uganda and Kenya as they navigate ambition, uncertainty and the everyday mechanics of building something that lasts.",
    brief:
      "The programme had plenty of data on enterprise growth. What it lacked was a human record of what that growth actually asks of people — the early mornings, the setbacks, the quiet decisions.",
    approach: [
      "We built a consistent visual grammar across locations so the films could live together as one body of work, while allowing each subject's world to set the pace.",
      "Production was planned around real working days rather than staged scenes. Interviews were recorded on location, often in the middle of the work itself.",
      "Each story was delivered as a three-minute film plus vertical cutdowns for social and a stills set for reports and presentations.",
    ],
    services: ["Creative development", "Direction", "Field production", "Edit & sound"],
    deliverables: ["Five short films", "Vertical social cutdowns", "Editorial stills"],
    palette: "ember",
    size: "tall",
    index: "02",
    featured: true,
  },
  {
    slug: "brand-stories",
    title: "Brand Stories",
    category: "Commercial",
    filter: "Commercial",
    client: "East African brands",
    year: "2024–26",
    location: "Kampala & Nairobi",
    summary:
      "Campaign films and social-first content built around a clear human idea.",
    intro:
      "A run of brand and campaign films for organisations that wanted work with a point of view — not another polished montage.",
    brief:
      "Across sectors, the ask was similar: make the brand feel human, give the campaign a reason to be watched, and produce enough versions to work across channels without losing the idea.",
    approach: [
      "We treat the brief as the beginning of a conversation, not a checklist. The strongest films came from narrowing the message until one human idea carried the rest.",
      "Each production was designed around its final placements — a hero film, cutdowns, vertical edits and stills — so the shoot captured the right material once.",
      "Direction, cinematography and post stayed in the same hands from treatment to delivery, which kept the idea intact through every version.",
    ],
    services: ["Concept & treatment", "Direction", "Cinematography", "Edit, colour & sound"],
    deliverables: ["Hero brand films", "Social cutdowns", "Campaign photography"],
    palette: "teal",
    size: "standard",
    index: "03",
    featured: true,
  },
  {
    slug: "east-africa-on-location",
    title: "East Africa, On Location",
    category: "Field Production",
    filter: "Production",
    client: "International production teams",
    year: "Ongoing",
    location: "Uganda · Kenya · Tanzania",
    summary:
      "Local knowledge, lean crews and cinematic capture for teams working across the region.",
    intro:
      "Production support for international directors, agencies and documentary teams shooting in East Africa — from first location scout to the last card backup.",
    brief:
      "Filming in a new region is rarely just a logistics problem. It is a question of access, trust, timing and knowing which plan will survive contact with the day.",
    approach: [
      "We build production plans around the reality of the location: weather, travel, permissions, power, connectivity and the people who make a place work.",
      "Crews stay deliberately small. That means less friction on the ground, faster access and more attention left for the story.",
      "We can provide a director of photography, local production coordination, fixers, camera and sound support, or a complete field team.",
    ],
    services: ["Location scouting", "Production coordination", "Cinematography", "Field capture"],
    deliverables: ["Full field production", "DP & camera support", "Location & crew coordination"],
    palette: "sand",
    size: "wide",
    index: "04",
    featured: true,
  },
  {
    slug: "stories-that-need-a-finish",
    title: "Stories That Need a Finish",
    category: "Post-Production",
    filter: "Post",
    client: "Documentary & campaign teams",
    year: "Remote",
    location: "Worldwide",
    summary:
      "Editing, colour and finishing for teams who have the material and need the story.",
    intro:
      "Remote post-production for documentary, corporate and social projects — editorial structure, sound cleanup, colour grading and delivery versions.",
    brief:
      "Sometimes the footage is there and the story is not yet. Other times the story works and the finish lets it down. We take on both, with an editor's eye and a producer's sense of deadline.",
    approach: [
      "We begin with a story pass: what is this film actually about, and what can go? Structure comes before polish.",
      "Colour and sound are treated as storytelling tools, not decoration. The grade protects skin, place and mood; the mix protects the words.",
      "Everything is delivered with the end placement in mind — broadcast, web, social, or all three — with clean versioning and organised handover.",
    ],
    services: ["Story edit", "Colour grade", "Sound cleanup", "Motion & finishing"],
    deliverables: ["Picture lock", "Graded masters", "Platform-ready versions"],
    palette: "plum",
    size: "standard",
    index: "05",
    featured: false,
  },
  {
    slug: "people-places-details",
    title: "People. Places. Details.",
    category: "Photography",
    filter: "Photography",
    client: "Editorial & brand commissions",
    year: "Ongoing",
    location: "East Africa",
    summary:
      "Portraits, documentary stills and campaign imagery with a consistent point of view.",
    intro:
      "Photography commissions that sit alongside our film work — portraits, documentary stills, events, landscapes and campaign imagery.",
    brief:
      "A still image has to hold a room on its own. The brief is usually simple: make it feel true, make it feel considered, and make it work across formats.",
    approach: [
      "We photograph people in places that mean something to them, with enough time for the image to stop being a pose.",
      "A shared visual language across a set matters as much as any single frame. We build that language before the shoot, then stay responsive on the day.",
      "Deliveries are prepped for their real use: crops for web and social, high-resolution selects for print, and a clean archive for the future.",
    ],
    services: ["Portrait photography", "Documentary stills", "Campaign imagery", "Retouching"],
    deliverables: ["Edited image library", "Social & web crops", "Print-ready selects"],
    palette: "mono",
    size: "standard",
    index: "06",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  description: string;
  includes: string[];
  idealFor: string[];
  deliverables: string[];
  palette: Palette;
  related: string[];
};

export const services: Service[] = [
  {
    slug: "documentary-impact",
    number: "01",
    title: "Documentary & Impact",
    shortTitle: "Documentary",
    summary:
      "Character-led films for organisations creating real change.",
    intro:
      "From the first research conversation to the final delivery, we build documentaries that treat people as people — not case studies.",
    description:
      "We work with NGOs, foundations and mission-led organisations to turn complex work into stories an audience can feel. The process starts with listening and ends with a film that earns its place in the room.",
    includes: [
      "Research and story development",
      "Treatment and visual direction",
      "Field production and interviews",
      "Documentary cinematography",
      "Edit, colour and sound",
      "Subtitles and platform versions",
    ],
    idealFor: [
      "NGOs and foundations",
      "Development programmes",
      "Education and public health",
      "Human rights and community organisations",
    ],
    deliverables: [
      "3–8 minute impact film",
      "Story or portrait series",
      "Social cutdowns",
      "Campaign stills",
    ],
    palette: "olive",
    related: ["threads-of-hope", "entrepreneur-stories"],
  },
  {
    slug: "commercial-brand",
    number: "02",
    title: "Commercial & Brand",
    shortTitle: "Branded film",
    summary:
      "Campaign films and social-first content built around a clear idea.",
    intro:
      "We make brand films that feel like they were made by people, for people — with enough craft to hold attention and enough clarity to be remembered.",
    description:
      "From concept and treatment through production and post, we build work around one human idea, then make sure every version carries it. Hero films, launch films, social content and campaign assets, delivered as one coherent set.",
    includes: [
      "Concept and treatment",
      "Casting and location direction",
      "Production and direction",
      "Cinematography and lighting",
      "Edit, colour, sound and graphics",
      "Social and vertical versions",
    ],
    idealFor: [
      "Brand and campaign teams",
      "Agencies and creative studios",
      "Product launches",
      "Culture and lifestyle brands",
    ],
    deliverables: [
      "30–90 second hero film",
      "Vertical social edits",
      "Campaign stills",
      "Broadcast and web masters",
    ],
    palette: "teal",
    related: ["brand-stories", "people-places-details"],
  },
  {
    slug: "editing-colour",
    number: "03",
    title: "Editing & Colour",
    shortTitle: "Post-production",
    summary:
      "Story-first post for teams who have the material and need the film.",
    intro:
      "Remote post-production for documentary, corporate and social projects: editorial structure, sound cleanup, colour grading and delivery versions.",
    description:
      "We can join a project at the rough-cut stage or take it from a drive of footage to a finished film. The work is collaborative, deadline-aware and organised around the final placement.",
    includes: [
      "Story and structure edit",
      "Interview and dialogue editing",
      "Sound cleanup and mix",
      "Colour grading",
      "Titles, graphics and finishing",
      "Versioning and delivery",
    ],
    idealFor: [
      "Documentary teams",
      "Agencies with in-house production",
      "Organisations with existing footage",
      "International productions finishing remotely",
    ],
    deliverables: [
      "Picture-locked edit",
      "Graded master",
      "Subtitled versions",
      "Platform-specific exports",
    ],
    palette: "plum",
    related: ["stories-that-need-a-finish", "threads-of-hope"],
  },
  {
    slug: "cinematography",
    number: "04",
    title: "Cinematography",
    shortTitle: "Cinematography",
    summary:
      "A director of photography for interviews, documentary and brand work.",
    intro:
      "Cinematography that serves the story: considered framing, honest light and a camera language built for the edit.",
    description:
      "Available as a director of photography for documentary, branded content, events and location work. We can bring a camera package or work with your existing crew and equipment.",
    includes: [
      "Visual approach and shot design",
      "Camera and lens selection",
      "Lighting design",
      "Interview lighting and framing",
      "On-set collaboration",
      "Footage management and handover",
    ],
    idealFor: [
      "Directors and production companies",
      "Documentary teams",
      "Agencies and brand studios",
      "International crews filming in East Africa",
    ],
    deliverables: [
      "Shot footage and card backups",
      "Camera and lighting package",
      "On-set DIT support",
      "Organised media handover",
    ],
    palette: "sand",
    related: ["east-africa-on-location", "brand-stories"],
  },
  {
    slug: "photography",
    number: "05",
    title: "Photography",
    shortTitle: "Photography",
    summary:
      "Portraits, documentary stills and campaign imagery with a point of view.",
    intro:
      "Still photography that sits naturally beside the films — portraits, documentary stills, events, landscapes and campaign imagery.",
    description:
      "We photograph people and places with the same documentary instinct we bring to film. The result is a set of images that feels consistent, human and ready for the formats it will actually live in.",
    includes: [
      "Portrait and documentary photography",
      "Campaign and editorial shoots",
      "Event coverage",
      "Location and landscape imagery",
      "Selects, editing and retouching",
      "Web, social and print crops",
    ],
    idealFor: [
      "Editorial and brand commissions",
      "NGOs and foundations",
      "Campaigns and launches",
      "Events and cultural programmes",
    ],
    deliverables: [
      "Edited image library",
      "High-resolution selects",
      "Social and web crops",
      "Usage-ready archive",
    ],
    palette: "mono",
    related: ["people-places-details", "entrepreneur-stories"],
  },
  {
    slug: "production-support",
    number: "06",
    title: "Production Support",
    shortTitle: "Production support",
    summary:
      "Local knowledge and lean crews for productions across East Africa.",
    intro:
      "Production support for international teams working in Uganda, Kenya and Tanzania — from first location scout to the last card backup.",
    description:
      "We combine local knowledge with production discipline. Whether you need a fixer, a DP, a full field crew or someone to make the schedule survive the day, we can build the right support around your production.",
    includes: [
      "Location scouting and permissions",
      "Local crew and fixer support",
      "Production coordination and logistics",
      "Camera, sound and field capture",
      "Travel and schedule planning",
      "Media backup and handover",
    ],
    idealFor: [
      "International production companies",
      "Documentary teams filming in the region",
      "Agencies shooting on location",
      "Organisations producing field content",
    ],
    deliverables: [
      "Production plan and budget",
      "Location and crew coordination",
      "Field production support",
      "Organised media delivery",
    ],
    palette: "ember",
    related: ["east-africa-on-location", "stories-that-need-a-finish"],
  },
];

export const values = [
  {
    number: "01",
    title: "Human first.",
    body: "The camera serves the person, not the other way around. We start with listening, then build a visual language around what is true, useful and emotionally honest.",
  },
  {
    number: "02",
    title: "Truth over polish.",
    body: "Production value should protect the story, not bury it. We choose the honest frame over the perfect one, and we edit for meaning before we edit for pace.",
  },
  {
    number: "03",
    title: "Lean by design.",
    body: "Small crews move faster, ask better questions and earn more access. We scale only when the story calls for it — never because the kit list looks impressive.",
  },
  {
    number: "04",
    title: "The finish matters.",
    body: "A film is only finished when the sound, colour, graphics and delivery all carry the same intention. We care about the last five per cent as much as the first frame.",
  },
] as const;

export const capabilities = [
  {
    title: "Creative development",
    description:
      "Brief interrogation, story structure, treatments and visual direction. The work of finding the idea before the shoot.",
    items: ["Story development", "Treatments", "Visual direction"],
  },
  {
    title: "Production",
    description:
      "Direction, cinematography, field crews and interviews — built to the scale the story needs.",
    items: ["Directing", "DP & camera", "Field crews", "Interviews"],
  },
  {
    title: "Post-production",
    description:
      "Editorial structure, sound, colour, motion and finishing, with delivery built in from the start.",
    items: ["Edit", "Colour", "Sound", "Motion"],
  },
  {
    title: "Photography",
    description:
      "Portraits, documentary stills, events, landscapes and campaign imagery that share a visual language.",
    items: ["Portrait", "Documentary", "Campaign", "Events"],
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Brief, goals, audience and scope. We ask the questions that shape the work.",
  },
  {
    number: "02",
    title: "Develop",
    description: "Story, treatment and production plan. The idea becomes something we can make.",
  },
  {
    number: "03",
    title: "Produce",
    description: "Direction, cinematography and interviews. Lean crews, real places, focused days.",
  },
  {
    number: "04",
    title: "Finish",
    description: "Edit, sound, colour, graphics and delivery. The story arrives intact.",
  },
] as const;

export const stats = [
  { value: "09+", label: "Years in visual storytelling" },
  { value: "03", label: "East African production markets" },
  { value: "01", label: "Standard: make it matter" },
] as const;

export const faqs = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "Documentaries, impact films, branded campaigns, cinematography, photography, post-production and production support across East Africa. If the story needs a film, a set of images or a stronger finish, it is probably our kind of project.",
  },
  {
    question: "Do you travel outside Uganda?",
    answer:
      "Yes. Kampala is home, and Uganda, Kenya and Tanzania are familiar production ground. We also work remotely on post-production with teams anywhere in the world.",
  },
  {
    question: "Can you join a production that already has a team?",
    answer:
      "Often. We can come in as a director of photography, a local production partner, an editor or a second unit. We are comfortable fitting into an existing crew and way of working.",
  },
  {
    question: "How do you price work?",
    answer:
      "Every project is scoped around the story, the production days, the crew, the deliverables and the timeline. Send a short brief and we will come back with a clear approach and a budget range.",
  },
  {
    question: "How far ahead should we get in touch?",
    answer:
      "For a full production, four to eight weeks is comfortable. For post-production or smaller shoots, we can often move faster. If the date is tight, tell us — we would rather have the conversation early.",
  },
] as const;

export const contactFaqs = faqs.slice(0, 4);

export const serviceOptions = services.map((service) => service.title);

export const budgetOptions = [
  "Still shaping the scope",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $40,000",
  "$40,000+",
];

export const timelineOptions = [
  "As soon as possible",
  "Within a month",
  "One to three months",
  "Three months or more",
  "Not sure yet",
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  github?: string;
  image?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface TagInfo {
  description: string;
  docsUrl?: string;
}

// Plain-language descriptions shown when a visitor clicks a tag on a card.
// Keep each description to one sentence aimed at someone non-technical.
export const tagInfo: Record<string, TagInfo> = {
  // ── Frameworks & runtimes ──
  "Next.js": {
    description:
      "A React framework that handles routing, rendering, and performance plumbing so apps load fast out of the box.",
    docsUrl: "https://nextjs.org/docs",
  },
  React: {
    description:
      "The library that powers most modern interactive websites. UI is built from small, reusable components.",
    docsUrl: "https://react.dev",
  },
  "Node.js": {
    description:
      "The runtime that lets JavaScript run outside the browser. the engine behind most backend tooling today.",
    docsUrl: "https://nodejs.org/en/docs",
  },

  // ── Languages ──
  TypeScript: {
    description:
      "JavaScript with a type-checker bolted on. Catches whole classes of bugs before the code ever runs.",
    docsUrl: "https://www.typescriptlang.org/docs/",
  },
  "HTML/CSS": {
    description:
      "The foundational pair: HTML structures the page, CSS styles it. Every website on the web speaks both.",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web",
  },
  CSS: {
    description:
      "The language that styles web pages. Colors, layout, typography, animations, all of it.",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  GLSL: {
    description:
      "A shading language that runs tiny programs on the GPU to color every pixel on screen.",
    docsUrl: "https://thebookofshaders.com/",
  },
  "GLSL Shaders": {
    description:
      "Programs that run on the GPU to compute the color of each pixel. The engine behind most real-time visual effects.",
    docsUrl: "https://thebookofshaders.com/",
  },

  // ── 3D & graphics ──
  "Three.js": {
    description:
      "The most-used 3D library on the web. Lets you put interactive 3D scenes on a page using WebGL.",
    docsUrl: "https://threejs.org/docs/",
  },
  "React Three Fiber": {
    description:
      "A React renderer for Three.js. Describe a 3D scene as components and React keeps it in sync.",
    docsUrl: "https://docs.pmnd.rs/react-three-fiber/",
  },
  R3F: {
    description:
      "Short for React Three Fiber, a React renderer that lets you describe Three.js scenes as components.",
    docsUrl: "https://docs.pmnd.rs/react-three-fiber/",
  },
  Blender: {
    description:
      "Free, open-source 3D modeling and animation suite used to author meshes, textures, and rigs for the web and beyond.",
    docsUrl: "https://docs.blender.org/",
  },
  Unity: {
    description:
      "A real-time engine for building games and interactive 3D experiences across desktop, mobile, and VR.",
    docsUrl: "https://docs.unity3d.com/",
  },

  // ── Styling & UI ──
  Tailwind: {
    description:
      "A utility-first CSS framework. Instead of writing custom CSS files, you compose styles inline with small class names.",
    docsUrl: "https://tailwindcss.com/docs",
  },
  "Tailwind CSS": {
    description:
      "A utility-first CSS framework. Instead of writing custom CSS files, you compose styles inline with small class names.",
    docsUrl: "https://tailwindcss.com/docs",
  },
  Storybook: {
    description:
      "A workshop for building and showcasing UI components in isolation. useful for design systems and documentation.",
    docsUrl: "https://storybook.js.org/docs",
  },

  // ── Animation ──
  GSAP: {
    description:
      "GreenSock Animation Platform, a battle-tested JavaScript animation library used across the industry.",
    docsUrl: "https://gsap.com/docs/v3/",
  },
  "Framer Motion": {
    description:
      "A production-ready animation library for React. Declarative motion, gestures, and layout transitions.",
    docsUrl: "https://motion.dev/docs",
  },
  "CSS Animations": {
    description:
      "Native browser animations driven entirely by CSS. Lightweight and hardware-accelerated where possible.",
    docsUrl:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations",
  },


  // ── Data & viz ──
  "D3.js": {
    description:
      "A toolkit for binding data to documents. The foundation of most custom data visualizations on the web.",
    docsUrl: "https://d3js.org/",
  },
  PowerBI: {
    description:
      "Microsoft's business analytics suite. Connect data sources, build dashboards, share reports across an organization.",
    docsUrl: "https://learn.microsoft.com/en-us/power-bi/",
  },

  // ── Backend & infra ──
  "Strapi CMS": {
    description:
      "An open-source headless CMS. Gives editors a friendly UI and developers a clean API to fetch from.",
    docsUrl: "https://docs.strapi.io/",
  },
  Stripe: {
    description:
      "Payments infrastructure for the internet. Handles cards, subscriptions, invoicing, and compliance.",
    docsUrl: "https://docs.stripe.com/",
  },
  Turborepo: {
    description:
      "A build system for JavaScript monorepos. Caches and parallelizes tasks across multiple packages.",
    docsUrl: "https://turbo.build/repo/docs",
  },
  Vercel: {
    description:
      "A hosting platform optimized for Next.js and modern frontend frameworks. What this very site is deployed on.",
    docsUrl: "https://vercel.com/docs",
  },

  // ── Tooling ──
  Git: {
    description:
      "The version-control system that tracks every code change. The backbone of how software teams collaborate.",
    docsUrl: "https://git-scm.com/doc",
  },
  "VS Code": {
    description:
      "Microsoft's free, extensible code editor. The most popular editor among working developers.",
    docsUrl: "https://code.visualstudio.com/docs",
  },
  Figma: {
    description:
      "A collaborative design tool used to mock up interfaces. Most modern product designers live in it.",
    docsUrl: "https://help.figma.com/",
  },
  pnpm: {
    description:
      "A fast, disk-efficient package manager for JavaScript. Installs dependencies once and links them everywhere.",
    docsUrl: "https://pnpm.io/motivation",
  },

  // ── Soft skills / non-technical tags ──
  "Mechanical Design": {
    description: "Calculations and design of generator power systems, to ensure proper installation and long term performance.",
  },
  "Customer Relations": {
    description: "Keeping a close loop with clients to understand their needs and ensure satisfaction throughout the project lifecycle.",
  },
  Sales: {
    description: "Outreach, proposal design, and closing deals to generate revenue and grow the business.",
  },
  AutoCAD: {
    description: "Software used to create detailed technical drawings for layout and installation.",
  },
  "Cold Meetings": {
    description: "Initiating contact and building rapport with potential clients in person, often in high-stakes environments.",
  },
  "Site visits": {
    description: "Visiting client sites to assess needs and provide on-site support.",
  },
  "Cross-functional Collaboration": {
    description: "Working with teams from different departments to achieve common goals.",
  },
  "Multi-million Tenders": {
    description: "Participating in large-scale bidding processes for significant contracts.",
  },
  Gaming: {
    description: "Video james",
  },
  Community: {
    description: "Building and nurturing communities around shared interests, fostering engagement and growth.",
  },
  "Volunteer Leader": {
    description: "Someone had to take on the mantle.",
  },
  "Event Management": {
    description: "Organizing and coordinating live events, from planning to execution, ensuring a smooth experience for attendees.",
  },
  Marketing: {
    description: "Creating the footfall to make memories.",
  },
  "Competitve Gaming": {
    description: "Spicy video james.",
  },
};

export const projects: Project[] = [
  {
    title: "Customizable Shader Gradient",
    description:
      "An interactive playground for a GLSL gradient: pick your palette, drag the canvas to reshape the field, then download the shader or share a link to your creation.",
    tags: ["GLSL", "React Three Fiber", "Three.js", "TypeScript"],
    href: "/projects/shader-gradient",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "Just need to write it up.",
    tags: ["Three.js", "R3F", "D3.js", "GLSL"],
    href: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Project Three",
    description:
      "Soon!",
    tags: ["React", "Storybook", "Tailwind", ],
    href: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Project Four",
    description:
      "Your persistance is noteworthy.",
    tags: ["Next.js", "Stripe", "GSAP", "Framer Motion"],
    href: "#",
    github: "#",
  },
  {
    title: "Project Five",
    description:
      "WAIT.",
    tags: ["Node.js", "TypeScript", "Turborepo"],
    href: "#",
    github: "#",
  },
];

export const VISIBLE_EXPERIENCE_COUNT = 2;

export const experiences: Experience[] = [
  {
    role: "Junior Software Developer",
    company: "TEXL Development",
    period: "2024 — Present",
    description:
      "Building performant, accessible web applications with React and TypeScript. Occasional Unity applications developed for intaractive corporate experience centers.",
    tags: ["Next.js", "Tailwind", "Strapi CMS", "Unity"],
  },
  {
    role: "Junior Software Developer",
    company: "Tangerine Digital",
    period: "2023 — 2024",
    description:
      "Developed mobile-first landing pages with React & CSS. Improving conversion rates for telecom & ISP campaigns",
    tags: ["TypeScript", "React", "CSS", "Git"],
  },
  {
    role: "Sales Engineer",
    company: "Sun Star Electromechanical",
    period: "2021 — 2023",
    description:
      "Designed proposals for daytime generator system installations. Created and maintained vital technical documentation for clients and internal teams. Generated over 500,000 AED in sales.",
    tags: ["Mechanical Design", "Customer Support", "Sales", "CAD"],
  },

  {
    role: "Sales Engineer",
    company: "Lancet Glass Industries",
    period: "2021 — 2021",
    description:
      "Conducted site visits and collaborated with clients to design interior glass solutions. Kept a close loop with estimation, procurement, and production teams to ensure project success.",
    tags: ["Cold Meetings", "Customer Support", "Sales", "Site visits"],
  },
  {
    role: "Sales Adminstration Trainee",
    company: "Canon Emirates LLC",
    period: "2020 — 2020",
    description:
      "Bespoke documentation for tender submissions. PowerBI dashboard creation ",
    tags: ["PowerBI", "Cross-functional Collaboration", "Sales", "Multi-million Tenders"],
  },
  {
    role: "Club President",
    company: "The GUILD Gaming Club - BITS Pilani, Dubai Campus",
    period: "2017 — 2019",
    description:
      "Hosted monthly gaming events & turnaments. Collaborated with sponsors (MSI, Monster Gaming Notebooks, Zowie) to secure prizes and equipment. All with the help of a crew of over 30 passionate volunteers. ",
    tags: ["Gaming", "Community", "Volunteer Leader", "Event Management", "Marketing"],
  },
  {
    role: "Head Admin",
    company: "MEFortress TF2",
    period: "2011 — 2015",
    description:
      "500 member gaming community focused on Team Fortress 2. Organized montly events and tournaments, fostering a welcoming and active community for TF2 players of all skill levels across MENA. Collaborated with gaming cafes to provide servers and host LAN events",
    tags: ["Competitve Gaming", "Community", "Volunteer Leader", "Event Management", "Marketing"],
  },
  
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    name: "3D & WebGL",
    skills: ["Three.js", "React Three Fiber", "GLSL Shaders", "Blender"],
  },
  {
    name: "Animation",
    skills: ["GSAP", "Framer Motion", "CSS Animations"],
  },
  {
    name: "Tools",
    skills: ["Git", "VS Code", "Figma", "Vercel", "pnpm"],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/hexisbad", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/advaithkometh/", icon: "linkedin" },
  { label: "Email", href: "mailto:advaithkometh@gmail.com", icon: "mail" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

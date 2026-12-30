export const profile = {
  name: "Fred Kamm",
  handle: "fredkamm",
  role: "Full-Stack Developer · 3D & Game Creator · IT Consultant",
  location: "Bucks County, PA",
  email: "fred.kamm95@gmail.com",
  site: "https://fredkamm.com",
  siteLabel: "fredkamm.com",
  github: "https://github.com/fredkamm",
  githubLabel: "github.com/fredkamm",
  linkedin: "https://www.linkedin.com/in/fred-kamm",
  linkedinLabel: "linkedin.com/in/fred-kamm",
  resume: "/resume.pdf",
  portrait: "",
  portraitLabel: "fred.png",
  headline: "Full-stack web apps, 3D visuals, and video games.",
  lead: "I build full-stack web apps, 3D visuals and video games in Blender and Unreal Engine 5, and IT solutions that hold up in production. Fantasy Stat Nerds is live for Sleeper leagues.",
  bio: "Full-stack developer, 3D and game creator, and IT consultant in Bucks County. I build web apps, Blender and Unreal Engine 5 work, and the systems around them.",
}

export const navTabs = [
  { id: "home", file: "home.tsx" },
  { id: "about", file: "about.md" },
  { id: "do", file: "what-i-do.ts" },
  { id: "work", file: "work.tsx" },
  { id: "skills", file: "skills.json" },
  { id: "reviews", file: "reviews.md" },
  { id: "contact", file: "contact.tsx" },
]

export const stackMarquee = [
  "React",
  "TypeScript",
  "Node.js",
  "Cloudflare Workers",
  "Blender",
  "Unreal Engine 5",
  "Tailwind CSS",
  "SQL",
  "Python",
]

export const about = {
  file: "about.md",
  sceneLabel: "vibe-coding.glb",
  title: "Hi, I'm Fred Kamm",
  paragraphs: [
    "I'm a full-stack developer, IT consultant, and 3D creator who uses a creative background to build intuitive experiences across the web, 3D visuals, and games. I earned a certificate in full stack development from The University of Pennsylvania Coding Bootcamp, and I hold an associate degree in Web Design from Bucks County Community College.",
    "I'm an innovative problem solver with a passion for building apps, custom screensavers, and games in Blender and Unreal Engine 5—always focused on clean, responsive design. With each project, my aim is to engage the people using it for an impactful experience.",
  ],
  meta: {
    role: "IT Consultant · Proactive Performance Solutions",
    location: "Bucks County, Pennsylvania",
    education: "Associate degree in Web Design",
    certificate: "Full Stack Development · UPenn",
  },
}

export const whatIDo = [
  {
    index: "01",
    fn: "buildWebApps",
    icon: "code",
    title: "Full-Stack Web Apps",
    description:
      "React, TypeScript, Node.js, SQL, and edge APIs on Cloudflare Workers built to hold up in production.",
  },
  {
    index: "02",
    fn: "create3DAndGames",
    icon: "game",
    title: "3D Visuals & Games",
    description:
      "Custom 3D screensavers, environments, and video games built in Blender and Unreal Engine 5.",
  },
  {
    index: "03",
    fn: "shipClientSites",
    icon: "globe",
    title: "Client Websites",
    description:
      "Fast, mobile-first websites designed, built, and deployed cleanly for small businesses and creators.",
  },
  {
    index: "04",
    fn: "consultITSystems",
    icon: "briefcase",
    title: "IT Consulting",
    description:
      "Practical systems consulting, troubleshooting, and custom software solutions through Proactive Performance Solutions.",
  },
]

export const work = {
  featured: {
    file: "fantasy-stat-nerds.tsx",
    title: "Fantasy Stat Nerds",
    label: "fantasystatnerds.com",
    image: "",
    live: "https://fantasystatnerds.com",
    source: "https://github.com/fredkamm",
    description:
      "Your league's history, by the numbers. Head-to-head records, playoff runs, drafts and pick lineage, lineup help, waivers, a playoff machine, and live gameday — for Sleeper NFL leagues.",
    stack: ["React", "Vite", "TypeScript", "Tailwind", "Cloudflare Workers"],
  },
  projects: [
    {
      file: "unreal-engine-5.tsx",
      title: "Unreal Engine 5 Game",
      status: "in-development",
      label: "unreal_engine_game.webp",
      image: "/unreal_engine_game.webp",
      description:
        "A game in progress in Unreal Engine 5 — environments, Blueprints, and the first playable loops.",
      stack: ["Unreal Engine 5", "Blueprints"],
    },
    {
      file: "screensavers.tsx",
      title: "3D Screensavers",
      status: "in-development",
      label: "screensaver.png",
      image: "",
      description:
        "Ambient 3D scenes meant to sit on a desktop: slow motion, light, and a loop that stays out of the way.",
      stack: ["3D", "Real-time"],
    },
    {
      file: "client-web.tsx",
      title: "Client & Web Project",
      status: "coming-soon",
      label: "client-preview.png",
      image: "",
      description:
        "A client build in the queue — pages, imagery, and a contact path tied to the business.",
      stack: ["React", "Tailwind CSS"],
    },
  ],
  archive: ["anime-list", "anime-blog", "chat-app-react", "bookShop", "cleaners_page"],
}

export const skills = [
  {
    file: "frontend.json",
    label: "FRONTEND",
    skills: [
      { name: "HTML", icon: "html5/html5-original" },
      { name: "CSS", icon: "css3/css3-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "TypeScript", icon: "typescript/typescript-original" },
      { name: "React", icon: "react/react-original" },
      { name: "Tailwind", icon: "tailwindcss/tailwindcss-original" },
    ],
  },
  {
    file: "backend.json",
    label: "BACKEND",
    skills: [
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express", icon: "express/express-original", light: true },
      { name: "GraphQL", icon: "graphql/graphql-plain" },
      { name: "ASP.NET", icon: "dot-net/dot-net-original" },
    ],
  },
  {
    file: "3d-gamedev.json",
    label: "3D & GAME DEV",
    skills: [
      { name: "Blender", icon: "blender/blender-original" },
      { name: "Unreal Engine 5", icon: "unrealengine/unrealengine-original", light: true },
      { name: "Python", icon: "python/python-original" },
    ],
  },
  {
    file: "cloud.json",
    label: "CLOUD",
    skills: [
      { name: "Cloudflare", icon: "cloudflare/cloudflare-original" },
      { name: "Netlify", icon: "netlify/netlify-original" },
      { name: "Vercel", icon: "vercel/vercel-original", light: true },
    ],
  },
  {
    file: "data.json",
    label: "DATA",
    skills: [
      { name: "SQLite", icon: "sqlite/sqlite-original" },
      { name: "MySQL", icon: "mysql/mysql-original" },
      { name: "MongoDB", icon: "mongodb/mongodb-original" },
    ],
  },
  {
    file: "tools.json",
    label: "TOOLS",
    skills: [
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub Actions", icon: "githubactions/githubactions-original" },
      { name: "VS Code", icon: "vscode/vscode-original" },
      { name: "Linux", icon: "linux/linux-original" },
    ],
  },
]

export const reviews = [
  {
    file: "ryan-delong.md",
    name: "Ryan DeLong",
    role: "General Manager, Outdoor Living Supply",
    initials: "RD",
    image: "",
    quote:
      "Fred worked closely with me every step of the way, and I appreciated his creative input that exceeded my expectations",
  },
  {
    file: "joseph-lutz.md",
    name: "Joseph Lutz",
    role: "General Dentist, Philadelphia",
    initials: "JL",
    image: "",
    quote:
      "It is so nice to have someone so responsive and quick to get back to me if I have questions or need to make changes.",
  },
  {
    file: "jeffrey-ledford.md",
    name: "Jeffrey Ledford",
    role: "Market Advisor, Sundae",
    initials: "JL",
    image: "",
    quote:
      "Design is one of my favorite aspects of Fred's work, as is his willingness to dig deep into understanding my business and who I need to reach..",
  },
]

export const contact = {
  heading: "Have an idea? Let's talk about it.",
  formEndpoint: "https://getform.io/f/7676c069-e04f-4b7d-957f-93f542a8679b",
}

export const profile = {
  name: "Fred Kamm",
  handle: "fredkamm",
  role: "Full-Stack Developer & IT Consultant",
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
  headline: "Web apps, client sites, and tools people actually open.",
  lead: "I use a creative background to build clearer interfaces — React on the front, Node and SQL behind it, plus client work and the occasional 3D project. Fantasy Stat Nerds is live for Sleeper leagues.",
  bio: "Full-stack developer and IT consultant in Bucks County. I build web apps, client sites, and Fantasy Stat Nerds.",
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
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "SQL",
  "MySQL",
  "MongoDB",
  "Unreal Engine 5",
  "Git",
  "Adobe Photoshop",
]

export const about = {
  file: "about.md",
  title: "Hi, I'm Fred Kamm",
  paragraphs: [
    "I am a web developer leveraging a creative background to build a more intuitive experience on the web. I like work that is clear on a phone, solid under the hood, and specific to the person using it.",
    "I earned a full-stack certificate from the University of Pennsylvania Coding Boot Camp and an associate degree in web and multimedia design from Bucks County Community College. Day to day I consult on SQL, integrations, and SharePoint, and I still take freelance sites.",
    "The project I keep shipping in public is Fantasy Stat Nerds — league history, drafts, lineups, waivers, and gameday for Sleeper NFL leagues. Game and 3D work sits beside that, in development.",
  ],
  meta: {
    role: "IT Consultant & Full-Stack Developer",
    location: "Bucks County, PA",
    education: "A.A. Web & Multimedia Design, Bucks County Community College",
    certificate: "Full-Stack Web Development, University of Pennsylvania",
  },
}

export const whatIDo = [
  {
    index: "01",
    fn: "fullStackWebApps",
    icon: "code",
    title: "Full-Stack Web Apps",
    description:
      "Interfaces in React and Tailwind, APIs in Node and Express, and data in SQL or MongoDB — shipped as one product, not a pile of pages.",
  },
  {
    index: "02",
    fn: "gameAnd3d",
    icon: "game",
    title: "3D & Game Development",
    description:
      "Real-time scenes and gameplay in Unreal Engine 5, plus visual experiments that borrow the same eye for light, motion, and layout.",
  },
  {
    index: "03",
    fn: "clientWebsites",
    icon: "globe",
    title: "Client Websites",
    description:
      "Sites for local businesses: a clear story, a way to get in touch, and a look that matches the work they already do.",
  },
  {
    index: "04",
    fn: "itConsulting",
    icon: "briefcase",
    title: "IT Consulting",
    description:
      "SQL data work, system integrations, frontend and API support, and SharePoint migrations that leave a client site people can actually use.",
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
    stack: ["React", "JavaScript", "Tailwind CSS"],
  },
  projects: [
    {
      file: "unreal-engine-5.tsx",
      title: "Unreal Engine 5 Game",
      status: "in-development",
      label: "unreal-preview.png",
      image: "",
      description:
        "A game in progress in Unreal Engine 5 — environments, Blueprints, and the first playable loops.",
      stack: ["Unreal Engine 5", "Blueprints"],
    },
    {
      file: "screensavers.tsx",
      title: "3D Screensavers",
      status: "coming-soon",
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
    icon: "code",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    file: "backend.json",
    icon: "boxes",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    file: "3d-gamedev.json",
    icon: "game",
    skills: ["Unreal Engine 5", "Blueprints", "Adobe Animate"],
  },
  {
    file: "cloud.json",
    icon: "cloud",
    skills: ["GitHub", "GitHub Pages", "SharePoint"],
  },
  {
    file: "data.json",
    icon: "database",
    skills: ["SQL", "MySQL", "MongoDB"],
  },
  {
    file: "tools.json",
    icon: "wrench",
    skills: ["Git", "VS Code", "Photoshop", "Premiere", "Adobe Animate"],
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
  formEndpoint: "",
}

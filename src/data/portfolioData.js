export const profile = {
  name: "Fred Kamm",
  handle: "fredkamm",
  role: "Web Apps · Automation · Systems · 3D & Games",
  location: "Pennsylvania",
  email: "fred.kamm95@gmail.com",
  site: "https://fredkamm.com",
  siteLabel: "fredkamm.com",
  github: "https://github.com/fredkamm",
  githubLabel: "github.com/fredkamm",
  linkedin: "https://www.linkedin.com/in/fred-kamm",
  linkedinLabel: "linkedin.com/in/fred-kamm",
  resume: "/resume.pdf",
  portrait: "",
  portraitLabel: "fred-avatar.glb",
  headline: "Software, systems, and interactive 3D.",
  lead: "I design and build web applications, business automations, cloud infrastructure, and real-time 3D experiences, and I support them after launch.",
  bio: "Developer in Pennsylvania, building web applications, automations, cloud systems, and interactive 3D.",
}

export const navTabs = [
  { id: "home", file: "home.tsx" },
  { id: "about", file: "about.md" },
  { id: "do", file: "services.ts" },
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
  "AI Automation",
  "SQL",
  "Python",
  "Microsoft 365",
  "Linux",
  "Blender",
  "Unreal Engine 5",
  "Tailwind CSS",
]

export const about = {
  file: "about.md",
  sceneLabel: "vibe-coding.glb",
  title: "Hi, I'm Fred Kamm",
  paragraphs: [
    "I build web apps, work on databases and data migrations, and make games and 3D scenes. I also handle backups and disaster recovery.",
    "I use AI throughout a project, including planning, prototyping, coding, and testing. It helps me work faster, and I'm still responsible for the design and the final product. My business management background helps me decide what a project actually needs.",
  ],
  meta: {
    role: "Developer · Web, Automation, Systems & 3D",
    location: "Pennsylvania",
    education: [
      { title: "B.S. Business Management", school: "East Stroudsburg University" },
      { title: "Web & Multimedia Design", school: "Bucks County Community College" },
      { title: "Full-Stack Software Development", school: "UPenn" },
    ],
  },
}

export const services = [
  {
    file: "build.ts",
    name: "build",
    items: [
      {
        index: "01",
        fn: "buildWebApps",
        icon: "LayoutDashboard",
        title: "Web Applications",
        description:
          "Customer portals, dashboards, booking systems, member areas, and subscription products with secure accounts.",
      },
      {
        index: "02",
        fn: "buildWebsites",
        icon: "Globe",
        title: "Websites & E-Commerce",
        description:
          "Business websites, landing pages, online stores, and redesigns that are fast, accessible, and easy to update.",
      },
      {
        index: "03",
        fn: "buildTools",
        icon: "MonitorSmartphone",
        title: "Desktop, Mobile & Browser Tools",
        description:
          "Windows utilities, mobile-friendly apps that can be installed, browser extensions, and chatbots.",
      },
      {
        index: "04",
        fn: "buildInternalTools",
        icon: "Code",
        title: "Internal Business Tools",
        description:
          "Inventory, quoting, scheduling, job tracking, and custom CRMs that replace messy spreadsheets.",
      },
    ],
  },
  {
    file: "automate.ts",
    name: "automate",
    items: [
      {
        index: "05",
        fn: "automateWork",
        icon: "Sparkles",
        title: "AI & Automation",
        description:
          "AI assistants, document processing, company knowledge search, custom scripts, and workflows that replace manual work.",
      },
      {
        index: "06",
        fn: "connectSystems",
        icon: "Plug",
        title: "APIs & Integrations",
        description:
          "CRMs, calendars, notifications, single sign-on, and live data feeds connected so information moves automatically.",
      },
      {
        index: "07",
        fn: "collectPayments",
        icon: "CreditCard",
        title: "Payments & Subscriptions",
        description:
          "Online checkout, memberships, recurring billing, invoices, and customer billing pages.",
      },
      {
        index: "08",
        fn: "reportData",
        icon: "ChartColumn",
        title: "Data & Reporting",
        description:
          "Database design, migrations, data cleanup, dashboards, forecasting, and ranking models.",
      },
    ],
  },
  {
    file: "operate.ts",
    name: "operate",
    items: [
      {
        index: "09",
        fn: "runInfrastructure",
        icon: "Cloud",
        title: "Cloud & Infrastructure",
        description:
          "Hosting, deployments, virtual machines, Microsoft 365, company intranets, networking, and device management.",
      },
      {
        index: "10",
        fn: "protectSystems",
        icon: "ShieldCheck",
        title: "Backup & Security",
        description:
          "Backup planning, recovery testing, access controls, multi-factor authentication, and system hardening.",
      },
      {
        index: "11",
        fn: "manageEmail",
        icon: "AtSign",
        title: "Email & Domains",
        description:
          "Professional email, domain transfers, DNS, mailbox moves, and spoofing and spam protection.",
      },
      {
        index: "12",
        fn: "supportTeams",
        icon: "LifeBuoy",
        title: "Support & Training",
        description:
          "Maintenance, updates, monitoring, documentation, and hands-on training, including practical AI use at work.",
      },
    ],
  },
  {
    file: "create.ts",
    name: "create",
    items: [
      {
        index: "13",
        fn: "designProducts",
        icon: "PencilRuler",
        title: "Product Design & Prototyping",
        description:
          "User flows, wireframes, interface design, and working prototypes that test an idea before the full build.",
      },
      {
        index: "14",
        fn: "designBrands",
        icon: "Palette",
        title: "Brand & Visual Design",
        description:
          "Logos, color systems, social graphics, presentations, and a consistent look across the business.",
      },
      {
        index: "15",
        fn: "createWorlds",
        icon: "Gamepad2",
        title: "Games & 3D",
        description:
          "Unreal Engine games, Blender environments, animated characters, product visuals, and interactive 3D for the web.",
      },
      {
        index: "16",
        fn: "produceMedia",
        icon: "Clapperboard",
        title: "Video & Audio Production",
        description:
          "Promo videos, motion graphics, short-form clips, captions, ambient content, and batch rendering.",
      },
    ],
  },
  {
    file: "improve.ts",
    name: "improve",
    items: [
      {
        index: "17",
        fn: "rescueProjects",
        icon: "Wrench",
        title: "Rescue & Modernization",
        description:
          "I finish or fix broken projects, speed up slow apps, and rebuild outdated software, including AI-generated apps that stalled.",
      },
      {
        index: "18",
        fn: "improveVisibility",
        icon: "Search",
        title: "Search & Analytics",
        description:
          "Local search visibility, Google Business Profiles, conversion tracking, and reports on where customers come from.",
      },
      {
        index: "19",
        fn: "testEverything",
        icon: "ClipboardCheck",
        title: "Testing & Quality",
        description:
          "Bug hunting, mobile and browser checks, automated tests, accessibility reviews, and launch checks.",
      },
      {
        index: "20",
        fn: "planTechnology",
        icon: "Compass",
        title: "Technical Strategy",
        description:
          "Project roadmaps, software selection, cost reviews, system audits, and plain-English advice before money gets spent.",
      },
    ],
  },
]

export const work = {
  featured: {
    file: "fantasy-stat-nerds.tsx",
    title: "Fantasy Stat Nerds",
    label: "fantasystatnerds.com",
    image: "",
    live: "https://fantasystatnerds.com",
    source: "https://github.com/fredkamm/fantasy-stat-nerds",
    description:
      "A site for Sleeper NFL leagues with head-to-head records, playoff history, drafts, lineup help, waivers, playoff simulations, and live gameday data.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
  },
  projects: [
    {
      file: "unreal-engine-5.tsx",
      title: "Unreal Engine 5 Game",
      status: "in-development",
      label: "unreal_engine_game.webp",
      image: "/unreal_engine_game.webp",
      description:
        "A sports game I'm making in Unreal Engine 5, with custom environments and gameplay built in Blueprints.",
      stack: ["Unreal Engine 5", "Blueprints"],
    },
    {
      file: "screensavers.tsx",
      title: "3D Screensavers",
      status: "in-development",
      icon: "MonitorPlay",
      description:
        "3D desktop screensavers with slow-moving scenes, soft lighting, and loops that repeat without a visible cut.",
      stack: ["3D", "Real-time"],
    },
    {
      file: "render-pipeline.ps1",
      title: "Video Automation Pipeline",
      status: "active",
      icon: "Clapperboard",
      description:
        "A script that loops short scenes and audio into 8 and 12 hour videos for a sleep sounds channel.",
      stack: ["FFmpeg", "PowerShell"],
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
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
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
      { name: "Python", icon: "python/python-original" },
    ],
  },
  {
    file: "3d-gamedev.json",
    label: "3D & GAME DEV",
    skills: [
      { name: "Blender", icon: "blender/blender-original" },
      { name: "Unreal Engine 5", icon: "unrealengine/unrealengine-original", light: true },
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
      { name: "MySQL", icon: "mysql/mysql-original", light: true },
      { name: "MongoDB", icon: "mongodb/mongodb-original" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
      { name: "SQL Server", icon: "microsoftsqlserver/microsoftsqlserver-original" },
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
      { name: "Figma", icon: "figma/figma-original" },
      { name: "PowerShell", icon: "powershell/powershell-original" },
    ],
  },
  {
    file: "systems.json",
    label: "SYSTEMS",
    skills: [
      { name: "Windows", icon: "windows11/windows11-original" },
      { name: "Microsoft 365", image: "/icons/microsoft-365.svg" },
      { name: "SharePoint", image: "/icons/sharepoint.svg" },
      { name: "Intune", image: "/icons/intune.svg" },
      { name: "VirtualBox", image: "/icons/virtualbox.svg", light: true },
      { name: "Networking", lucide: "Network" },
    ],
  },
  {
    file: "security.json",
    label: "SECURITY",
    skills: [
      { name: "Kali Linux", icon: "kalilinux/kalilinux-original", light: true },
      { name: "Nmap", lucide: "Radar" },
      { name: "Metasploit", image: "/icons/metasploit.svg", light: true },
      { name: "Netcat", lucide: "Terminal" },
      { name: "Windows Firewall", lucide: "BrickWall" },
      { name: "Microsoft Defender", image: "/icons/defender.svg" },
    ],
  },
  {
    file: "ai.json",
    label: "AI",
    skills: [
      { name: "Cursor", icon: "cursor/cursor-original", light: true },
      { name: "Claude", icon: "claude/claude-original" },
      { name: "ChatGPT", image: "/icons/openai.svg", light: true },
      { name: "Grok Bot", image: "/icons/grok.svg", light: true },
    ],
  },
]

export const reviews = [
  {
    file: "review-01.md",
    profession: "General Manager",
    quote:
      "Fred worked closely with me every step of the way, and I appreciated his creative input that exceeded my expectations",
  },
  {
    file: "review-02.md",
    profession: "General Dentist",
    quote:
      "It is so nice to have someone so responsive and quick to get back to me if I have questions or need to make changes.",
  },
  {
    file: "review-03.md",
    profession: "Market Advisor",
    quote:
      "Design is one of my favorite aspects of Fred's work, as is his willingness to dig deep into understanding my business and who I need to reach..",
  },
]

export const contact = {
  heading: "Have an idea? Let's talk about it.",
  formEndpoint: "https://getform.io/f/7676c069-e04f-4b7d-957f-93f542a8679b",
}

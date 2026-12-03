// Profile copy — hero, about, expertise, experience, education, contact. Data only; edit freely.
// Every fact here comes from the Dec 2026 resume (Zaid-Ansari-Resume-v5.pdf); nothing is invented.

export const hero = {
  label: "Zaid Ansari — Indore, India",
  // The title line, one entry per display line ("·" in the resume becomes the line break); `highlight` is set in cyan.
  // "Pixo Tech Ltd" uses no-break spaces (\u00A0) so the company name never splits across lines on phones.
  headline: ["Director,", "Pixo\u00A0Tech\u00A0Ltd (London)", "Full-Stack & AI Developer"],
  highlight: "Pixo\u00A0Tech\u00A0Ltd",
  // Sub-line under the headline: every layer of the work.
  tagline: ["Frontend", "Backend", "Mobile", "DevOps & Servers", "Cloud & DB", "App / Play Store", "WordPress", "AI / LLM"],
  // Scenes the hero particles assemble into, in order; each scene is its lines (uppercase reads best as a dot-matrix).
  stage: { scenes: [["ZAID", "ANSARI"], ["DIRECTOR", "PIXO TECH LTD"], ["FULL-STACK", "& AI", "DEVELOPER"]] },
  support:
    "Four years hands-on across every layer, since January 2023. I built Pixo single-handedly to 10,000+ downloads on Play Store & App Store — 100–200 new users a day — and now lead its growth across the UK, Europe, the US and Asia.",
  primaryCta: { label: "Explore my work", href: "#work" },
  secondaryCta: { label: "Let's talk", href: "#contact" },
  facts: [
    { value: "10,000+", label: "Pixo downloads" },
    { value: "100–200", label: "new users / day" },
    { value: "5", label: "apps live on Play Store (2 also on iOS)" },
    { value: "4", label: "years experience · 16+ projects" },
  ],
};

export const about = {
  paragraphs: [
    "I'm Director & Head of International Development at Pixo Tech Ltd, London, and a hands-on Full-Stack & AI Developer with 4 years of experience (since Jan 2023) across every layer — frontend, backend, mobile, DevOps & servers, cloud, databases, app-store publishing, WordPress and AI / LLM.",
    "I built Pixo single-handedly to 10,000+ downloads on Play Store & App Store (100–200 new users a day) and now lead its growth across the UK, Europe, the US and Asia. Earlier I went from intern to Full-Stack & AI Developer in 18 months at Mataaf Technology, and delivered freelance products for Canada & UK clients.",
    "Open to Full-Stack / AI Engineer & Tech Lead roles (remote or Indore) and freelance/contract work.",
  ],
  facts: [
    { label: "Based in", value: "Indore, India" },
    { label: "Currently", value: "Director & Head of International Development, Pixo Tech Ltd (London)" },
    { label: "Education", value: "BCA, Renaissance University (2023–2026)" },
    { label: "Open to", value: "Full-Stack / AI Engineer & Tech Lead roles (remote or Indore), freelance & contract" },
  ],
  current: "Currently Director at Pixo Tech Ltd, London · based in Indore, India",
};

// Skills, grouped by area. `title` + `tools` are the resume's SKILLS groups (labels kept as written);
// `enables` is the matching card from the resume's "Experience Across the Stack" page.
export const expertise = [
  {
    index: "01",
    title: "Frontend",
    enables:
      "Production web apps in React, Next.js, Angular, Vue/Nuxt and desktop in Electron — dashboards, marketplaces, admin panels, responsive & pixel-accurate UI.",
    tools: ["JavaScript", "TypeScript", "React", "Next.js", "Angular", "Vue.js", "Nuxt.js", "Electron.js", "Redux", "Zustand", "Tailwind", "React Three Fiber / Three.js"],
  },
  {
    index: "02",
    title: "Backend",
    enables:
      "Node.js / NestJS and Python / FastAPI services — REST APIs, auth, Stripe payments, WebRTC & Socket.io real-time, microservice architecture.",
    tools: ["Node.js", "NestJS", "Express", "Python", "FastAPI", "REST APIs", "microservices", "WebRTC", "Socket.io", "auth & payments"],
  },
  {
    index: "03",
    title: "Mobile",
    enables:
      "React Native / Expo (+ Kotlin, Java, Swift) — 5 apps in production: encryption, biometrics, push, IAP, Bluetooth printing, offline-first sync.",
    tools: ["React Native", "Expo", "Kotlin", "Java", "Swift", "push notifications", "in-app purchases", "biometrics", "offline-first"],
  },
  {
    index: "04",
    title: "DevOps & Servers",
    enables:
      "Set up and run Linux (Ubuntu) and macOS servers — Docker, Nginx reverse proxy, SSL, CI/CD pipelines, backups, monitoring and zero-downtime deploys.",
    tools: ["Linux (Ubuntu) & macOS servers", "Docker", "Nginx", "SSL", "CI/CD pipelines", "Git", "backups", "monitoring"],
  },
  {
    index: "05",
    title: "Cloud & Databases",
    enables:
      "AWS, Firebase, Vercel hosting; MongoDB, PostgreSQL, Firestore — schema design, encrypted cloud backup & cross-device sync for Pixo.",
    tools: ["AWS", "Firebase", "Vercel", "MongoDB", "PostgreSQL", "Firestore", "data modelling", "cloud sync"],
  },
  {
    index: "06",
    title: "App Store & Play Store",
    enables:
      "End-to-end publishing on Google Play Console & App Store Connect — listings, screenshots, ASO, TestFlight, review handling, policy compliance, updates.",
    tools: ["Play Console & App Store Connect", "listings", "ASO", "releases", "TestFlight", "review & policy compliance"],
  },
  {
    index: "07",
    title: "AI / LLM",
    enables:
      "GPT, Claude, Gemini apps — voice-AI agents (Pipecat), multi-agent systems, RAG pipelines, MCP tools, chatbots and on-device OCR + LLM.",
    tools: ["OpenAI GPT", "Claude", "Gemini", "RAG", "multi-agent systems", "voice AI (Pipecat)", "MCP", "prompt engineering"],
  },
  {
    index: "08",
    title: "WordPress & SEO",
    enables:
      "Custom WordPress sites from design to launch, Docker-based hosting & maintenance, SEO / AEO / GEO tracked with Google Analytics & Search Console.",
    tools: ["Custom WordPress sites", "hosting", "SEO / AEO / GEO", "Google Analytics", "Search Console"],
  },
];

// Work history, newest first: one entry per company, its roles newest first.
export const experience = [
  {
    company: "Pixo Tech Ltd",
    location: "London, UK (remote)",
    start: "May 2026",
    end: "Present",
    current: true,
    roles: [
      {
        title: "Director & Head of International Development",
        start: "May 2026",
        end: "Present",
        points: [
          "Company Director — own product direction, engineering and growth of Pixo (10,000+ downloads).",
          "Lead international development — taking Pixo to families across the UK, Europe, the US and Asia.",
          "Sole engineer: React Native app, backend, encrypted cloud backup, servers, releases — built and run end to end.",
          "Own Play Store & App Store listings, ASO, releases and policy compliance; 100–200 new users a day.",
        ],
      },
    ],
  },
  {
    company: "Mataaf Technology",
    location: "Remote",
    start: "Jan 2023",
    end: "May 2026",
    roles: [
      {
        title: "Full-Stack & AI Developer",
        start: "Jul 2024",
        end: "May 2026",
        points: [
          "Led AI-first products — voice-AI agents, multi-agent LLM systems, RAG pipelines (GPT, Claude, Gemini).",
          "Architected microservices (NestJS, FastAPI); Docker, Nginx, CI/CD on AWS; owned Linux servers & deployments.",
          "Engineered real-time systems — WebRTC P2P audio/video calling and Socket.io messaging in production.",
          "Shipped React Native apps — 5 live on Play Store, 2 on iOS App Store; ran client WordPress sites & SEO.",
        ],
      },
      {
        title: "Junior Full-Stack Developer",
        start: "Apr 2023",
        end: "Jun 2024",
        points: [
          "Built React / Next.js / Angular frontends, Node.js / NestJS backends (MongoDB, PostgreSQL), React Native apps (auth, push, IAP) and OpenAI GPT integrations.",
        ],
      },
      {
        title: "Software Development Intern",
        start: "Jan 2023",
        end: "Mar 2023",
        points: ["Shipped React components and Express REST APIs in month one — promoted to Junior Developer in 3 months."],
      },
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Renaissance University",
    location: "Indore, Madhya Pradesh",
    period: "2023–2026",
    note: "Completed 2026",
  },
  {
    degree: "Higher Secondary Education (12th)",
    school: "St. Umar Higher Secondary School",
    location: "Indore, Madhya Pradesh",
    period: "2023",
    note: "Commerce with IP (Informatics Practices)",
  },
];

export const contact = {
  title: "Let's build the next one.",
  highlight: "next one", // rendered in cyan
  text: "I take on freelance and contract work for product teams — AI features, React Native apps and full-stack builds — and I'm open to the right role. Send a few lines about what you're working on; I usually reply within a day.",
  note: "Goes straight to my inbox. No newsletter, no automated follow-ups.",
};

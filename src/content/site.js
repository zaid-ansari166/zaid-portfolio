// Site-wide personal config. Everything personal that isn't project/profile copy lives here.
export const siteConfig = {
  name: "Zaid Ansari",
  firstName: "Zaid",
  role: "Director, Pixo Tech Ltd (London) · Full-Stack & AI Developer",
  jobTitle: ["Director & Head of International Development", "Full-Stack & AI Developer"],
  company: "Pixo Tech Ltd",
  companyLocation: "London, UK",
  title: "Zaid Ansari — Director, Pixo Tech Ltd (London) · Full-Stack & AI Developer",
  description:
    "Zaid Ansari — Director, Pixo Tech Ltd (London) · Full-Stack & AI Developer in Indore, India: frontend, backend, mobile, DevOps & servers, cloud & DB, App / Play Store, WordPress and AI / LLM. Built Pixo solo to 10,000+ downloads.",
  // Set NEXT_PUBLIC_SITE_URL in your env (Vercel → Settings → Environment Variables) to your real domain.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://zaid-ansari-xi.vercel.app",
  locale: "en_US",
  email: "iamzaidansari166@gmail.com",
  location: "Indore, India",
  timeZone: "Asia/Kolkata",
  github: "https://github.com/zaid-ansari166",
  linkedin: "https://www.linkedin.com/in/zaid-ansari-b27677295/",
  // EDIT: set to true/false as your situation changes. Shown in the hero and contact section.
  availability: { available: true, label: "Open to new roles & projects" },
  // EDIT: drop your PDF into /public (e.g. public/Zaid-Ansari-Resume.pdf) and set this to "/Zaid-Ansari-Resume.pdf".
  // While it is null, no download button is rendered anywhere.
  resumeUrl: "/Zaid-Ansari-Resume.pdf",
  nav: [
    { id: "work", label: "Work", href: "/#work" },
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  keywords: [
    "Zaid Ansari",
    "Pixo Tech Ltd",
    "Pixo",
    "AI Developer",
    "AI Engineer",
    "Full Stack Developer",
    "Tech Lead",
    "DevOps",
    "WordPress Developer",
    "Voice AI",
    "FastAPI Developer",
    "React Native Developer",
    "Next.js Developer",
    "NestJS Developer",
    "LLM Integration",
    "WebRTC",
    "Indore",
    "India",
    "Portfolio",
  ],
};

export const socials = [
  { id: "github", label: "GitHub", href: siteConfig.github, handle: "zaid-ansari166" },
  { id: "linkedin", label: "LinkedIn", href: siteConfig.linkedin, handle: "zaid-ansari" },
  { id: "email", label: "Email", href: `mailto:${siteConfig.email}`, handle: siteConfig.email },
];

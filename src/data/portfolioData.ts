export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  category: string;
  description: string;
  metrics: string[];
  tools: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  award: string;
  event: string;
  period: string;
  issuer: string;
  description: string;
  image: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: "Naimur Rahman",
  role: "Full Stack Developer",
  subtitle: "Computer Science Undergraduate · United International University (UIU)",
  availability: "Open to Internships & Junior Developer Roles",
  location: "Dhaka, Bangladesh",
  address: "Mirpur-1, Dhaka-1216, Bangladesh",
  email: "msohan2420186@bscse.uiu.ac.bd",
  phone: "+88096-96-847-847",
  phoneHref: "tel:+8809696847847",
  summary:
    "CS undergraduate at United International University shipping practical web apps used by 17,000+ students across campus—from real-time WebSocket chat and bus tracking to centralized academic tools.",
  about:
    "Currently pursuing a BSc in Computer Science & Engineering at United International University (UIU), I focus on building reliable, user-friendly software from the ground up. Alongside my R&D work and core foundation in algorithms and database systems, I specialize in full-stack web development, Java & Spring Boot backend architecture, and clean UI/UX design.",
  education: {
    degree: "BSc in Computer Science & Engineering (Ongoing)",
    institution: "United International University (UIU)",
    period: "2024 — Present",
    focus: [
      "Structured Programming Language",
      "Object-Oriented Programming",
      "Advanced Object-Oriented Programming",
      "System Analysis and Design",
      "Database Management Systems",
    ],
    history: [
      { exam: "HSC", year: "2023", institution: "Noubahini College, Dhaka", result: "GPA 5.00" },
      { exam: "SSC", year: "2021", institution: "Monipur High School and College", result: "GPA 5.00" },
      { exam: "JSC", year: "2018", institution: "Monipur High School and College", result: "GPA 5.00" },
      { exam: "PEC", year: "2015", institution: "Monipur High School and College", result: "GPA 5.00" },
    ],
  },
  socials: [
    { label: "GitHub", href: "https://github.com/naiimur-rahman" },
    { label: "X (Twitter)", href: "https://x.com/naiimur" },
    { label: "Facebook", href: "https://facebook.com/naimur.env" },
    { label: "Instagram", href: "https://www.instagram.com/naimur.env" },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    company: "Fluvosoft",
    role: "Research & Development (R&D)",
    period: "Jul 2026 — Present",
    description:
      "Working on research and development initiatives, exploring new technologies, prototyping solutions, and supporting product engineering workflows.",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "linksphere",
    title: "UIU LinkSphere",
    role: "Creator & Developer",
    period: "Dec 2025",
    category: "Centralized Resource Hub",
    description:
      "Centralized academic link directory helping UIU students discover and organize university resources in one place.",
    metrics: ["500+ curated links", "16,000+ total visitors", "~60 daily avg visitors"],
    tools: ["UI/UX Design", "Web Development", "Resource Management"],
    image: "/images/linksphere.png",
    liveUrl: "https://uiulinks.vercel.app",
  },
  {
    id: "bus-tracker",
    title: "UIU Bus Tracker",
    role: "Creator & Developer",
    period: "Dec 2025",
    category: "Transit Tracking Web App",
    description:
      "Responsive campus transit tracker built for UIU students to monitor university bus routes and daily schedules.",
    metrics: ["4 bus routes tracked", "4–5 hrs daily active usage"],
    tools: ["JavaScript", "Responsive Design", "UI/UX Optimization"],
    image: "/images/bus.png",
    liveUrl: "https://uiubustracker.vercel.app",
    repoUrl: "https://github.com/naiimur-rahman/UIU-Bus-Tracker",
  },
  {
    id: "incognito-chat",
    title: "Incognito Chat",
    role: "Creator & Developer",
    period: "Dec 2025",
    category: "Real-Time Anonymous Messaging",
    description:
      "Privacy-first real-time chat application powered by WebSockets for instant anonymous messaging with zero sign-up.",
    metrics: ["30 peak concurrent users", "Real-time WebSockets"],
    tools: ["JavaScript", "Node.js", "Socket.io", "Privacy-First UI"],
    image: "/images/incognito.png",
    liveUrl: "https://uiuchat.vercel.app",
    repoUrl: "https://github.com/naiimur-rahman/UIU-Incognito-Chat",
  },
  {
    id: "cgpa-calculator",
    title: "UIU CGPA Calculator",
    role: "Creator & Developer",
    period: "Oct 2025",
    category: "Academic Utility Web App",
    description:
      "Grade and CGPA calculator tailored for UIU students with instant credit calculation and mobile-friendly workflow.",
    metrics: ["1,000+ students reached"],
    tools: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
    image: "/images/cgpa.png",
    liveUrl: "https://naiimur-rahman.github.io/UIU-CGPA-Calculator/",
    repoUrl: "https://github.com/naiimur-rahman/UIU-CGPA-Calculator",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "cse-project-show-spring-2026",
    title: "4th Runner Up — CSE Project Show",
    award: "4th Runner Up",
    event: "Electronics Lab · CSE Project Show Spring 2026",
    period: "Spring 2026",
    issuer: "Dept. of CSE, United International University (UIU)",
    description:
      "Awarded 4th Runner Up in the Electronics Lab category at the UIU CSE Project Show Spring 2026 for hardware-software prototyping and technical execution.",
    image: "/images/project_show.png",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "GSAP",
      "Responsive Design",
      "UI/UX Design",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets (Socket.io)",
      "C++",
      "PHP",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    category: "CS Fundamentals & Tools",
    items: [
      "SQL",
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "Git & GitHub",
      "Vite",
      "Linux CLI",
    ],
  },
];

export const aiWorkflow: SkillGroup[] = [
  {
    category: "AI Models & Tools",
    items: [
      "Claude (Anthropic)",
      "ChatGPT / OpenAI API",
      "Google Gemini",
      "GitHub Copilot",
      "Cursor",
      "Perplexity",
    ],
  },
  {
    category: "AI Engineering",
    items: [
      "Prompt Engineering",
      "AI-Assisted Architecture",
      "Context & RAG Design",
      "Structured Outputs",
      "Automated Code Review",
      "LLM Workflow Integration",
    ],
  },
];

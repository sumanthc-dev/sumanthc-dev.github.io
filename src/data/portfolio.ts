export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Product {
  name: string;
  platform: string;
  description?: string;
  href: string;
  downloadAvailable?: boolean;
  screenshotSlots: Record<string, Screenshot | null>;
}

const projects = {
  web: {
    name: "Wallet Web App",
    platform: "Web / React / PWA",
    description:
      "A progressive web app built with React. It connects to the same backend API and database as the mobile wallet.",
    href: "https://wallet.example.com/",
    // Set paths under /images/projects/wallet-web/.
    screenshotSlots: { desktop: null, mobile: null },
  },
  extension: {
    name: "Chrome Extension",
    platform: "Browser extension / Google Chrome",
    href: "/downloads/chrome-extension.zip",
    downloadAvailable: false,
    // Set a path under /images/projects/extension/.
    screenshotSlots: { popup: null },
  },
  mobile: {
    name: "Wallet Mobile App",
    platform: "Mobile / React Native",
    description: "A React Native wallet connected to the shared wallet API and database.",
    href: "/downloads/wallet-mobile.apk",
    downloadAvailable: false,
    // Set a path under /images/projects/wallet-mobile/.
    screenshotSlots: { screen: null },
  },
} satisfies Record<string, Product>;

export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const portfolio = {
  name: "Sumanth C.",
  role: "Software Engineer",
  location: "Bengaluru, India",
  years: "6+",
  intro:
    "Frontend-focused software engineer building web applications with React, Next.js, and TypeScript.",
  story: {
    chapters: [
      { id: "intro", label: "Introduction" },
      { id: "product-work", label: "Product Work" },
      { id: "independent-work", label: "Independent Work" },
    ],
    layers: ["Shared data", "Application API", "User interface"],
    productHeading: "Building for healthcare.",
    walletHeading: ["One wallet.", "Two platforms."],
  },
  about:
    "I build responsive interfaces for complex workflows. My work spans healthcare and enterprise products, from dashboards and shift management to REST API integration, state management, and frontend performance. I also work with backend APIs, databases, and third-party services.",
  email: "imsumanthc95@gmail.com",
  emailHref: "mailto:imsumanthc95@gmail.com",
  socialLinks: [] as { label: string; href: string }[],
  education: [
    {
      degree: "Master of Computer Applications",
      school: "B.M.S. College of Engineering",
      dates: "2016–2019",
    },
    {
      degree: "Bachelor of Computer Applications",
      school: "Vasavi Jnana Peetha First Grade College",
      dates: "2013–2016",
    },
  ],
  nurseio: {
    name: "Nurseio",
    domain: "Healthcare staffing marketplace",
    summary: "Nurseio connects healthcare professionals with facilities for on-demand shifts.",
    metrics: [
      { value: "400+", label: "Active healthcare facilities" },
      { value: "3,500+", label: "Healthcare professionals" },
    ],
    areas: [
      {
        title: "Finding professionals",
        description:
          "Built location discovery using Google Maps, regional selection, and certification filters.",
      },
      {
        title: "Managing shifts",
        description:
          "Facility dashboards supported quick shift posting, shift creation, editing, and validation. Built role-based permissions for facility sub-users.",
      },
      {
        title: "Integrations and rebuild",
        description:
          "Integrated Stripe, Stream Chat, Google Maps, and Core Verify. Contributed frontend features and backend APIs to the Next.js rebuild, alongside performance and usability improvements.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "PostgreSQL",
      "AWS S3",
      "Jest",
    ],
  },
  jobs: [
    {
      company: "TMIX Info Soft Private Limited (OPC)",
      dates: "June 2023 – August 2026",
      location: "Telangana, India",
      summary:
        "Developed and maintained the Nurseio web app and contributed to its Next.js redevelopment.",
    },
    {
      company: "Healium Digital Healthcare Pvt Ltd",
      dates: "March 2021 – May 2023",
      summary:
        "Built responsive React dashboards and frontend modules for healthcare and health monitoring.",
      contributions: [
        "Integrated REST APIs and developed Laravel endpoints for healthcare workflows.",
        "Maintained existing features, debugged issues, and fixed defects.",
      ],
    },
    {
      company: "XorStack",
      dates: "February 2020 – January 2021",
      summary: "Built React interfaces for healthcare and e-commerce and developed backend APIs.",
      contributions: [
        "Developed Node.js, Flask, and Laravel APIs, including medication tracking.",
        "Automated data extraction with Selenium, BeautifulSoup, and cron. Built client sites with WordPress.",
      ],
    },
  ],
  projects,
  architecture: {
    title: "Shared wallet architecture",
    description:
      "The web and mobile wallets send requests to the same backend API, which connects to a shared database.",
    nodes: ["React / PWA", "React Native", "Backend API", "Database"],
  },
  downloads: {
    extensionNotice: "Download the ZIP for manual installation in Chrome.",
    extensionUnavailable: "The extension ZIP is not available yet.",
    extensionSteps: [
      "Download the ZIP or clone the repository when available.",
      "Extract the archive if needed.",
      "Follow the repository’s build instructions if a build is required.",
      "Open chrome://extensions/ in Google Chrome.",
      "Enable Developer mode.",
      "Select Load unpacked.",
      "Select the folder containing manifest.json.",
    ],
    mobileNotice:
      "Open the APK on your Android device and follow the installation prompts. Install only an APK from a source you trust.",
    mobileUnavailable: "The APK is not available yet.",
  },
  professionalSkills: [
    {
      title: "Frontend engineering",
      technologies: [
        "React",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive design",
        "Frontend performance",
      ],
    },
    {
      title: "State, data and forms",
      technologies: [
        "Redux",
        "Redux Toolkit",
        "RTK Query",
        "REST API integration",
        "React Hook Form",
        "Zod",
      ],
    },
    {
      title: "Backend and databases",
      technologies: ["Node.js", "Express.js", "Laravel", "Flask", "PostgreSQL", "MySQL", "Prisma"],
    },
    {
      title: "Third-party integrations",
      technologies: ["Stripe", "AWS S3", "Stream Chat", "Google Maps", "Core Verify"],
    },
    {
      title: "Testing and tooling",
      technologies: [
        "Jest",
        "Frontend testing",
        "Git",
        "GitHub",
        "Visual Studio Code",
        "Cursor",
        "Claude Code",
      ],
    },
    {
      title: "Earlier experience",
      technologies: ["Selenium", "BeautifulSoup", "Python web crawling", "Cron jobs", "WordPress"],
    },
  ],
  portfolioTools: [
    "React Native",
    "Progressive Web Apps",
    "Vite",
    "Tailwind CSS v4",
    "Motion",
    "shadcn/ui",
    "Biome",
    "Vitest",
    "React Testing Library",
    "pnpm",
  ],
};

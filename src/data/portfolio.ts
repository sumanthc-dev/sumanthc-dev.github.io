import webAnalytics from "../assets/projects/Rupee-Flow-Web/analytics.png";
import webDashboard from "../assets/projects/Rupee-Flow-Web/dashboard.png";
import webSettings from "../assets/projects/Rupee-Flow-Web/settings.png";
import webTransactions from "../assets/projects/Rupee-Flow-Web/transactions.png";
import mobileAddTransaction from "../assets/projects/Rupee-flow-app/add_transactions.jpg";
import mobileOverview from "../assets/projects/Rupee-flow-app/financial_overview.jpg";
import mobileInsights from "../assets/projects/Rupee-flow-app/insights.jpg";
import mobileLogin from "../assets/projects/Rupee-flow-app/login.jpg";
import mobileSettings from "../assets/projects/Rupee-flow-app/settings.jpg";
import extensionTab from "../assets/projects/tz_converter_extention/full_page.jpg";
import extensionPopup from "../assets/projects/tz_converter_extention/modal.jpg";

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Product {
  name: string;
  platform: string;
  description: string;
  preview: Screenshot;
  screenshots: Screenshot[];
  features?: string[];
  stack?: string[];
  download?: { label: string; href: string };
  website?: { label: string; href: string };
}

const projects: Record<"extension" | "web" | "mobile", Product> = {
  extension: {
    name: "Time Zone Converter",
    platform: "Chrome extension",
    description:
      "Compare your local time with up to six other time zones in the Chrome popup or a full browser tab.",
    preview: {
      src: extensionTab,
      alt: "Time Zone Converter in a full browser tab",
      width: 1280,
      height: 800,
    },
    screenshots: [
      { src: extensionPopup, alt: "Time Zone Converter popup", width: 1280, height: 800 },
    ],
    features: [
      "Auto-detect your home time zone and override it using an inline dropdown.",
      "Search by city, country, or IANA time zone identifier.",
      "See live seconds or pick a date and time, then return to the current time with Now.",
      "Switch between 12- and 24-hour time and light, dark, or system themes.",
      "Open a full tab for a responsive multi-column layout.",
      "Runs without network requests, tracking, or analytics.",
    ],
    download: {
      label: "Download Chrome ZIP",
      href: "https://github.com/sumanthc-dev/tz-converter/releases/download/v1.1.0/tz-converter-v1.0.0.zip",
    },
  },
  web: {
    name: "RupeeFlow Web",
    platform: "Web / Installable PWA",
    description:
      "Manage accounts, categories, budgets, transactions, and transfers in one personal finance app. Review spending with analytics and optional AI insights.",
    preview: {
      src: webDashboard,
      alt: "RupeeFlow web dashboard",
      width: 1279,
      height: 1585,
    },
    screenshots: [
      { src: webTransactions, alt: "Web transactions", width: 1279, height: 866 },
      { src: webAnalytics, alt: "Web spending analytics", width: 1279, height: 2051 },
      { src: webSettings, alt: "Web settings", width: 1279, height: 1087 },
    ],
    website: {
      label: "Visit RupeeFlow Web",
      href: "https://rupeeflow-liart.vercel.app/",
    },
    features: [
      "Install the responsive PWA from a supported browser.",
      "Finance features require a connection. The service worker provides a static offline page.",
    ],
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "PostgreSQL",
      "Prisma 7",
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "Tailwind CSS 4",
    ],
  },
  mobile: {
    name: "RupeeFlow for Android",
    platform: "Android / React Native",
    description:
      "Track transactions and review your financial overview and insights on Android. The app shares its backend API and PostgreSQL database with RupeeFlow Web.",
    preview: {
      src: mobileOverview,
      alt: "RupeeFlow financial overview on Android",
      width: 720,
      height: 1600,
    },
    screenshots: [
      { src: mobileAddTransaction, alt: "Add a transaction on Android", width: 720, height: 1600 },
      { src: mobileInsights, alt: "Android financial insights", width: 720, height: 1600 },
      { src: mobileSettings, alt: "Android settings", width: 720, height: 1600 },
      { src: mobileLogin, alt: "Android sign-in", width: 720, height: 1600 },
    ],
    download: {
      label: "Download Android APK",
      href: "https://github.com/sumanthc-dev/rupee-flow-mobile-releases/releases/download/v1.0.0/rupee-flow-release.apk",
    },
  },
};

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
    "I’m a frontend-focused engineer with 6+ years of experience building web applications with React, Next.js, and TypeScript.",
  hero: {
    poster: `${import.meta.env.BASE_URL}images/stack.webp`,
    work: "View Work",
    contact: "Get in Touch",
    scroll: "Scroll to explore",
    rotate: "Drag to rotate",
    art: "Exploded view of an interface, circuit layer and shared data foundation",
  },
  headings: {
    about: "About",
    experience: "Experience",
    projects: "Selected projects",
    skills: "Skills",
    contact: "Let’s talk.",
    education: "Education",
    tools: "Personal projects",
    guide: "Installation guide",
    screenshots: "More screenshots",
    features: "Features",
  },
  about:
    "I build responsive interfaces for complex workflows. My work spans healthcare and enterprise products, from dashboards and shift management to REST API integration, state management, and frontend performance. I also work with backend APIs, databases, and third-party services.",
  email: "imsumanthc95@gmail.com",
  emailHref: "mailto:imsumanthc95@gmail.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/sumanthc-dev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/imsumanthc/" },
  ],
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
    title: "Shared RupeeFlow architecture",
    description: "RupeeFlow Web and Android use the same backend API and PostgreSQL database.",
    nodes: ["Next.js / PWA", "React Native", "Backend API", "PostgreSQL"],
  },
  downloads: {
    extensionSteps: [
      "Download and extract the Chrome ZIP.",
      "Open chrome://extensions/ in Google Chrome.",
      "Enable Developer mode and choose Load unpacked.",
      "Select the folder containing manifest.json.",
    ],
    mobileNotice: "Open the APK on your Android device and follow the installation prompts.",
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

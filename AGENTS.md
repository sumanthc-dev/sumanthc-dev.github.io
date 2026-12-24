Portfolio

Single-page personal portfolio for Sumanth C., Software Engineer (Hero, About, Experience, Projects, Skills, Contact).

Stack

React, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, Motion, Biome, Vitest, React Testing Library, and pnpm.

Requirements

• Single page with anchor navigation and one consistent theme.
• Centralize typed content and external links in src/data/portfolio.ts.
• Use authentic product visuals and verified information.
• Never fabricate missing details; hide unavailable links and actions.
• No backend, global state, unnecessary routing, or unnecessary dependencies.

Skills

• Use $frontend-design for visual implementation and redesign.
• Use $react-best-practices for React architecture, rendering, and performance tasks.
• Load only skills relevant to the current task.

UI

• Prioritize distinctive design, visual hierarchy, responsiveness, accessibility, and reduced motion.
• Optimize images and preserve authentic product visuals.
• Avoid generic layouts, repetitive cards, and unnecessary animations.
• Review rendered UI on desktop and mobile via browser only when explicitly requested.

Engineering

• Use a root Error Boundary.
• Lazy-load noncritical images.
• Split heavy components only when justified.
• Prefer simple, maintainable solutions over premature abstractions.
• Test application behavior, not third-party internals.

Documentation Loading

Read documentation on demand. Skip unrelated files for isolated changes.
• src/data/docs/personal.md: Identity, professional summary, education, and contact links. Do not re-extract the resume PDF.
• src/data/docs/experience.md: Employment history and professional contributions.
• src/data/docs/projects.md: Featured projects, screenshots, installation steps, and project links.
• src/data/docs/skills.md: Categorized technical skills and tooling.
• src/data/portfolio.ts: Single source of rendered application content.
Keep rendered content consistent with its relevant documentation. Resolve factual conflicts before editing.

Commands

• Development: pnpm dev
• Code checks: pnpm check
• Tests: pnpm test
• Production build: pnpm build
Run relevant checks after changes. Run all checks, tests, and the production build before completing initial implementation or major changes.

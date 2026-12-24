# Sumanth C. — Portfolio

Single-page portfolio for Sumanth C., Software Engineer. It presents professional experience, selected projects, technical skills, and contact links.

Built with React, TypeScript, Vite, Tailwind CSS, Motion, and shadcn/ui. Biome checks the code, and Vitest with React Testing Library runs the tests.

## Run locally

Use Node.js 22 and pnpm. The deployment workflow uses pnpm 12.16.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local address printed by Vite.

| Command | Purpose |
| --- | --- |
| `pnpm check` | Check formatting and lint rules with Biome |
| `pnpm test` | Run the Vitest test suite |
| `pnpm build` | Type-check and create the production build in `dist/` |
| `pnpm preview` | Preview the production build locally |

## Update the portfolio

- Edit rendered text, project details, and external links in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- Keep factual content consistent with [`src/data/docs/portfolio.md`](src/data/docs/portfolio.md).
- Project screenshots are in `src/assets/projects/`; public assets such as the favicon and hero poster are in `public/`.

The site uses section anchors on one page; it does not need a router or backend.

## Deploy to GitHub Pages

The repository is named `sumanthc-dev.github.io`, so Vite uses `/` as its base path. The GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) checks, tests, builds, and deploys `dist/` on pushes to `main`. It can also be started manually from the Actions tab.

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. After a successful deployment, the site is served at `https://sumanthc-dev.github.io/`.

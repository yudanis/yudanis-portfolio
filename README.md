# Yudanis Taqwin Rohman — Personal Portfolio

A fast, minimal, dark-themed portfolio website for **Yudanis Taqwin Rohman** — Senior Backend Engineer & AI Solutions Engineer. Built as a fully static site with React, TypeScript, Vite, Tailwind CSS, and Lucide icons, and deployed to GitHub Pages.

## Highlights

- Premium, minimal dark design inspired by Linear, Vercel, and Stripe
- Fully responsive layout (mobile, tablet, desktop) with an accessible mobile navigation menu
- Sections: Hero, About, Technical Skills, Experience + Education, Featured Projects, Contact
- Subtle animations (scroll reveals, floating badges, code cursor) that respect `prefers-reduced-motion`
- Semantic HTML, skip link, keyboard-friendly navigation, ARIA labels, and visible focus states
- SEO: meta description, Open Graph, Twitter cards, JSON-LD `Person` schema, sitemap, robots.txt, and a generated 1200×630 OG image
- Self-hosted variable fonts (Inter + JetBrains Mono) — no third-party font requests
- All editable site content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts); the résumé PDF is generated from an editable HTML source (`resume/resume.html`)
- Automatic GitHub Pages deployment via GitHub Actions

## Tech Stack

| Purpose      | Technology                                   |
| ------------ | -------------------------------------------- |
| UI           | React 18 + TypeScript                        |
| Build tool   | Vite 4                                       |
| Styling      | Tailwind CSS 3                               |
| Icons        | Lucide React (+ inline GitHub/LinkedIn marks) |
| Fonts        | `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` |
| Deployment   | GitHub Actions → GitHub Pages                |

No backend, database, or runtime dependencies are required.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml              # Build + deploy to GitHub Pages
├── resume/
│   └── resume.html                 # Editable résumé source (rendered to PDF)
├── scripts/
│   └── build-resume.mjs            # Renders resume.html → public/…Resume.pdf via headless Chrome
├── public/
│   ├── favicon.svg                 # Site icon
│   ├── og-image.png                # 1200×630 social share image
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── yudanis.jpeg                # Portrait photo shown in the About card
│   └── Yudanis_Taqwin_Rohman_Resume.pdf  # Generated from resume/resume.html
├── src/
│   ├── components/
│   │   ├── About.tsx               # About + "At a glance" card
│   │   ├── BrandIcons.tsx          # GitHub / LinkedIn SVG icons
│   │   ├── Contact.tsx             # Contact panel + contact cards
│   │   ├── Experience.tsx          # Timeline + education
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx                # Intro, CTAs, code-window visual
│   │   ├── Navbar.tsx              # Fixed header, scroll spy, mobile menu
│   │   ├── Projects.tsx            # Featured project cards
│   │   ├── Reveal.tsx              # IntersectionObserver reveal wrapper
│   │   ├── Section.tsx             # Shared section shell + heading
│   │   └── Skills.tsx              # Skill category cards
│   ├── data/
│   │   └── portfolio.ts            # ← All editable site content lives here
│   ├── App.tsx
│   ├── index.css                   # Tailwind layers + base styles/utilities
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html                      # SEO / Open Graph / JSON-LD metadata
├── Yudanis_Senior_Engineer_Resume.pdf  # Original résumé input (reference only)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Run Locally

Requires **Node.js 18+** (Node 20 or 22 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Type-check
npm run typecheck

# 4. Production build (outputs to dist/)
npm run build

# 5. Preview the production build (http://localhost:4173)
npm run preview

# 6. Regenerate the résumé PDF from resume/resume.html
npm run resume:build
```

> Note: the repo was developed and tested with Node 22. If your machine defaults to an older Node version (e.g. 16), run `nvm use 22` before installing/building.

## Editing Content

Open [`src/data/portfolio.ts`](src/data/portfolio.ts). It contains:

- `profile` — name, title, intro, email, GitHub, LinkedIn, photo file name, résumé file name
- `navItems` — section navigation
- `about` — paragraphs, quick facts, engineering philosophy
- `skills` — skill categories and items
- `experiences` — roles, periods, highlights, tags
- `education` — degrees
- `projects` — name, tagline, description, tags, links, and notes
- `contact` — contact section copy
- `siteMeta` — site title/description/URL (also update `index.html` metadata)

To add a project link, set `githubUrl` and/or `demoUrl` on that project in `src/data/portfolio.ts`. When a URL is empty, the card shows the `sourceNote` / `demoNote` label instead (e.g. "Private project", "Demo on request") — so nothing implies a private project is open source.

### Updating the résumé

The served résumé is generated from [`resume/resume.html`](resume/resume.html) — edit that file (content and print CSS live together) and run:

```bash
npm run resume:build
```

This uses headless Chrome/Chromium/Edge to write `public/Yudanis_Taqwin_Rohman_Resume.pdf` (A4, one page, clickable links including the portfolio URL `https://yudanis.github.io/`). The script auto-detects Chrome on macOS, Linux, and Windows; if Chrome is in a non-standard location, set `CHROME_PATH=/path/to/chrome`. Commit the updated `resume/resume.html` **and** the regenerated PDF together. To serve the PDF under a different name, update `profile.resumeFile` in `src/data/portfolio.ts`.

To update the portrait photo, replace `public/yudanis.jpeg` with a square image (800×800 or larger works well); it is displayed as a circular portrait in the About profile card. To hide the photo, set `profile.photoFile` to an empty string — the About card then renders without it.

## Publish with GitHub Pages

### 1. Create the repository and push

This project is published as a **GitHub user site** from **https://github.com/yudanis/yudanis.github.io** (public) at **https://yudanis.github.io/** — no `/repo/` suffix in the URL.

To recreate the setup from scratch (the repo name must match `<username>.github.io`):

```bash
git init -b main
git add .
git commit -m "Initial portfolio website"
gh repo create yudanis.github.io --public --source=. --remote=origin --push
```

(Or create the repo on github.com and push manually.)

### 2. Enable GitHub Pages

1. Open the repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow from the **Actions** tab).

The workflow in `.github/workflows/deploy.yml` installs dependencies, builds the site, and deploys `dist/` to Pages. The correct Vite `base` path is computed automatically from the repository name:

- User site (repo named `<user>.github.io`) → `base` is `/` — used by this repo: `https://yudanis.github.io/`
- Project site (`https://<user>.github.io/<repo>/`) → `base` is `/<repo>/`

No manual edit to `vite.config.ts` is needed. For local builds you can override it explicitly (e.g. if you rename the repo to a project site):

```bash
BASE_PATH=/my-repo/ npm run build
```

> **Private repository note:** GitHub Pages for **private** repositories requires a paid GitHub plan (Pro, Team, or Enterprise). On the Free plan, either make the repository public (as done here) or host the same static build on a free static host (Cloudflare Pages, Netlify, Vercel) with build command `npm run build` and output directory `dist`.

### 3. Site URL metadata

The site URL is already configured as `https://yudanis.github.io/` in:

- `index.html` — `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`
- `public/robots.txt` — `Sitemap:` line
- `public/sitemap.xml` — `<loc>`
- `src/data/portfolio.ts` — `siteMeta.url`, `siteMeta.ogImage`

If you rename the repository or move to a custom domain, update those values accordingly.

If you use a **custom domain**, add a `CNAME` file to `public/` containing your domain (e.g. `yudanis.dev`) and configure the domain under **Settings → Pages → Custom domain**. Then update the URLs above to your domain.

## Connecting `gh` CLI to GitHub

`gh` is installed at `/opt/homebrew/bin/gh` and is now authenticated as **yudanis**. If you need to connect another machine:

```bash
gh auth login
```

Choose:

1. **GitHub.com**
2. **HTTPS**
3. **Authenticate Git with your GitHub credentials? → Yes**
4. **Login with a web browser** (or paste a Personal Access Token with `repo` and `workflow` scopes)

Then verify:

```bash
gh auth status
```

Pushing workflow files (`.github/workflows/*.yml`) requires the `workflow` token scope. If a push is rejected with `refusing to allow an OAuth App to create or update workflow ... without workflow scope`, grant it with:

```bash
gh auth refresh -h github.com -s workflow
```

Useful repo commands:

```bash
gh repo view yudanis/yudanis.github.io --web        # open the repo in your browser
gh run list -R yudanis/yudanis.github.io             # check deployment runs
gh run watch -R yudanis/yudanis.github.io            # follow the latest run
gh workflow run deploy.yml -R yudanis/yudanis.github.io  # manually trigger a deploy
```

## Placeholders to Replace

- **Site URL** — already set to `https://yudanis.github.io/` across `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/portfolio.ts` (`siteMeta`). Update these only if you rename the repo or add a custom domain.
- **Project links** — `githubUrl` and `demoUrl` for each project in `src/data/portfolio.ts` are intentionally empty. Add public URLs only for projects that are actually public. The current labels ("Private project", "Internal product", "Prototype", "Demo on request") avoid implying private work is open source.
- **Contact details** — taken from the résumé PDF: `yudanis.id@gmail.com`, `https://www.linkedin.com/in/yudanis-rohman`, `https://github.com/yudanis`. Update in `src/data/portfolio.ts` if anything changes.
- **Résumé** — `public/Yudanis_Taqwin_Rohman_Resume.pdf` is generated from `resume/resume.html` via `npm run resume:build`. Edit the HTML source (not the PDF) and rebuild when the résumé changes. The original provided PDF is kept at `Yudanis_Senior_Engineer_Resume.pdf` for reference.
- **Photo** — `public/yudanis.jpeg` (a copy of the provided `yudanis.jpeg`) is shown as a circular portrait in the About profile card. Replace it with a newer square portrait when available.
- **Experience dates** — Jitera is listed as "May 2024 – December 2026" per the résumé/prompt; adjust if needed.
- **Repository visibility** — the repo is currently **public** because GitHub Pages on private repos requires a paid plan. If you later upgrade to GitHub Pro, you can make the repo private again (`gh repo edit yudanis/yudanis.github.io --visibility private`) and Pages will keep working.
- **Project descriptions/tags** — project copy was derived from the résumé and the brief. Review it for accuracy before publishing, especially the tech tags on Routineo and Merchant App.
- **Contact CTA wording** — "My inbox is always open" / "I am also happy to connect on LinkedIn" — edit in `src/data/portfolio.ts` if you prefer different wording.

## License

Personal portfolio content © Yudanis Taqwin Rohman. Code may be reused as a template for your own portfolio.

Jay Navadiya Portfolio

Official developer portfolio for **Jay Navadiya**, branded as **JAY.DEV** (`https://jaynavadiya.vercel.app`).
Built with React 18, Vite, React Router DOM, Three.js / React Three Fiber / Drei, Framer Motion, and Lucide React.

## Brand Palette

- **Ice Silver:** `#DDE3E8`
- **Deep Aubergine:** `#3A0F34`
- **Marigold:** `#EAAA00`
- **Background:** Deep plum-black `#100D15`

## Features & Pages

- **Home (`/`)**: Hero section, interactive Three.js 3D orb with live shader/mode controls (`Plasma`, `Wireframe`, `Dual Core`, `Pause/Play`, distortion toggle), interactive `JAY.DEV` developer terminal, featured project cards, and quick navigation bento.
- **About (`/about`)**: Portrait placeholder, editable biography, and interactive pillar explorer (`Background`, `What I enjoy`, `Personal journey`).
- **Projects (`/projects` & `/projects/:slug`)**: Six reusable project cards with category/search filtering and dynamic case-study detail pages.
- **Experience (`/experience`)**: Filterable timeline for Education, Internships, Hackathons, and Achievements.
- **Skills (`/skills`)**: Categorized skill groups with live search filter.
- **Resume (`/resume`)**: Downloadable PDF area (switches to live download once `/public/Jay-Navadiya-Resume.pdf` is added) and print-friendly summary.
- **Contact (`/contact`)**: Accessible form validation, Formspree integration via `VITE_FORMSPREE_ENDPOINT`, honeypot spam protection, and clear delivery-status indicator.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Keyboard-driven quick navigation across all pages, projects, and actions.
- **404 Page (`*`)**: Custom not-found route with `noindex, follow` directive and recovery links.

## Requirements

- Node.js 20 LTS (recommended)
- npm 10+

## Installation & Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` outputs the production bundle to `dist/`.

## Project Structure

```text
jay-navadiya-portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── CommandPalette.jsx
│   │   ├── DevTerminal.jsx
│   │   ├── Interactions.jsx
│   │   ├── Orb.jsx
│   │   ├── PageBits.jsx
│   │   ├── SEO.jsx
│   │   └── SiteLayout.jsx
│   ├── data/
│   │   └── portfolioData.js      # Centralized editable content
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Content Customization

All personal copy, project slots, timeline entries, skills, and social links live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Email & Availability**: Update `SITE_CONFIG.email` (replace `ADD_YOUR_EMAIL`) and `SITE_CONFIG.availabilityText`.
2. **About**: Update `ABOUT_DATA` and replace the portrait placeholder in `src/pages/About.jsx` with your photo in `public/`.
3. **Projects**: Fill in the 6 entries in `PROJECTS_DATA` (`title`, `category`, `summary`, `description`, `role`, `year`, `technologies`, `highlights`, `image`, `githubUrl`, `liveUrl`).
4. **Experience**: Update `EXPERIENCE_TIMELINE` and `EXPERIENCE_CARDS` with real education, internships, hackathons, and achievements.
5. **Skills**: Update `SKILL_GROUPS` with your actual stack.
6. **Resume PDF**: Place your PDF at `public/Jay-Navadiya-Resume.pdf` and set `SITE_CONFIG.resumeAvailable = true` in `src/data/portfolioData.js`.

## Contact Form Configuration (Formspree)

The contact form uses Formspree so no private API keys are exposed in the frontend:

1. Create a free form at [formspree.io](https://formspree.io) and copy your endpoint URL (e.g. `https://formspree.io/f/yourFormId`).
2. Copy `.env.example` to `.env` locally:
   ```bash
   cp .env.example .env
   ```
3. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId` in `.env` (and in Vercel Project → Settings → Environment Variables).
4. Until `VITE_FORMSPREE_ENDPOINT` is set, the form displays a clear configuration notice and will not pretend to send messages.

## SEO Setup

- Route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and Twitter tags are managed in `src/components/SEO.jsx` and `index.html`.
- `Person` JSON-LD structured data is embedded in `index.html`.
- `public/robots.txt` allows crawling and points to `https://jaynavadiya.vercel.app/sitemap.xml`.
- `public/sitemap.xml` lists all 7 main pages and the 6 project detail routes.
- Unknown routes (`404`) automatically set `noindex, follow` so they are not indexed.
- You can optionally replace `public/og-image.svg` with a `1200x630` PNG/JPG (`public/og-image.jpg`) and update `index.html`.

## GitHub Workflow

```bash
git init
git add .
git commit -m "chore: complete JAY.DEV portfolio v1"
git branch -M main
git remote add origin https://github.com/jaynavadiya07/<your-repo-name>.git
git push -u origin main
```

## Vercel Deployment & Custom Domain (`jaynavadiya.com`)

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Verify build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add `VITE_FORMSPREE_ENDPOINT` under **Project → Settings → Environment Variables** (if using Formspree).
5. `vercel.json` is pre-configured with SPA rewrites (`/(.*) -> /index.html`) so direct visits and refreshes on nested routes never 404, plus asset caching and security headers.
6. **Custom Domain Setup**:
   - Go to **Project → Settings → Domains** in Vercel.
   - Add `jaynavadiya.com` and `www.jaynavadiya.com`.
   - At your domain registrar, configure the exact DNS records shown by Vercel (typically an `A` record for `@` pointing to Vercel's IP and a `CNAME` record for `www` pointing to `cname.vercel-dns.com`).
   - Set `jaynavadiya.com` as the primary domain and redirect `www.jaynavadiya.com` to `jaynavadiya.com` (Vercel provisions HTTPS/TLS automatically).

## Google Search Console Setup

1. Once `https://jaynavadiya.vercel.app` is live over HTTPS, open [Google Search Console](https://search.google.com/search-console).
2. Add a **URL prefix** property for `https://jaynavadiya.vercel.app/`.
3. Verify ownership using the HTML `<meta name="google-site-verification" ...>` tag already included in `index.html`.
4. Open **Sitemaps** and submit `https://jaynavadiya.vercel.app/sitemap.xml`.
5. Use **URL Inspection** to request indexing for `https://jaynavadiya.vercel.app/` and key pages.

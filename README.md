# Dharshini S. — Portfolio

Personal portfolio built with **Vite + React**, and hand-written CSS. A full-colour, panel-based design: palette in `src/styles/tokens.css`, colour surfaces (`p-*` classes) in `src/styles/base.css`. Skills are a 3D stack of slabs (`src/components/Skills.jsx`), projects a filterable grid of cards (`src/components/ProjectBoard.jsx`), and prizes and certificates a 3D disc (`src/components/Awards.jsx`).

Visitors who prefer reduced motion get a fully readable static version automatically.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Edit your content

Everything personal lives in **`src/data/portfolio.js`**: profile, timeline, skills, projects, experience, workshops, education, languages, certifications, courses, achievements and contact settings. You never need to touch a component to update the site.

| Task | What to change in `src/data/portfolio.js` |
|---|---|
| Update the About timeline | Edit the entries in `milestones` |
| Add a project | Append an object to `projects` |
| Add project links | Fill `links.demo` / `links.github`. Icons appear beside the title only when a URL is set |
| Add a certificate | Add an entry to `certifications`. `date`, `validUntil` and `url` (adds a Verify link) are optional |
| Add a course | Push `{ name, provider }` into `courses`. It joins the certificates automatically |
| Add an achievement | Push into `achievements` with a `type` (`hackathon`, `competition`, `security`, `milestone`, `leadership`) |
| Update resume | Replace `public/Dharshini_Sivakumar_Resume.pdf` (keep the name, or update `profile.resume`) |

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages at https://dharshini-31.github.io/Portfolio/ (`.github/workflows/deploy.yml`). The repository needs Settings → Pages → Source set to **GitHub Actions**.

If the repository is renamed or the site moves to another host, change `base` in `vite.config.js` (`/` for a site at the root of a domain) and `og:url` in `index.html`.

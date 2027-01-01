# rizal — Astro.js Portfolio

Portfolio & digital marketing site for Rizal, built with Astro (static output), deployed on Vercel at `https://rizalfreelance.vercel.app/`.

## Project Structure

```text
rizal/
|-- public/                   # Static files served from the site root
|   |-- favicon.ico
|   |-- favicon.svg
|   |-- googlef828c6e19588a530.html   # Google Search Console verification
|   `-- sitemap.xml
|-- src/
|   |-- components/
|   |   |-- about/            # About page sections
|   |   |-- blog/             # Blog page sections
|   |   |-- contact/          # Contact page sections
|   |   |-- homepage/         # Homepage sections & enhancements
|   |   |-- my-workflow/      # My Workflow main & category detail components
|   |   |-- portfolio/        # Portfolio page sections
|   |   |-- services/         # Services page sections
|   |   `-- shared/           # Components reused across pages
|   |-- data/
|   |   `-- workflowCategories.ts      # 6 marketing categories (single source)
|   |-- layouts/
|   |   `-- BaseLayout.astro           # Global HTML head, tokens & base styles
|   `-- pages/
|       |-- index.astro                # /
|       |-- about.astro
|       |-- services.astro
|       |-- portfolio.astro
|       |-- blog.astro
|       |-- contact.astro
|       `-- my-workflow/
|           |-- index.astro                    # /my-workflow/
|           |-- performance-marketing.astro    # /my-workflow/performance-marketing/
|           `-- [category].astro               # 5 static category detail routes
|-- AGENTS.md
|-- astro.config.mjs
|-- package-lock.json
|-- package.json
|-- tsconfig.json
`-- vercel.json
```

## Conventions

- **Page-specific components** go in `src/components/<page>/`; shared components in `src/components/shared/`.
- **Workflow categories** are defined once in `src/data/workflowCategories.ts` and consumed by the homepage My Workflow section, the `/my-workflow/` page, and category detail pages.
- **Routes** are `.astro` files under `src/pages/`. Add new static category routes via `workflowCategories.ts` (`slug` + `skillNotes` + `approach`).
- **Static assets** referenced by URL path go in `public/`.
- **Colors & typography**: emerald palette tokens defined in `src/layouts/BaseLayout.astro`.

## Commands

- `npm run dev` — Start local dev server
- `npm run build` — Build for production
- `npm run preview` — Preview production build

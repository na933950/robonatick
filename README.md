# RoboNatick

The public website for RoboNatick, Natick High School’s student FIRST Tech Challenge (FTC)
robotics program in Natick, Massachusetts. The site is a responsive, single-page React application
with anchored sections and optional public, read-only Google Sheets content feeds.

## Set up locally

Use a current Node.js LTS release and npm.

```sh
npm ci
npm run dev
```

To connect published CSV feeds, copy `.env.example` to `.env.local` and add the public CSV URLs.
Without configured feeds, the site uses its locally maintained seed content. The newsletter link
and QR code point to the supplied signup form.

## Commands

| Command                                | Purpose                                                              |
| -------------------------------------- | -------------------------------------------------------------------- |
| `npm run dev`                          | Start the Vite development server                                    |
| `npm run build`                        | Run TypeScript project checks and create the static production build |
| `npm run build -- --mode github-pages` | Build with the `/robonatick/` GitHub Pages base path                 |
| `npm run preview`                      | Preview the production build locally                                 |
| `npm run lint`                         | Run ESLint                                                           |
| `npm run typecheck`                    | Run strict TypeScript checks without building                        |
| `npm test`                             | Run the Vitest suite once                                            |
| `npm run test -- src/data/csv.test.ts` | Run one test file                                                    |
| `npm run format`                       | Format application code and maintained documentation                 |
| `npm run format:check`                 | Check formatting without writing files                               |

## Site structure

- `src/App.tsx` is the page composition: it loads content through `src/data/useSiteContent.ts` and
  renders the shared layout and page sections.
- `src/sections/` contains the six anchored areas: Home, About, Teams, Community, Involved, and
  Contact.
- `src/components/layout/` contains the site header and footer. Shared UI components live in
  `src/components/`; robot rendering is in `HeroRobot.tsx`, with its motion planning in
  `robotMotion.ts`.
- `src/app/navigation.ts` is the shared source for header and footer anchor links.
- `src/data/` owns `SiteContent` types, local seed content, CSV parsing and validation, and feed
  loading. Sections consume normalized `SiteContent`, not raw spreadsheet rows.
- `src/index.css` contains global design tokens, layout, and responsive styles.
- `index.html` holds the document title, descriptions, canonical URL, social preview metadata, and
  structured organization information. `public/sitemap.xml` lists the canonical single-page URL.
- `assets/` keeps supplied originals. Selected website images are served from `public/images/`;
  preserve originals when replacing display assets.
- `docs/google-sheets.md` documents the published spreadsheet schema and workflow.

## Dependencies

Runtime dependencies:

- React and React DOM 19 for the user interface.
- `lucide-react` for interface icons.

Build and development dependencies:

- Vite with the React and Tailwind CSS v4 plugins for development and static builds.
- TypeScript for strict type checking.
- ESLint and Prettier for linting and formatting.
- Vitest, jsdom, and Testing Library for automated tests.

## Content, publishing, and privacy

The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the static site to GitHub
Pages when changes are pushed to `main`. The configured public site URL is
`https://na933950.github.io/robonatick/`.

Google Sheets feeds are public when published, regardless of editor permissions. A configured feed
is canonical for its content type; only explicitly published rows appear. If a feed cannot be
loaded or parsed, local seed content remains visible and the page displays a warning. Upcoming
events require a valid future date. The integration uses browser `GET` requests only and does not
write to Sheets.

Publish only information approved for the public website. Never publish credentials, private
student contact details, or internal notes. Confirm event dates, current supporters, and other
time-sensitive facts before publishing them.

## Search visibility

The page includes a descriptive title and summary, a canonical URL, Open Graph and X/Twitter
preview metadata, `EducationalOrganization` JSON-LD, and a sitemap. The homepage is the only
indexable page; section anchors such as `#teams` are navigation points, not separate search URLs.
When changing the deployed domain, update the canonical, social image URLs, sitemap, and this
README together.

After deployment, verify the canonical page and sitemap in Google Search Console and inspect the
homepage with its URL Inspection tool. A sitemap can help discovery but does not guarantee
crawling or indexing. Search visibility also depends on useful, accurate page content and links
from relevant sites.

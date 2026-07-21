# Phoenix Engineers — Website Redesign

React + Vite + Tailwind CSS implementation scaffold, structured from the
approved PRD and the Claude Design handoff prototypes
(`Phoenix Homepage.dc.html`, `Phoenix Inner Pages.dc.html`).

## Getting started

```bash
npm install
npm run dev
```

## Structure

- `src/pages/` — one file per route (see `src/router/routes.jsx`). Each page
  composes section components from `src/components/<page>/`.
- `src/components/layout/` — Navbar, Footer, top utility bar — shared on every page.
- `src/components/ui/` — small reusable primitives (Button, Badge, Card variants,
  Accordion, StatCounter, LogoMarquee, CTABand) used across multiple pages.
- `src/components/home/`, `about/`, `services/`, `products/`, `projectsPage/`,
  `clients/`, `contact/` — section components specific to one page, in the exact
  top-to-bottom order they appear in the prototype (see PRD §5 / §6).
- `src/data/` — content modelled as data (products, projects, testimonials, FAQ,
  services, industries, clients) so it can move to a CMS later without touching
  markup — see PRD §10.3.
- `tailwind.config.js` — design tokens (color, type) pulled directly from the
  prototype's CSS — see PRD §4.

## Routing map

| Route          | Page component      |
|----------------|----------------------|
| `/`            | `pages/Home.jsx`      |
| `/about`       | `pages/About.jsx`     |
| `/services`    | `pages/Services.jsx`  |
| `/products`    | `pages/Products.jsx`  |
| `/products/:slug` | `pages/ProductDetail.jsx` |
| `/projects`    | `pages/Projects.jsx`  |
| `/clients`     | `pages/Clients.jsx`   |
| `/contact`     | `pages/Contact.jsx`   |
| `*`            | `pages/NotFound.jsx`  |

## Open items (see PRD §14)

- Confirm quote-form submission endpoint.
- Replace placeholder copy/images with final assets.
- Confirm CMS requirement for `src/data/*`.

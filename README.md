# Unigrow Garden Shop & Landscapes

Modern, responsive multi-page website and enquiry platform for **Unigrow Garden Shop & Landscapes** ([unigrowlandscapes.com](https://unigrowlandscapes.com/)), built with React, Vite, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Framer Motion, and an Express.js API backend.

## Features

- **Cinematic Botanical Hero & Scroll Story**: Pinned GSAP ScrollTrigger camera sequence transitioning through genuine Unigrow landscaping photography with layered botanical leaves and interactive garden hotspots.
- **Multi-Page Experience**:
  - **Home** (`/`) — 12 structured sections covering Company Story, Rooted Services, Featured Projects, Why Choose Unigrow, Verified Statistics (`1,200+` clients, `1,350+` projects), 10 Product Categories, 4-Step Process, Team, Verified Testimonials, and Contact CTA.
  - **About Us** (`/about`) — 2013 Agile India Exports origin, 2018 Aginex Business Ventures Pvt Ltd evolution, Founder's Message (`Dr. P. Vimalanathan`), Vision, Mission, Core Values, Milestones, and Teams.
  - **Services** (`/services` & `/services/:slug`) — Dedicated pages for Gardening Services, Landscape Design Services, Fountain Installations, Irrigation System Setup, Garden Maintenance Services (AMC), and Professional Design Services.
  - **Products Catalogue** (`/products` & `/products/:slug`) — Category filtering, search, multi-image galleries, and direct enquiry / WhatsApp integration across all 10 product lines.
  - **Projects Gallery** (`/projects`) — 8 category filters, masonry grid, fullscreen lightbox, and an interactive **2D Blueprint vs. 3D Visualization** comparison slider.
  - **Our Team** (`/team`) & **Knowledge Centre / Blog** (`/blog`).
  - **Contact & Enquiry System** (`/contact`) — Validated form backed by Express (`POST /api/enquiries`), click-to-call, WhatsApp integration, and Google Maps embeds for Coimbatore and Dharmapuri offices.

## Local Development

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173` (proxies `/api` to Express on port `3001`)
- Production build & serve:

```bash
npm run build
npm start
```

Copy `.env.example` to `.env` to optionally enable SMTP email alerts (`nodemailer`) or Supabase persistence for enquiries.

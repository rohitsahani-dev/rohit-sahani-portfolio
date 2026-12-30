# Rohit Sahani — Personal Portfolio

A completely rebuilt dark-editorial personal portfolio built using **only HTML5, CSS3, and Vanilla JavaScript**.

## Tech Stack
- **HTML5** (semantic landmarks, accessible modals, skip link)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive breakpoints, compositor-only scroll animations)
- **Vanilla JavaScript** (project filtering, detail modal, active section scroll-spy, mobile drawer, contact form validation & direct `mailto:` / Gmail dispatch)

Zero frontend frameworks (no React, Next.js, Vue, Angular, Tailwind, or Bootstrap).

## Project Structure
```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── projects-data.js
│   └── script.js
├── assets/
│   ├── Rohit-Sahani-CV.pdf
│   ├── images/
│   │   ├── hero-glass-cube.webp
│   │   ├── edu-glass-structure.webp
│   │   ├── contact-glass-node.webp
│   │   ├── rohit-portrait.webp
│   │   ├── project-estatex.webp
│   │   ├── project-tastora.webp
│   │   ├── project-campus-ai.webp
│   │   ├── project-alpin.webp
│   │   ├── project-koseli.webp
│   │   ├── project-tokentrim.webp
│   │   └── project-studenthub.webp
│   └── icons/
│       ├── favicon.svg
│       ├── favicon.png
│       └── logo-mark.svg
└── README.md
```

## Sections Included
1. **01 / Home** — Editorial hero with glass cube visual, primary `EXPLORE MY WORK` action, and `DOWNLOAD CV` button.
2. **02 / About Me** — Grayscale portrait, bio, verified focus areas, principles bar, and `VIEW / DOWNLOAD MY CV` link.
3. **03 / Selected Work** — 3 prominently featured flagship projects (`EstateX`, `TASTORA`, `CAMPUS AI`) plus a keyboard-accessible filterable archive (`More (4)`, `All (7)`, `Live Web (6)`, `Open Source (3)`, `AI & Systems (3)`) and dedicated hash-routed **Case Study views** (`#case-study/<id>`).
4. **04 / Technical Skills** — Categorized into Frontend, Backend & AI, Databases, and Tools & Practice with zero percentage bars and explicit `ACTIVE` / `LEARNING` labels.
5. **05 / Education** — Biratnagar International College (BIC), Bachelor's in Information Technology (BIT), currently pursuing.
6. **06 / Contact** — Copyable email, availability, GitHub & LinkedIn links, validated contact form with direct Gmail / mail client dispatch.
7. **07 / Footer** — Navigation index, connect links, CV download, copyright, and back-to-top button.

## Deployment
This static site deploys directly with zero build step on **GitHub Pages** or **Vercel**.
- Local preview: `npm run dev` (serves on `http://localhost:3000`)
- Static output copy: `npm run build` (copies clean static files into `dist/`)
- JS syntax check: `npm run lint` (`node --check js/projects-data.js && node --check js/script.js`)

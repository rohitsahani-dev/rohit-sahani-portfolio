/* ══════════════════════════════════════════════════════════════════════
   VERIFIED PROJECT, AI SYSTEM & CASE STUDY DATA
   Every URL, stack item, and feature is sourced strictly from Rohit
   Sahani's public GitHub repositories, live deployments, CV, or
   uploaded project screenshots. Unverified or pending details are
   explicitly flagged rather than fabricated.
   ══════════════════════════════════════════════════════════════════════ */

(function (global) {
  'use strict';

  const PROJECTS = [
    {
      id: 'estatex',
      number: '01',
      name: 'ESTATEX',
      tagline: 'Architectural Real Estate Platform',
      category: 'WEB / REAL ESTATE',
      featured: true,
      aiSystem: false,
      filterGroups: ['featured', 'live'],
      status: 'Live Deployment',
      summary:
        'An architectural real estate discovery platform showcasing freehold villas across Lalitpur and Kathmandu with USD/NPR dual-currency toggle, map explorer, and comparison matrix.',
      problem:
        'Property buyers exploring high-value residences across Nepal often lack clean side-by-side comparisons, dual-currency pricing clarity, and map-integrated neighborhood context.',
      contribution:
        'Frontend & deployment verified on live Vercel app; source repository is not publicly listed on GitHub.',
      tech: ['Web Frontend', 'Stadia Maps', 'Valhalla Routing', 'USD/NPR Toggle', 'Vercel'],
      liveUrl: 'https://estatex-x.vercel.app/',
      githubUrl: null,
      image: './assets/images/project-estatex.webp',
      imageWidth: 1280,
      imageHeight: 720,
      alt: 'EstateX architectural real estate platform screenshot showing Jhamsikhel villa listing, USD/NPR toggle, and comparison matrix bar',
      caseStudy: {
        overview:
          'EstateX presents curated freehold residential properties across Kathmandu, Lalitpur, and Pokhara in an editorial layout featuring a map explorer, property comparison matrix, shortlist tracking, and instant USD/NPR currency switching.',
        problemDetail:
          'Standard real estate listing sites often bury key architectural context and force international or diaspora buyers to manually convert prices and track shortlisted villas across browser tabs.',
        objectives: [
          'Present high-value residential listings with clear architectural context and location coordinates.',
          'Provide instant dual-currency pricing clarity in both USD ($) and NPR (रू).',
          'Allow prospective buyers to shortlist and compare multiple properties side by side.',
        ],
        solutionDetail:
          'Combines residence discovery cards with a persistent bottom comparison matrix (up to 4 properties), header shortlist badge, USD/NPR toggle, and Stadia Maps / Valhalla routing metadata right inside the browsing workflow.',
        features: [
          'Editorial property showcase with interior plate callouts and location coordinates.',
          'Live USD ($) / NPR (रू) dual-currency switcher in the header.',
          'Persistent property comparison matrix supporting up to 4 selected properties.',
          'Dedicated navigation for Discover, Properties, Map Explorer, Developments, Client Portal, and Consultation scheduling.',
          'Stadia Maps live geospatial navigation and Valhalla street routing referenced in live site metadata.',
        ],
        techDecisions: [
          'Details not yet documented — the EstateX source repository is not currently public on GitHub.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Discovery UI', detail: 'Featured residence showcase, location/type/budget search filters' },
          { stage: '02', title: 'Currency & State', detail: 'Live USD/NPR display toggle, Shortlist counter, 2/4 Compare selector' },
          { stage: '03', title: 'Geospatial Metadata', detail: 'Stadia Maps navigation and Valhalla street routing integration' },
          { stage: '04', title: 'Vercel Hosting', detail: 'Live deployment reachable at estatex-x.vercel.app' },
        ],
        challenges: [
          'Source repository is not public — specific implementation challenges are pending developer notes.',
        ],
        lessons: [
          'Pending developer reflection — can be added once Rohit shares source repo notes.',
        ],
        missingInfo:
          'Public GitHub repository URL, exact build framework/backend stack, and development challenge notes are not available in public repos yet.',
      },
    },
    {
      id: 'tastora',
      number: '02',
      name: 'TASTORA',
      tagline: 'Restaurant & Artisanal Food Commerce',
      category: 'WEB / COMMERCE',
      featured: true,
      aiSystem: false,
      filterGroups: ['featured', 'live'],
      status: 'Live Deployment',
      summary:
        'A conservatory restaurant and artisanal food market web experience featuring an interactive hearth dish spotlight, numbered ingredient provenance pins, menu exploration, and reservation flows.',
      problem:
        'Restaurant websites often display static PDF menus that fail to communicate dish preparation, ingredient provenance, or let guests seamlessly move between dining reservations and pantry orders.',
      contribution:
        'Frontend & deployment verified on live Vercel app; source repository is not publicly listed on GitHub.',
      tech: ['Web Frontend', 'Interactive UI', 'Commerce Cart', 'Responsive Design', 'Vercel'],
      liveUrl: 'https://tastora-beta.vercel.app/',
      githubUrl: null,
      image: './assets/images/project-tastora.webp',
      imageWidth: 1280,
      imageHeight: 720,
      alt: 'TASTORA restaurant homepage screenshot showing interactive numbered ingredient pins on Prime Cast-Iron Herb Ribeye',
      caseStudy: {
        overview:
          'TASTORA blends wood-fired restaurant hospitality with an artisanal food market storefront, letting guests inspect signature dishes interactively, switch featured plates, order directly to their bag, or navigate to reservations.',
        problemDetail:
          'Static menus and generic templates rarely give diners rich context about ingredients or combine table bookings with takeaway/pantry ordering in a single cohesive interface.',
        objectives: [
          'Replace static menu reading with an interactive dish spotlight highlighting key ingredients.',
          'Unite dining reservations, menu browsing, and artisanal market ordering in one navigation flow.',
          'Maintain a refined dark editorial atmosphere that supports high-contrast food photography.',
        ],
        solutionDetail:
          'Features a live hearth spotlight card with selectable dishes (Prime Cast-Iron Herb Ribeye, Prosciutto & Pugliese Burrata, Calabrian Chili & Basil Tagliolini) and numbered interactive pins explaining provenance alongside direct Order Dish and Bag controls.',
        features: [
          'Interactive Live Hearth Spotlight with selectable featured dishes.',
          'Numbered provenance pins (01, 02, 03) overlaid directly on dish photography.',
          'Combined restaurant and artisanal market navigation (Home, Menu, Market, Experience, Reservation).',
          'Header shopping bag counter with direct Order Dish action.',
          'Dark botanical conservatory palette matching editorial food photography.',
        ],
        techDecisions: [
          'Details not yet documented — the TASTORA source repository is not currently public on GitHub.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Navigation Shell', detail: 'Home, Menu, Market, Experience, Reservation, live Bag badge' },
          { stage: '02', title: 'Dish Spotlight', detail: 'Selector tabs switching dish media, tasting notes, and pricing' },
          { stage: '03', title: 'Provenance Pins', detail: 'Interactive pin overlays highlighting key preparation details' },
          { stage: '04', title: 'Vercel Hosting', detail: 'Live deployment reachable at tastora-beta.vercel.app' },
        ],
        challenges: [
          'Source repository is not public — specific implementation challenges are pending developer notes.',
        ],
        lessons: [
          'Pending developer reflection — can be added once Rohit shares source repo notes.',
        ],
        missingInfo:
          'Public GitHub repository URL, exact framework/backend stack, and development challenge notes are not available in public repos yet.',
      },
    },
    {
      id: 'alpin',
      number: '03',
      name: 'ALPIN WRITER',
      tagline: 'Precision Machined Pen Storefront',
      category: 'WEB / PRODUCT',
      featured: true,
      aiSystem: false,
      filterGroups: ['featured', 'live'],
      status: 'Live Deployment',
      summary:
        'A precision-machined 316L stainless steel pen storefront featuring live finish switching (Alpine Sage, Basalt Black, Glacier Silver), a drafting lab link, specs, and order tracking.',
      problem:
        'Single-product hardware brands need clean interactive presentation to let buyers inspect material finishes and test specs before configuring an order.',
      contribution:
        'Frontend & deployment verified on live Vercel app; source repository is not publicly listed on GitHub.',
      tech: ['Web Frontend', 'Finish Switcher UI', 'Theme Toggle', 'Responsive Design', 'Vercel'],
      liveUrl: 'https://alpin-writer.vercel.app/',
      githubUrl: null,
      image: './assets/images/project-alpin.webp',
      imageWidth: 1280,
      imageHeight: 719,
      alt: 'ALPIN Writer product storefront screenshot showing Alpine Sage stainless steel pen finish selector',
      caseStudy: {
        overview:
          'ALPIN Writer (ALPIN Writing Co.) showcases the ALPIN 01 CNC-machined 316L stainless steel pen in a minimalist light topographic layout with finish selection, configurator entry, drafting lab navigation, and order tracking.',
        problemDetail:
          'Product pages crowded with excessive copy hide physical craft details and make comparing finishes difficult.',
        objectives: [
          'Keep focus squarely on the machined hardware silhouette and surface finishes.',
          'Allow instant visual comparison across Alpine Sage, Basalt Black, and Glacier Silver.',
          'Provide direct paths to product specs, configurator, drafting lab, and order tracking.',
        ],
        solutionDetail:
          'Uses generous whitespace, a crisp finish selector, dedicated Configure and Test in Drafting Lab CTAs, and header navigation for Showcase, All-Weather, Drafting Lab, Specs, and Track Order.',
        features: [
          'Interactive finish selector switching between Alpine Sage, Basalt Black, and Glacier Silver.',
          'Dedicated sections for Showcase, All-Weather, Drafting Lab, Specs, and Track Order.',
          'Primary configurator call-to-action paired with Drafting Lab entry.',
          'Header dark/light theme toggle button and live bag counter.',
        ],
        techDecisions: [
          'Details not yet documented — the ALPIN Writer source repository is not currently public on GitHub.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Minimal Top Bar', detail: 'Brand mark, 5 product nav links, theme toggle, bag counter' },
          { stage: '02', title: 'Hero Product Stage', detail: 'Topographic backdrop, spec caption, primary/secondary actions' },
          { stage: '03', title: 'Finish Switcher', detail: 'Color swatch control updating active pen finish presentation' },
          { stage: '04', title: 'Vercel Hosting', detail: 'Live deployment reachable at alpin-writer.vercel.app' },
        ],
        challenges: [
          'Source repository is not public — specific implementation challenges are pending developer notes.',
        ],
        lessons: [
          'Pending developer reflection — can be added once Rohit shares source repo notes.',
        ],
        missingInfo:
          'Public GitHub repository URL, exact framework stack, and development challenge notes are not available in public repos yet.',
      },
    },
    {
      id: 'koseli',
      number: '04',
      name: 'KOSÉLI',
      tagline: 'Contemporary Fashion Storefront (Kosell)',
      category: 'WEB / FASHION',
      featured: true,
      aiSystem: false,
      filterGroups: ['featured', 'live'],
      status: 'Live Deployment',
      summary:
        'A contemporary fashion storefront and editorial lookbook (deployed at kosell-eosin.vercel.app) featuring seasonal collections, search, wishlist curation, account entry, and shopping bag controls.',
      problem:
        'Fashion storefronts need editorial visual hierarchy without sacrificing fast access to category browsing, search, wishlist, and checkout utilities.',
      contribution:
        'Frontend & deployment verified on live Vercel app; source repository is not publicly listed on GitHub.',
      tech: ['Web Frontend', 'Editorial Grid', 'Storefront UX', 'Responsive Design', 'Vercel'],
      liveUrl: 'https://kosell-eosin.vercel.app/',
      githubUrl: null,
      image: './assets/images/project-koseli.webp',
      imageWidth: 1280,
      imageHeight: 720,
      alt: 'KOSÉLI (Kosell) fashion storefront screenshot displaying editorial lookbook hero and centered serif brand navigation',
      caseStudy: {
        overview:
          'KOSÉLI (Kosell) pairs centered luxury editorial typography with full-bleed campaign photography and clear storefront navigation across New Arrivals, Women, Men, Collections, Lookbook, and About.',
        problemDetail:
          'E-commerce templates often bury campaign storytelling beneath cluttered banners, weakening brand identity on first load.',
        objectives: [
          'Deliver a refined editorial campaign arrival without burying core shopping utilities.',
          'Organize seasonal browsing cleanly across New Arrivals, Women, Men, Collections, and Lookbook.',
          'Provide fast icon-level access to search, wishlist, account, and bag controls.',
        ],
        solutionDetail:
          'Balances an understated announcement bar and symmetrical 3-zone header (categories, centered wordmark, search/wishlist/account/bag icons) with a full-bleed hero campaign and clear dual CTAs.',
        features: [
          'Symmetrical editorial header with New Arrivals, Women, Men, Collections, Lookbook, and About navigation.',
          'Dedicated search, wishlist, account, and shopping bag icon controls.',
          'Announcement bar for shipping notice and sign-up entry.',
          'Full-bleed campaign hero with Explore Collection and Discover the Brand actions.',
        ],
        techDecisions: [
          'Details not yet documented — the Kosell / KOSÉLI source repository is not currently public on GitHub.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Top Utility Bar', detail: 'Shipping announcement + account sign-up link' },
          { stage: '02', title: '3-Zone Header', detail: 'Category nav, centered KOSÉLI wordmark, storefront icon utilities' },
          { stage: '03', title: 'Campaign Stage', detail: 'Editorial serif display headline, lead copy, primary/secondary actions' },
          { stage: '04', title: 'Vercel Hosting', detail: 'Live deployment reachable at kosell-eosin.vercel.app' },
        ],
        challenges: [
          'Source repository is not public — specific implementation challenges are pending developer notes.',
        ],
        lessons: [
          'Pending developer reflection — can be added once Rohit shares source repo notes.',
        ],
        missingInfo:
          'Public GitHub repository URL, exact framework stack, and development challenge notes are not available in public repos yet.',
      },
    },
    {
      id: 'campus-ai',
      number: '05',
      name: 'CAMPUS AI',
      tagline: 'AI-Powered Education Platform',
      category: 'AI / EDUCATION',
      featured: false,
      aiSystem: true,
      filterGroups: ['live', 'opensource', 'ai'],
      status: 'Live Deployment & Open Source',
      summary:
        'A multi-institution education management platform uniting grounded AI admissions assistance, institutional document search, student inquiry CRM, automated workflows, and analytics.',
      problem:
        'Colleges and admissions teams often juggle disconnected tools for answering applicant questions, searching admission handbooks, tracking inquiries, and monitoring conversion funnels.',
      contribution:
        'Full-stack project owner — deployed live portal frontend on Vercel and maintained TypeScript codebase (src/, server/, migrations/) on GitHub.',
      tech: ['TypeScript', 'React', 'Vite', 'RAG Workflow', 'Server API', 'SQL Migrations'],
      liveUrl: 'https://campus-ai-portal.vercel.app/',
      githubUrl: 'https://github.com/rohitsahani-dev/CampusAi',
      image: './assets/images/project-campus-ai.webp',
      imageWidth: 1280,
      imageHeight: 800,
      alt: 'CAMPUS AI portal screenshot showing the Biratnagar International College overview mockup, Campus AI Assistant, and admissions RAG interface',
      caseStudy: {
        overview:
          'CAMPUS AI brings admissions, student communication, institutional knowledge, and AI-assisted workflows into one platform. The live portal presents the product overview, interactive widget entry, workflow steps, institutional pricing tiers, FAQ, and walkthrough request form.',
        problemDetail:
          'Prospective students frequently wait for manual responses about admission requirements, fees, and documents, while institutions risk inconsistent answers when information lives across static PDFs and separate inquiry trackers.',
        objectives: [
          'Ground AI admissions answers strictly in approved institutional handbooks and documents.',
          'Bring document search, inquiry tracking, and applicant reminders into a single platform.',
          'Support multi-institution workspaces with an embeddable student-facing widget.',
        ],
        solutionDetail:
          'Combines document-grounded retrieval-augmented generation (RAG) with source and page citations, semantic document search, a student inquiry CRM, automated lead workflows, and an embeddable student chat widget designed for multi-campus isolation.',
        features: [
          'AI Admissions Assistant designed to answer student queries using institution-approved documents with source and page citations.',
          'Intelligent Document Search for indexing admission PDFs, fee tables, handbooks, and academic calendars.',
          'Student Inquiry CRM and automated workflows for tracking applicants and triggering document reminders.',
          'Multi-institution positioning with isolated workspace architecture and embeddable student chat widget.',
          'Live portal sections for Product, Solutions (3-step workflow), Pricing tiers, FAQ, dark/light theme toggle, and institutional demo request form.',
        ],
        techDecisions: [
          'TypeScript full-stack structure confirmed by the public GitHub repository (server.ts, server/, src/, migrations/, data/, vite.config.ts).',
          'Retrieval-augmented generation (RAG) workflow referenced on the live site to ground answers in uploaded institutional documents.',
          'Static portal frontend built with Vite and deployed to Vercel; detailed architecture docs (README.md) are not yet published in the repository.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Document Ingestion', detail: 'Upload admission PDFs, handbooks, fee tables, and academic calendars' },
          { stage: '02', title: 'Index & Grounding', detail: 'Chunk institutional sources with verifiable page-level citations' },
          { stage: '03', title: 'Client & Widget UI', detail: 'React/Vite portal (src/) + embeddable public student AI widget' },
          { stage: '04', title: 'API & Data Layer', detail: 'TypeScript server (server.ts / server/) + SQL migrations/' },
        ],
        challenges: [
          'Ensuring institutional answers stay grounded in approved source documents rather than fabricating college policies.',
          'Hosting note: live frontend is reachable on Vercel, though GET /api/auth/me returned HTTP 404 on the static deployment during QA.',
        ],
        lessons: [
          'Documenting setup, environment variables, and API hosting needs in README.md helps evaluators inspect full-stack AI apps accurately.',
        ],
        missingInfo:
          'The CampusAi GitHub repository does not yet have a README.md documenting backend deployment details or implementation challenges. Overview figures shown inside the hero preview card on the live site are illustrative UI preview content, not claimed production metrics.',
      },
    },
    {
      id: 'tokentrim',
      number: '06',
      name: 'TOKENTRIM',
      tagline: 'Deterministic LLM Cost Optimizer',
      category: 'AI / FULL-STACK',
      featured: false,
      aiSystem: false,
      filterGroups: ['live', 'opensource', 'ai'],
      status: 'Live Deployment & Open Source',
      summary:
        'A deterministic LLM cost-modeling and workload optimization dashboard with optional AI-assisted workload intake and shareable public reports.',
      problem:
        'Teams building with multiple LLM APIs struggle to estimate monthly token spend accurately, evaluate prompt caching break-even points, and compare cheaper models without guesswork.',
      contribution:
        'Full-stack developer — built for the Credex Web Development Internship Assessment using React, TypeScript, Express 5, Zod, Supabase, and Gemini API integration.',
      tech: ['React 19', 'TypeScript', 'Express 5', 'Tailwind CSS', 'Zod', 'Supabase', 'Gemini API'],
      liveUrl: 'https://token-trim-x.vercel.app/',
      githubUrl: 'https://github.com/rohitsahani-dev/TokenTrim',
      image: './assets/images/project-tokentrim.webp',
      imageWidth: 1280,
      imageHeight: 720,
      alt: 'TokenTrim Overview dashboard screenshot showing local workspace LLM spending KPIs and Current vs. Optimized Spending bar chart',
      caseStudy: {
        overview:
          'TokenTrim (by Meterline) models monthly LLM spending deterministically across a provenance-backed model catalog, supports full workload CRUD in localStorage, converts plain-English descriptions into validated drafts via Gemini, and generates shareable read-only reports.',
        problemDetail:
          'Estimating AI API spend is error-prone when juggling input/output token limits, prompt caching thresholds, batch discounts, and execution modes. Relying purely on an LLM to calculate costs also risks hallucinated figures.',
        objectives: [
          'Keep every cost calculation deterministic and traceable against a catalog of verified pricing rates.',
          'Allow optional natural-language workload extraction via Gemini API without making AI mandatory.',
          'Keep secrets server-side and protect public report links from leaking lead information.',
        ],
        solutionDetail:
          'Separates deterministic math from AI extraction: a dedicated costEngine module performs every spend calculation against a verified catalog, while optional AI intake outputs an editable draft validated by Zod before saving — with full manual fallback when no API key is configured.',
        features: [
          'Deterministic cost engine calculating monthly baseline spend, prompt caching break-even, batch discounts, and alternative model comparisons.',
          'Workload CRUD with Zod schema validation and browser localStorage persistence.',
          'AI-assisted natural-language workload intake via Express endpoint (POST /api/workloads/extract) using @google/genai.',
          'Guaranteed manual creation fallback when GEMINI_API_KEY is unconfigured or unavailable.',
          'Lead capture endpoint (POST /api/leads) with duplicate email prevention (409) and clear privacy notice.',
          'Unguessable 128-bit public report links (/r/:reportId) using strict allowlist projection so lead fields are never exposed.',
        ],
        techDecisions: [
          'Express 5 server keeps GEMINI_API_KEY and SUPABASE_SERVICE_ROLE_KEY strictly server-side rather than exposing secrets to browser bundles.',
          'Zod 4 validates untrusted AI JSON output before matching models deterministically against MODEL_CATALOG.',
          'Supabase PostgreSQL + RLS provides production persistence, rate limiting, and daily AI budget guardrails.',
          'Vitest and Oxlint cover automated testing and static code checks.',
        ],
        architectureSteps: [
          { stage: '01', title: 'React SPA Client', detail: 'Workload forms, Recharts dashboards, canvas charts, localStorage state' },
          { stage: '02', title: 'Express 5 API', detail: 'Server-side /api/workloads/extract, /api/leads, /api/reports, /api/health' },
          { stage: '03', title: 'Validation & Engine', detail: 'Zod schema guards, deterministic costEngine, MODEL_CATALOG matching' },
          { stage: '04', title: 'AI & Storage', detail: 'Optional Gemini API intake + Supabase PostgreSQL persistence & RLS' },
        ],
        challenges: [
          'Preventing untrusted AI responses from corrupting cost estimates — addressed by Zod validation, flagging uncertain fields, and requiring explicit user confirmation.',
          'Supporting static-less hosting awareness: the full Express API requires a persistent Node.js 22+ runtime rather than static-only hosting.',
        ],
        lessons: [
          'Keep security secrets and AI provider keys strictly on the server with hard budget caps.',
          'Always pair AI-assisted workflows with a deterministic fallback so core utility never breaks.',
        ],
        missingInfo:
          'All core details and a real UI screenshot are verified from the public GitHub repository and live deployment. Figures shown in the screenshot reflect sample local workspace workloads.',
      },
    },
    {
      id: 'studenthub',
      number: '07',
      name: 'STUDENTHUB',
      tagline: 'Student Registration & Management System',
      category: 'WEB / PRODUCTIVITY',
      featured: false,
      aiSystem: false,
      filterGroups: ['opensource'],
      status: 'Open Source',
      summary:
        'A responsive student registration and management system with CRUD workflows, instant search/filtering, enrollment analytics charts, CSV/JSON export, and localStorage persistence.',
      problem:
        'Managing student records, tracking active vs. graduated cohorts, and preventing duplicate registrations becomes tedious without structured validation and real-time analytics.',
      contribution:
        'Frontend developer — built multi-view React/TypeScript application with React Router, Recharts analytics, form validation, and node:test unit tests.',
      tech: ['React 19', 'TypeScript', 'Vite 8', 'React Router', 'Recharts', 'Tailwind CSS'],
      liveUrl: null,
      githubUrl: 'https://github.com/rohitsahani-dev/studenthub-management-system',
      image: './assets/images/project-studenthub.webp',
      imageWidth: 1280,
      imageHeight: 679,
      alt: 'StudentHub dashboard screenshot showing student KPI cards with sparklines, Student Overview cumulative enrollment chart, and Recently Registered list',
      caseStudy: {
        overview:
          'StudentHub runs entirely client-side with safe localStorage persistence, allowing administrators to register, inspect, search, filter, sort, update, export, and analyze student records with zero backend setup.',
        problemDetail:
          'Small academic teams or learners often need a practical CRUD & analytics workspace without standing up an external server or database.',
        objectives: [
          'Support full student CRUD workflows with zero external server dependency.',
          'Prevent duplicate registrations and invalid inputs through structured inline validation.',
          'Visualize enrollment cohorts clearly and allow portable CSV/JSON data export.',
        ],
        solutionDetail:
          'Delivers sequential ID generation (STU001, STU002…), inline uniqueness validation, profile activity logs, Recharts visualizations, bulk actions, CSV/JSON export, and persistent light/dark mode.',
        features: [
          'Dashboard with 4 live KPI cards, sparklines, cumulative enrollment chart, and recent activity feed.',
          'Searchable, filterable, sortable student directory with pagination, bulk delete, and table/card views.',
          'Validated registration and edit forms enforcing email uniqueness and sequential ID generation.',
          'Student profile page with optional local photo upload (type + 1.5 MB size validation) and activity log.',
          'Analytics view with enrollment trend, status donut, and course distribution bar charts via Recharts.',
          'Settings with CSV/JSON export, sample data reset, and persistent theme toggle.',
        ],
        techDecisions: [
          'React 19 + React Router v7 + TypeScript for modular multi-page SPA navigation.',
          'Browser localStorage wrapped with safe fallback logic to handle missing or corrupted records gracefully.',
          'Recharts v3 for responsive interactive visualizations.',
          'Node built-in test runner (node:test via tsx) for fast logic verification.',
        ],
        architectureSteps: [
          { stage: '01', title: 'Multi-View SPA', detail: 'Dashboard (/), Directory (/students), Register, Profile, Analytics, Settings' },
          { stage: '02', title: 'Validation Layer', detail: 'Required fields, unique email guard, phone format, DOB checks, 1.5 MB image cap' },
          { stage: '03', title: 'State & Storage', detail: 'Safe localStorage persistence with sample-data reset & CSV/JSON export' },
          { stage: '04', title: 'Visual Analytics', detail: 'Recharts trend, donut, and cohort distribution charts' },
        ],
        challenges: [
          'Ensuring edit-mode email uniqueness validation allows keeping a student’s own email while rejecting duplicates belonging to others.',
          'Protecting against corrupted or partial localStorage entries without crashing on startup.',
        ],
        lessons: [
          'Keep form components reusable across create and edit flows with clean mode-aware validation.',
        ],
        missingInfo:
          'Real UI screenshot is attached and codebase is verified via public GitHub repository. No live deployment URL is attached yet; records visible in the screenshot are sample/localStorage entries.',
      },
    },
  ];

  // Organized into requested 4 categories — strictly honest Active vs Learning tags (no fake percentages)
  const SKILL_GROUPS = [
    {
      index: '01',
      category: 'FRONTEND',
      title: 'Frontend Development',
      desc: 'Building semantic, accessible, and responsive web interfaces across desktop, tablet, and mobile viewports.',
      items: [
        { name: 'React', status: 'active', icon: 'skill-react' },
        { name: 'JavaScript (ES6+)', status: 'active', icon: 'skill-javascript' },
        { name: 'TypeScript', status: 'active', icon: 'skill-typescript' },
        { name: 'HTML5', status: 'active', icon: 'skill-html5' },
        { name: 'CSS3', status: 'active', icon: 'skill-css3' },
        { name: 'Tailwind CSS', status: 'active', icon: 'skill-tailwind' },
        { name: 'Next.js', status: 'active', icon: 'skill-nextjs' },
      ],
    },
    {
      index: '02',
      category: 'BACKEND',
      title: 'Backend Development',
      desc: 'Connecting frontends to structured server routes, schema validation, REST APIs, and server-side workflows.',
      items: [
        { name: 'Node.js', status: 'active', icon: 'skill-nodejs' },
        { name: 'Express', status: 'active', icon: 'skill-express' },
        { name: 'Python', status: 'active', icon: 'skill-python' },
        { name: 'REST APIs', status: 'active', icon: 'skill-rest-api' },
        { name: 'Zod Validation', status: 'active', icon: 'skill-zod' },
        { name: 'PHP', status: 'learning', icon: 'skill-php' },
      ],
    },
    {
      index: '03',
      category: 'AI & ML',
      title: 'AI & Machine Learning',
      desc: 'Integrating practical LLM APIs and grounded workflows with deterministic validation and fallbacks.',
      items: [
        { name: 'Gemini API', status: 'active', icon: 'skill-gemini' },
        { name: 'LLM Integration', status: 'learning', icon: 'skill-ai-llm' },
        { name: 'AI App Development', status: 'learning', icon: 'skill-rag' },
        { name: 'Prompt Engineering', status: 'learning', icon: 'skill-prompt' },
        { name: 'Webhooks', status: 'learning', icon: 'skill-webhooks' },
      ],
    },
    {
      index: '04',
      category: 'DATABASE & TOOLS',
      title: 'Database & Tools',
      desc: 'Relational databases, cloud storage platforms, version control, and production deployment workflows.',
      items: [
        { name: 'PostgreSQL', status: 'active', icon: 'skill-postgresql' },
        { name: 'MySQL', status: 'active', icon: 'skill-mysql' },
        { name: 'Supabase', status: 'active', icon: 'skill-supabase' },
        { name: 'Firebase', status: 'active', icon: 'skill-firebase' },
        { name: 'Neon', status: 'learning', icon: 'skill-neon' },
        { name: 'Git & GitHub', status: 'active', icon: 'skill-git' },
        { name: 'Vercel', status: 'active', icon: 'skill-vercel' },
      ],
    },
  ];

  // Hero interactive real-project preview selector (4 flagship live web deployments)
  const HERO_PREVIEWS = ['estatex', 'tastora', 'alpin', 'koseli'];

  // Dedicated AI & Intelligent Systems section order
  const AI_SYSTEM_IDS = ['campus-ai', 'tokentrim'];

  global.PORTFOLIO_DATA = {
    email: 'rohit.sahani.dev@gmail.com',
    roleTitle: 'AI & Full-Stack Developer | BIT Student',
    githubProfile: 'https://github.com/rohitsahani-dev',
    linkedinProfile: 'https://www.linkedin.com/in/rohit-sahani-3804833b6',
    projects: PROJECTS,
    skillGroups: SKILL_GROUPS,
    heroPreviews: HERO_PREVIEWS,
    aiSystemIds: AI_SYSTEM_IDS,
  };
})(window);

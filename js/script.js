/* ══════════════════════════════════════════════════════════════════════
   ROHIT SAHANI PORTFOLIO — VANILLA JAVASCRIPT
   No frameworks, no dependencies. Accessible, honest, and responsive.
   ══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !Array.isArray(DATA.projects)) return;

  const EMAIL = DATA.email;
  const PROJECTS = DATA.projects;
  const SKILL_GROUPS = DATA.skillGroups || [];
  const CASE_STUDY_PREFIX = '#case-study/';

  // ── Dynamic Canonical & OpenGraph URL ───────────────────────────────
  const pageUrl = window.location.origin + window.location.pathname;
  const canonicalEl = document.getElementById('canonical-url');
  const ogUrlEl = document.getElementById('og-url');
  if (canonicalEl) canonicalEl.setAttribute('href', pageUrl);
  if (ogUrlEl) ogUrlEl.setAttribute('content', pageUrl);

  // ── DOM References ──────────────────────────────────────────────────
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const featuredGrid = document.getElementById('featured-projects-grid');
  const projectsGrid = document.getElementById('projects-grid');
  const projectsCount = document.getElementById('projects-count');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const skillsGrid = document.getElementById('skills-grid');
  const toastEl = document.getElementById('toast');

  // Dedicated Case Study view references
  const caseStudyView = document.getElementById('case-study-view');
  const caseStudyContent = document.getElementById('case-study-content');
  const csTopbarId = document.getElementById('cs-topbar-id');
  const csBackBtn = document.getElementById('cs-back-btn');
  const csCloseBtn = document.getElementById('cs-close-btn');
  const csPrevBtn = document.getElementById('cs-prev-btn');
  const csNextBtn = document.getElementById('cs-next-btn');

  let activeProjectIndex = 0;
  let lastFocusedElement = null;
  let savedScrollY = 0;
  let toastTimer = null;

  // ── Small DOM Builder Helper (Safe textContent only) ────────────────
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function extLink(href, className, label) {
    const a = el('a', className, label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  // ── Toast Helper ────────────────────────────────────────────────────
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // ── Dynamic Year ────────────────────────────────────────────────────
  const yearNow = String(new Date().getFullYear());
  const footerYear = document.getElementById('footer-year');
  const footerYearTop = document.getElementById('footer-year-top');
  if (footerYear) footerYear.textContent = yearNow;
  if (footerYearTop) footerYearTop.textContent = yearNow;

  // ── Schematic Preview Node (Explicitly labeled, never disguised) ────
  function buildSchematicNode(schematic, large) {
    const wrap = el('div', `project-schematic${large ? ' is-large' : ''}`);

    const top = el('div', 'schematic-top');
    top.append(
      el('span', '', schematic.label),
      el('span', 'schematic-status', schematic.status)
    );

    const center = el('div', 'schematic-center');
    center.append(
      el('p', 'schematic-title', schematic.title),
      el('p', 'schematic-sub', schematic.sub)
    );

    const bars = el('div', 'schematic-bars');
    bars.setAttribute('aria-hidden', 'true');
    schematic.bars.forEach((pct, i) => {
      const b = document.createElement('span');
      b.style.height = `${pct}%`;
      if (i === 2 || i === 4) b.classList.add('bar-accent');
      bars.appendChild(b);
    });
    center.appendChild(bars);

    const bottom = el('div', 'schematic-bottom');
    bottom.append(
      el('span', '', schematic.footerLeft),
      el('span', '', schematic.footerRight)
    );

    wrap.append(top, center, bottom);
    return wrap;
  }

  // ── Shared Tech Tag List Builder ────────────────────────────────────
  function buildTechList(items, limit) {
    const list = el('ul', 'tech-tags');
    const slice = typeof limit === 'number' ? items.slice(0, limit) : items;
    slice.forEach((tech) => {
      list.appendChild(el('li', 'tech-tag', tech));
    });
    if (typeof limit === 'number' && items.length > limit) {
      list.appendChild(el('li', 'tech-tag tech-tag-more', `+${items.length - limit}`));
    }
    return list;
  }

  // ── Shared Media Button Builder ─────────────────────────────────────
  function buildProjectMedia(project, isFeatured) {
    const media = document.createElement('button');
    media.type = 'button';
    media.className = 'project-media';
    media.setAttribute('aria-label', `Read ${project.name} case study`);
    media.addEventListener('click', () => openCaseStudy(project.id));

    if (project.image) {
      const wrap = el('div', 'project-shot-wrap');
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.alt;
      img.className = 'project-shot';
      if (project.imageWidth) img.width = project.imageWidth;
      if (project.imageHeight) img.height = project.imageHeight;
      img.loading = isFeatured ? 'eager' : 'lazy';
      img.decoding = 'async';
      wrap.appendChild(img);
      media.appendChild(wrap);
    } else if (project.schematic) {
      media.appendChild(buildSchematicNode(project.schematic, isFeatured));
    }

    return media;
  }

  // ── Shared Card Links Row ───────────────────────────────────────────
  function buildCardLinks(project, isFeatured) {
    const links = el('div', 'project-links');

    const studyBtn = el(
      'button',
      'project-link project-link-primary',
      isFeatured ? 'READ CASE STUDY ↗' : 'CASE STUDY ↗'
    );
    studyBtn.type = 'button';
    studyBtn.addEventListener('click', () => openCaseStudy(project.id));
    links.appendChild(studyBtn);

    if (project.liveUrl) {
      links.appendChild(extLink(project.liveUrl, 'project-link project-link-muted', 'LIVE ↗'));
    }
    if (project.githubUrl) {
      links.appendChild(extLink(project.githubUrl, 'project-link project-link-muted', 'GITHUB ↗'));
    }

    return links;
  }

  // ── Render Featured 3 Flagship Projects ─────────────────────────────
  function renderFeaturedProjects() {
    if (!featuredGrid) return;
    featuredGrid.innerHTML = '';

    const featured = PROJECTS.filter((p) => p.featured);
    featured.forEach((project, idx) => {
      const card = el(
        'article',
        `featured-card${idx === 0 ? ' featured-card-lead' : ''}`
      );

      const media = buildProjectMedia(project, true);
      const body = el('div', 'featured-body');

      // Header row
      const head = el('div', 'featured-head');
      const idLine = el('div', 'project-header-line');
      idLine.append(
        el('span', 'project-num', project.number),
        el('span', 'project-slash', '/'),
        el('h3', 'featured-title', project.name)
      );
      head.append(
        idLine,
        el('span', 'featured-badge', 'FEATURED')
      );

      const subRow = el('p', 'project-cat', `${project.category} · ${project.status.toUpperCase()}`);
      const desc = el('p', 'featured-desc', project.summary);

      // Engineering brief grid: Problem + Contribution
      const brief = el('dl', 'project-brief');
      const probWrap = el('div', 'brief-item');
      probWrap.append(
        el('dt', 'brief-label', 'PROBLEM'),
        el('dd', 'brief-value', project.problem)
      );
      const contribWrap = el('div', 'brief-item');
      contribWrap.append(
        el('dt', 'brief-label', 'CONTRIBUTION'),
        el('dd', 'brief-value', project.contribution)
      );
      brief.append(probWrap, contribWrap);

      const foot = el('div', 'featured-foot');
      foot.append(
        buildTechList(project.tech, idx === 0 ? 7 : 5),
        buildCardLinks(project, true)
      );

      body.append(head, subRow, desc, brief, foot);
      card.append(body, media);
      featuredGrid.appendChild(card);
    });
  }

  // ── Render Filterable Project Archive Grid ──────────────────────────
  function renderProjectArchive(filterKey) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    const filtered = PROJECTS.filter((p) => {
      if (filterKey === 'all') return true;
      if (filterKey === 'remaining') return !p.featured;
      return Array.isArray(p.filterGroups) && p.filterGroups.includes(filterKey);
    });

    if (projectsCount) {
      const spanText = projectsCount.querySelector('span:last-child');
      if (spanText) {
        const label = filterKey === 'remaining' ? 'MORE PROJECTS' : 'MATCHING PROJECTS';
        spanText.textContent = `${String(filtered.length).padStart(2, '0')} ${label}`;
      }
    }

    filtered.forEach((project, idx) => {
      const card = el('article', 'project-card card-enter');
      card.style.setProperty('--stagger', `${Math.min(idx, 5) * 40}ms`);

      const info = el('div', 'project-info');
      const top = el('div');

      const headLine = el('div', 'project-header-line');
      headLine.append(
        el('span', 'project-num', project.number),
        el('span', 'project-slash', '/'),
        el('h3', 'project-name', project.name)
      );

      const cat = el('p', 'project-cat', project.category);
      const desc = el('p', 'project-desc', project.summary);

      const meta = el('dl', 'card-mini-brief');
      const probRow = el('div', 'mini-brief-row');
      probRow.append(el('dt', '', 'Problem:'), el('dd', '', project.problem));
      meta.appendChild(probRow);

      top.append(headLine, cat, desc, meta);

      const bottom = el('div', 'project-card-bottom');
      bottom.append(
        buildTechList(project.tech, 4),
        buildCardLinks(project, false)
      );

      info.append(top, bottom);

      const media = buildProjectMedia(project, false);
      card.append(info, media);
      projectsGrid.appendChild(card);
    });
  }

  // Initialize Featured + Filterable Archive
  renderFeaturedProjects();
  renderProjectArchive('remaining');

  function activateFilterTab(tab) {
    const selected = tab.dataset.filter || 'remaining';
    filterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    renderProjectArchive(selected);
  }

  filterTabs.forEach((tab, index) => {
    tab.setAttribute('tabindex', tab.classList.contains('is-active') ? '0' : '-1');
    tab.addEventListener('click', () => activateFilterTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % filterTabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (index - 1 + filterTabs.length) % filterTabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = filterTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        filterTabs[nextIdx].focus();
        activateFilterTab(filterTabs[nextIdx]);
      }
    });
  });

  // ── Render Categorized Skills (Active vs Learning, No Percentages) ──
  function renderSkills() {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = '';

    SKILL_GROUPS.forEach((group) => {
      const card = el('article', 'skill-card');
      const head = el('div', 'skill-card-head');
      head.append(
        el('span', 'skill-index', group.index),
        el('span', 'skill-category', group.category)
      );

      const title = el('h3', 'skill-title', group.title);
      const desc = el('p', 'skill-desc', group.desc);

      const list = el('ul', 'skill-list');
      group.items.forEach((item) => {
        const li = el('li', `skill-item skill-${item.status}`);
        const main = el('div', 'skill-item-main');

        if (item.icon) {
          const iconBox = el('span', 'skill-icon-box');
          iconBox.setAttribute('aria-hidden', 'true');
          const svgNS = 'http://www.w3.org/2000/svg';
          const svg = document.createElementNS(svgNS, 'svg');
          svg.setAttribute('class', 'skill-icon');
          svg.setAttribute('viewBox', '0 0 24 24');
          svg.setAttribute('focusable', 'false');
          const use = document.createElementNS(svgNS, 'use');
          use.setAttribute('href', `#${item.icon}`);
          svg.appendChild(use);
          iconBox.appendChild(svg);
          main.appendChild(iconBox);
        }

        main.appendChild(el('span', 'skill-name', item.name));

        li.append(
          main,
          el(
            'span',
            `skill-status skill-status-${item.status}`,
            item.status === 'active' ? 'ACTIVE' : 'LEARNING'
          )
        );
        list.appendChild(li);
      });

      card.append(head, title, desc, list);
      skillsGrid.appendChild(card);
    });
  }

  renderSkills();

  // ── Dedicated Case Study View (Hash-Routed: #case-study/<id>) ───────
  function buildCsListSection(titleText, items) {
    const sec = el('section', 'cs-section');
    sec.appendChild(el('h2', 'cs-section-heading', titleText));
    const ul = el('ul', 'cs-list');
    items.forEach((text) => {
      ul.appendChild(el('li', '', text));
    });
    sec.appendChild(ul);
    return sec;
  }

  function renderCaseStudy(index) {
    if (!caseStudyContent) return;
    const safeIdx = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    activeProjectIndex = safeIdx;
    const project = PROJECTS[safeIdx];
    const cs = project.caseStudy;

    if (csTopbarId) {
      csTopbarId.textContent = `CASE STUDY // ${project.number} OF ${String(PROJECTS.length).padStart(2, '0')}`;
    }

    caseStudyContent.innerHTML = '';

    // Hero block
    const hero = el('header', 'cs-hero');
    const kicker = el('p', 'section-kicker');
    kicker.append(
      el('span', 'kicker-rule'),
      el('span', '', `${project.number} / ${project.category}`)
    );
    const title = el('h1', 'cs-title', project.name);
    title.id = 'cs-title';
    const tagline = el('p', 'cs-tagline', project.tagline);
    const overview = el('p', 'cs-overview', cs.overview);

    const actionRow = el('div', 'cs-actions');
    if (project.liveUrl) {
      actionRow.appendChild(extLink(project.liveUrl, 'btn btn-bracket-primary', 'VISIT LIVE SITE ↗'));
    }
    if (project.githubUrl) {
      actionRow.appendChild(extLink(project.githubUrl, 'btn btn-bracket-secondary', 'VIEW GITHUB REPO ↗'));
    }
    if (!project.liveUrl && !project.githubUrl) {
      actionRow.appendChild(el('span', 'cs-muted-note', 'No public link available yet.'));
    }

    hero.append(kicker, title, tagline, overview, actionRow);

    // Metadata bar
    const metaBar = el('dl', 'cs-meta-bar');
    const metaPairs = [
      ['STATUS', project.status],
      ['CONTRIBUTION', project.contribution],
      ['SOURCE REPO', project.githubUrl ? 'Public on GitHub (Verified)' : 'Not publicly listed'],
    ];
    metaPairs.forEach(([label, val]) => {
      const box = el('div', 'cs-meta-cell');
      box.append(el('dt', 'meta-label', label), el('dd', 'meta-value', val));
      metaBar.appendChild(box);
    });

    // Visual showcase (real screenshot OR explicit honest notice)
    const visualBlock = el('section', 'cs-visual-block');
    if (project.image) {
      const fig = el('figure', 'cs-figure');
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.alt;
      if (project.imageWidth) img.width = project.imageWidth;
      if (project.imageHeight) img.height = project.imageHeight;
      img.decoding = 'async';
      const cap = el('figcaption', 'cs-figcaption', `LIVE CAPTURE — ${project.alt}`);
      fig.append(img, cap);
      visualBlock.appendChild(fig);
    } else if (project.schematic) {
      const wrap = el('div', 'cs-no-shot');
      wrap.appendChild(buildSchematicNode(project.schematic, true));
      wrap.appendChild(
        el(
          'p',
          'cs-figcaption',
          'No real UI screenshot has been uploaded to assets/images/ yet. Use the live/repository links above to inspect the project directly.'
        )
      );
      visualBlock.appendChild(wrap);
    }

    // Problem & Solution two-column block
    const psGrid = el('section', 'cs-two-col');
    const probCard = el('div', 'cs-panel');
    probCard.append(
      el('h2', 'cs-section-heading', '01 / PROBLEM'),
      el('p', 'cs-body-copy', cs.problemDetail)
    );
    const solCard = el('div', 'cs-panel');
    solCard.append(
      el('h2', 'cs-section-heading', '02 / SOLUTION'),
      el('p', 'cs-body-copy', cs.solutionDetail)
    );
    psGrid.append(probCard, solCard);

    // Tech stack strip
    const stackSec = el('section', 'cs-section');
    stackSec.append(
      el('h2', 'cs-section-heading', '03 / TECHNOLOGIES USED'),
      buildTechList(project.tech)
    );

    // Features + Tech Decisions
    const ftGrid = el('div', 'cs-two-col');
    ftGrid.append(
      buildCsListSection('04 / MAIN FEATURES', cs.features),
      buildCsListSection('05 / TECHNOLOGY DECISIONS', cs.techDecisions)
    );

    // Architecture / Workflow diagram
    const archSec = el('section', 'cs-section');
    archSec.appendChild(el('h2', 'cs-section-heading', '06 / ARCHITECTURE & WORKFLOW'));
    const stepsGrid = el('ol', 'cs-arch-grid');
    cs.architectureSteps.forEach((step) => {
      const li = el('li', 'cs-arch-step');
      li.append(
        el('span', 'cs-arch-num', step.stage),
        el('h3', 'cs-arch-title', step.title),
        el('p', 'cs-arch-detail', step.detail)
      );
      stepsGrid.appendChild(li);
    });
    archSec.appendChild(stepsGrid);

    // Challenges + Lessons Learned
    const clGrid = el('div', 'cs-two-col');
    clGrid.append(
      buildCsListSection('07 / DEVELOPMENT CHALLENGES', cs.challenges),
      buildCsListSection('08 / LESSONS LEARNED', cs.lessons)
    );

    // Honest missing information disclosure
    const noteBox = el('aside', 'cs-disclosure');
    noteBox.append(
      el('p', 'cs-disclosure-label', 'DOCUMENTATION STATUS'),
      el('p', 'cs-disclosure-copy', cs.missingInfo)
    );

    // Bottom Prev / Next Case Study Footer
    const prevProject = PROJECTS[(safeIdx - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(safeIdx + 1) % PROJECTS.length];
    const pager = el('nav', 'cs-bottom-pager');
    pager.setAttribute('aria-label', 'Case study navigation');

    const prevBtn = el('button', 'cs-pager-card');
    prevBtn.type = 'button';
    prevBtn.append(
      el('span', 'meta-label', '← PREVIOUS PROJECT'),
      el('span', 'cs-pager-name', `${prevProject.number} / ${prevProject.name}`)
    );
    prevBtn.addEventListener('click', () => openCaseStudy(prevProject.id, true));

    const nextBtn = el('button', 'cs-pager-card cs-pager-card-next');
    nextBtn.type = 'button';
    nextBtn.append(
      el('span', 'meta-label', 'NEXT PROJECT →'),
      el('span', 'cs-pager-name', `${nextProject.number} / ${nextProject.name}`)
    );
    nextBtn.addEventListener('click', () => openCaseStudy(nextProject.id, true));

    pager.append(prevBtn, nextBtn);

    caseStudyContent.append(
      hero,
      metaBar,
      visualBlock,
      psGrid,
      stackSec,
      ftGrid,
      archSec,
      clGrid,
      noteBox,
      pager
    );
  }

  function openCaseStudy(projectId, replaceHash) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1 || !caseStudyView) return;

    if (caseStudyView.hidden) {
      savedScrollY = window.scrollY || window.pageYOffset;
      lastFocusedElement = document.activeElement;
    }

    renderCaseStudy(idx);
    caseStudyView.hidden = false;
    caseStudyView.scrollTop = 0;
    document.body.classList.add('modal-open');

    const targetHash = `${CASE_STUDY_PREFIX}${projectId}`;
    if (window.location.hash !== targetHash) {
      if (replaceHash) {
        window.history.replaceState(null, '', targetHash);
      } else {
        window.history.pushState(null, '', targetHash);
      }
    }

    if (csBackBtn) csBackBtn.focus();
  }

  function closeCaseStudy(skipHashReset) {
    if (!caseStudyView || caseStudyView.hidden) return;
    caseStudyView.hidden = true;
    document.body.classList.remove('modal-open');

    if (!skipHashReset && window.location.hash.startsWith(CASE_STUDY_PREFIX)) {
      window.history.replaceState(null, '', `${window.location.pathname}#projects`);
    }

    window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function syncFromHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith(CASE_STUDY_PREFIX)) {
      const id = hash.slice(CASE_STUDY_PREFIX.length);
      if (PROJECTS.some((p) => p.id === id)) {
        openCaseStudy(id, true);
      }
    } else if (caseStudyView && !caseStudyView.hidden) {
      closeCaseStudy(true);
    }
  }

  if (csBackBtn) csBackBtn.addEventListener('click', () => closeCaseStudy(false));
  if (csCloseBtn) csCloseBtn.addEventListener('click', () => closeCaseStudy(false));
  if (csPrevBtn) {
    csPrevBtn.addEventListener('click', () => {
      const prev = PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
      openCaseStudy(prev.id, true);
    });
  }
  if (csNextBtn) {
    csNextBtn.addEventListener('click', () => {
      const next = PROJECTS[(activeProjectIndex + 1) % PROJECTS.length];
      openCaseStudy(next.id, true);
    });
  }

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();

  // Keyboard navigation for case study view & mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (caseStudyView && !caseStudyView.hidden) {
        closeCaseStudy(false);
      } else if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMobileMenu();
      }
    } else if (caseStudyView && !caseStudyView.hidden) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        const prev = PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
        openCaseStudy(prev.id, true);
      } else if (e.key === 'ArrowRight') {
        const next = PROJECTS[(activeProjectIndex + 1) % PROJECTS.length];
        openCaseStudy(next.id, true);
      }
    }
  });

  // ── Mobile Navigation Menu ──────────────────────────────────────────
  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // ── Scroll Header, Progress Bar & Active Section Spy (rAF-throttled) ──
  let cachedMaxScroll = 0;
  let scrollRafId = 0;

  function recomputeMaxScroll() {
    cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function applyScrollUI() {
    scrollRafId = 0;
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (scrollProgress) {
      const ratio = cachedMaxScroll > 0 ? Math.min(1, Math.max(0, scrollY / cachedMaxScroll)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  function updateScrollUI() {
    if (!scrollRafId) {
      scrollRafId = window.requestAnimationFrame(applyScrollUI);
    }
  }

  recomputeMaxScroll();
  applyScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', () => {
    recomputeMaxScroll();
    updateScrollUI();
  }, { passive: true });
  window.addEventListener('load', () => {
    recomputeMaxScroll();
    updateScrollUI();
  }, { once: true });
  if ('ResizeObserver' in window) {
    const docResizeObserver = new ResizeObserver(() => {
      recomputeMaxScroll();
      updateScrollUI();
    });
    docResizeObserver.observe(document.documentElement);
  }

  const observedSections = Array.from(document.querySelectorAll('section[data-section]'));
  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const activeId = visible[0].target.getAttribute('data-section');
        navLinks.forEach((link) => {
          const isActive = link.dataset.section === activeId;
          link.classList.toggle('is-active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  // ── Scroll Reveal Animations (Respects prefers-reduced-motion) ──────
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((elNode) => revealObserver.observe(elNode));
  } else {
    revealEls.forEach((elNode) => elNode.classList.add('is-visible'));
  }

  // ── Back to Top ─────────────────────────────────────────────────────
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Copy Email Helper ───────────────────────────────────────────────
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyEmailBtn.textContent = 'COPIED';
        showToast('Email address copied to clipboard');
      } catch {
        showToast(EMAIL);
      }
      window.setTimeout(() => {
        copyEmailBtn.textContent = 'COPY';
      }, 2000);
    });
  }

  // ── CV Download Notice ──────────────────────────────────────────────
  document.querySelectorAll('.cv-download-trigger').forEach((node) => {
    node.addEventListener('click', () => {
      showToast('Opening Rohit-Sahani-CV.pdf');
    });
  });

  // ── Contact Form Validation & Honest Direct Email Dispatch ──────────
  const contactForm = document.getElementById('contact-form');
  const dispatchPanel = document.getElementById('form-dispatch-panel');
  const gmailLink = document.getElementById('dispatch-gmail-link');
  const mailtoLink = document.getElementById('dispatch-mailto-link');
  const copyMsgBtn = document.getElementById('dispatch-copy-btn');
  const resetBtn = document.getElementById('dispatch-reset-btn');
  let preparedMessageText = '';

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (input) {
      input.classList.toggle('has-error', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  if (contactForm) {
    ['contact-name', 'contact-email', 'contact-subject', 'contact-message'].forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        node.addEventListener('input', () => {
          node.classList.remove('has-error');
          node.setAttribute('aria-invalid', 'false');
          const errId = id.replace('contact-', 'error-');
          const errEl = document.getElementById(errId);
          if (errEl) errEl.textContent = '';
        });
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      const name = (nameInput ? nameInput.value : '').trim();
      const email = (emailInput ? emailInput.value : '').trim();
      const subject = (subjectInput ? subjectInput.value : '').trim();
      const message = (messageInput ? messageInput.value : '').trim();

      let valid = true;

      if (name.length < 2) {
        setFieldError('contact-name', 'error-name', 'Please enter your name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError('contact-name', 'error-name', '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setFieldError('contact-email', 'error-email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError('contact-email', 'error-email', '');
      }

      if (subject.length < 3) {
        setFieldError('contact-subject', 'error-subject', 'Please include a short subject.');
        valid = false;
      } else {
        setFieldError('contact-subject', 'error-subject', '');
      }

      if (message.length < 10) {
        setFieldError('contact-message', 'error-message', 'Please write at least 10 characters.');
        valid = false;
      } else {
        setFieldError('contact-message', 'error-message', '');
      }

      if (!valid) return;

      const composedBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      preparedMessageText = `To: ${EMAIL}\nSubject: ${subject}\n\n${composedBody}`;

      const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBody)}`;
      const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBody)}`;

      if (mailtoLink) mailtoLink.href = mailtoHref;
      if (gmailLink) gmailLink.href = gmailHref;

      contactForm.hidden = true;
      if (dispatchPanel) dispatchPanel.hidden = false;
      showToast('Email draft ready — choose Gmail or Mail App');
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(preparedMessageText);
        showToast('Draft message copied to clipboard');
      } catch {
        showToast('Copy unavailable — use Gmail or Mail App');
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (dispatchPanel) dispatchPanel.hidden = true;
      if (contactForm) contactForm.hidden = false;
    });
  }
})();

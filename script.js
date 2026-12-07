/* ==========================================================================
   Yash Sengar — Executive White Portfolio Script
   ========================================================================== */

(() => {
  'use strict';

  const GITHUB_USERNAME = 'yashsengar-btech';
  const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
  const LINKEDIN_URL = 'https://www.linkedin.com/in/yash-sengar0107/';

  // ------------------------------------------------------------------------
  // Data: Capabilities & Curated Showcase Projects
  // ------------------------------------------------------------------------
  const CAPABILITIES = [
    { name: 'HTML5 & Accessibility', category: 'frontend', label: 'Frontend', desc: 'Semantic document structure, WCAG-conscious markup, and SEO fundamentals.' },
    { name: 'CSS3 & Design Systems', category: 'frontend', label: 'Frontend', desc: 'Responsive Grid/Flexbox layouts, clean typography, and maintainable tokens.' },
    { name: 'JavaScript (ES6+)', category: 'frontend', label: 'Frontend', desc: 'Modular client-side architecture, asynchronous APIs, and DOM engineering.' },
    { name: 'React & Modern UI', category: 'frontend', label: 'Frontend', desc: 'Component-driven interfaces, state management, and smooth user flows.' },
    { name: 'Node.js & Express', category: 'backend', label: 'Backend', desc: 'RESTful API design, server-side routing, and structured middleware.' },
    { name: 'Python', category: 'backend', label: 'Backend', desc: 'Clean scripting, backend services, automation, and algorithmic problem solving.' },
    { name: 'SQL & Databases', category: 'backend', label: 'Backend', desc: 'Relational schema design, querying, PostgreSQL, and MongoDB.' },
    { name: 'C++ & DSA', category: 'tools', label: 'Core CS', desc: 'Data structures, algorithms, complexity analysis, and competitive coding.' },
    { name: 'Git & GitHub', category: 'tools', label: 'Tooling', desc: 'Version control, branching strategies, code reviews, and collaboration.' },
    { name: 'UI/UX Prototyping', category: 'tools', label: 'Design', desc: 'Wireframing, clean visual hierarchy, and user-centered design.' }
  ];

  const CURATED_PROJECTS = [
    {
      id: 'curated-1',
      title: 'Executive Developer Portfolio',
      category: 'ui',
      badge: 'UI Design',
      description:
        'A clean, editorial white-background portfolio featuring responsive architecture, Ctrl+K quick navigation, and live GitHub API synchronization.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub API'],
      repoUrl: GITHUB_URL,
      liveUrl: '#hero',
      stars: null
    },
    {
      id: 'curated-2',
      title: 'Project & Sprint Management App',
      category: 'web',
      badge: 'Web App',
      description:
        'Structured task and sprint workspace with status filtering, priority tagging, persistent local state, and clean keyboard-friendly interactions.',
      tags: ['JavaScript', 'Node.js', 'REST API', 'CSS Grid'],
      repoUrl: `${GITHUB_URL}?tab=repositories`,
      liveUrl: null,
      stars: null
    },
    {
      id: 'curated-3',
      title: 'Algorithm & Pathfinding Visualizer',
      category: 'ui',
      badge: 'Interactive Tool',
      description:
        'Visualizes sorting and graph traversal algorithms (BFS, DFS, Dijkstra) step-by-step to aid computer science learning.',
      tags: ['JavaScript', 'Algorithms', 'Canvas', 'UI/UX'],
      repoUrl: `${GITHUB_URL}?tab=repositories`,
      liveUrl: null,
      stars: null
    }
  ];

  let allProjects = [...CURATED_PROJECTS];

  // ------------------------------------------------------------------------
  // Mobile Navigation
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileNav.hasAttribute('hidden');
    if (isHidden) {
      mobileNav.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileNav.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.setAttribute('hidden', '');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // ------------------------------------------------------------------------
  // Capabilities Rendering & Filtering
  // ------------------------------------------------------------------------
  const skillsGrid = document.getElementById('skills-grid');
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');

  function renderCapabilities(filter = 'all') {
    if (!skillsGrid) return;
    const filtered =
      filter === 'all' ? CAPABILITIES : CAPABILITIES.filter((c) => c.category === filter);

    skillsGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="capability-card">
        <div class="capability-top">
          <h3 class="capability-name">${escapeHtml(item.name)}</h3>
          <span class="capability-category">${escapeHtml(item.label)}</span>
        </div>
        <p class="capability-desc">${escapeHtml(item.desc)}</p>
      </article>
    `
      )
      .join('');
  }

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCapabilities(btn.dataset.skillFilter);
    });
  });

  renderCapabilities('all');

  // ------------------------------------------------------------------------
  // Projects Rendering & Live GitHub Hydration
  // ------------------------------------------------------------------------
  const projectsGrid = document.getElementById('projects-grid');
  const projectFilterBtns = document.querySelectorAll('[data-project-filter]');
  let activeProjectFilter = 'all';

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    activeProjectFilter = filter;

    const filtered =
      filter === 'all'
        ? allProjects
        : allProjects.filter((p) => p.category === filter);

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <article class="project-card">
          <div>
            <h3 class="project-title">No projects in this filter yet</h3>
            <p class="project-desc">Switch to "All" or visit GitHub to view all public repositories.</p>
          </div>
        </article>
      `;
      return;
    }

    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
      <article class="project-card">
        <div>
          <div class="project-top">
            <span class="project-badge">${escapeHtml(project.badge)}</span>
            ${
              project.stars !== null
                ? `<span class="project-stars" title="GitHub Stars">★ ${project.stars}</span>`
                : ''
            }
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
        </div>

        <div>
          <div class="project-tags">
            ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>

          <div class="project-actions">
            <a href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
              View Repository →
            </a>
            <button type="button" class="project-detail-btn" data-project-id="${escapeAttr(project.id)}">
              Details
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.projectFilter);
    });
  });

  renderProjects('all');

  async function hydrateFromGitHub() {
    const repoCountEl = document.getElementById('gh-repos-count');
    const syncStatusEl = document.getElementById('gh-sync-status');
    const ghNameEl = document.getElementById('gh-name');
    const ghBioEl = document.getElementById('gh-bio');
    const ghAvatarEl = document.getElementById('gh-avatar');

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`)
      ]);

      if (!userRes.ok) throw new Error('GitHub user fetch failed');
      const user = await userRes.json();

      if (user.name && ghNameEl) ghNameEl.textContent = user.name;
      if (user.bio && ghBioEl) ghBioEl.textContent = user.bio;
      if (user.avatar_url && ghAvatarEl) ghAvatarEl.src = user.avatar_url;
      if (typeof user.public_repos === 'number' && repoCountEl) {
        repoCountEl.textContent = String(user.public_repos);
      }
      if (syncStatusEl) {
        syncStatusEl.textContent = `Live • ${user.followers ?? 0} followers`;
      }

      if (reposRes.ok) {
        const repos = await reposRes.json();
        if (Array.isArray(repos) && repos.length > 0) {
          const liveProjects = repos
            .filter((r) => !r.fork)
            .slice(0, 6)
            .map((repo) => ({
              id: `gh-${repo.id}`,
              title: repo.name,
              category: 'github',
              badge: 'GitHub Live',
              description:
                repo.description ||
                'Open-source repository on GitHub. Click View Repository to inspect the source code.',
              tags: [
                repo.language || 'Code',
                ...(Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [])
              ],
              repoUrl: repo.html_url,
              liveUrl: repo.homepage || null,
              stars: repo.stargazers_count ?? 0
            }));

          if (liveProjects.length > 0) {
            allProjects = [...liveProjects, ...CURATED_PROJECTS];
            renderProjects(activeProjectFilter);
          }
        }
      }
    } catch {
      if (syncStatusEl) {
        syncStatusEl.textContent = 'GitHub Showcase Mode';
      }
    }
  }

  hydrateFromGitHub();

  // ------------------------------------------------------------------------
  // Project Detail Modal
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');

  function openProjectModal(project) {
    if (!projectModal || !project) return;
    modalCategory.textContent = project.badge;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalTags.innerHTML = project.tags
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join('');

    modalActions.innerHTML = `
      <a href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        View on GitHub
      </a>
      ${
        project.liveUrl
          ? `<a href="${escapeAttr(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Live Preview</a>`
          : ''
      }
    `;

    projectModal.removeAttribute('hidden');
  }

  function closeProjectModal() {
    projectModal?.setAttribute('hidden', '');
  }

  projectsGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.project-detail-btn');
    if (!btn) return;
    const project = allProjects.find((p) => p.id === btn.dataset.projectId);
    openProjectModal(project);
  });

  modalClose?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // ------------------------------------------------------------------------
  // Quick Navigation Modal (Ctrl+K / Cmd+K)
  // ------------------------------------------------------------------------
  const cmdModal = document.getElementById('cmd-modal');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');

  const COMMANDS = [
    { label: 'Go to About', hint: '#about', action: () => navigateTo('#about') },
    { label: 'Go to Capabilities', hint: '#skills', action: () => navigateTo('#skills') },
    { label: 'Go to Projects', hint: '#projects', action: () => navigateTo('#projects') },
    { label: 'Go to Education', hint: '#journey', action: () => navigateTo('#journey') },
    { label: 'Go to Contact', hint: '#contact', action: () => navigateTo('#contact') },
    {
      label: 'Open GitHub Profile',
      hint: 'yashsengar-btech',
      action: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')
    },
    {
      label: 'Open LinkedIn Profile',
      hint: 'yash-sengar0107',
      action: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer')
    }
  ];

  let selectedCmdIndex = 0;
  let filteredCommands = [...COMMANDS];

  function navigateTo(hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  }

  function renderCmdList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    filteredCommands = q
      ? COMMANDS.filter(
          (c) =>
            c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
        )
      : [...COMMANDS];

    selectedCmdIndex = 0;
    cmdList.innerHTML = filteredCommands
      .map(
        (c, idx) => `
      <li class="cmd-item ${idx === 0 ? 'selected' : ''}" role="option" data-cmd-idx="${idx}">
        <span>${escapeHtml(c.label)}</span>
        <span class="cmd-item-hint">${escapeHtml(c.hint)}</span>
      </li>
    `
      )
      .join('');
  }

  function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.removeAttribute('hidden');
    cmdInput.value = '';
    renderCmdList('');
    setTimeout(() => cmdInput?.focus(), 20);
  }

  function closeCmdPalette() {
    cmdModal?.setAttribute('hidden', '');
  }

  cmdTrigger?.addEventListener('click', openCmdPalette);
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmdPalette();
  });

  cmdInput?.addEventListener('input', (e) => {
    renderCmdList(e.target.value);
  });

  cmdInput?.addEventListener('keydown', (e) => {
    const items = cmdList.querySelectorAll('.cmd-item');
    if (e.key === 'ArrowDown' && items.length > 0) {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
      items.forEach((el, i) => el.classList.toggle('selected', i === selectedCmdIndex));
    } else if (e.key === 'ArrowUp' && items.length > 0) {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('selected', i === selectedCmdIndex));
    } else if (e.key === 'Enter' && filteredCommands[selectedCmdIndex]) {
      e.preventDefault();
      const chosen = filteredCommands[selectedCmdIndex];
      closeCmdPalette();
      chosen.action();
    }
  });

  cmdList?.addEventListener('click', (e) => {
    const item = e.target.closest('.cmd-item');
    if (!item) return;
    const idx = Number(item.dataset.cmdIdx);
    const chosen = filteredCommands[idx];
    if (chosen) {
      closeCmdPalette();
      chosen.action();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal?.hasAttribute('hidden')) openCmdPalette();
      else closeCmdPalette();
    } else if (e.key === 'Escape') {
      closeCmdPalette();
      closeProjectModal();
    }
  });

  // ------------------------------------------------------------------------
  // Contact Form
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please complete all fields before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    contactForm.reset();
    showToast(`Thank you, ${name}. Your message has been received.`);
  });

  // ------------------------------------------------------------------------
  // Scroll Reveal, Active Nav Scroll-Spy & Footer Year
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spyObs.observe(sec));
  }

  // ------------------------------------------------------------------------
  // Utilities
  // ------------------------------------------------------------------------
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.removeAttribute('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.setAttribute('hidden', '');
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();

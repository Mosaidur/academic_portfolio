/**
 * Components Module
 * Dynamic UI renderers for each portfolio section.
 */

// Helper: SVG Icons map
const ICONS = {
  briefcase: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
  code: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  cpu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
  database: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
  externalLink: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
  award: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
  layout: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
  smartphone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
  server: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
  barChart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
  mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  globe: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
};

function renderHero(hero, personal) {
  const container = document.getElementById('hero-container');
  if (!container || !hero || !personal) return;

  const rolesHtml = (hero.roles || [])
    .map((role, idx) => `<span class="role-pill ${idx === 0 ? 'active' : ''}">${role}</span>`)
    .join('');

  const metrics = (personal.highlightMetrics && personal.highlightMetrics.length >= 2)
    ? personal.highlightMetrics
    : [
        { value: '80+', label: 'Projects Delivered' },
        { value: '15+', label: 'Team Members Led' }
      ];

  const resumeLink = personal.resume && personal.resume !== '#'
    ? `<a href="${personal.resume}" class="btn btn-secondary" download>Download CV</a>`
    : '';

  container.innerHTML = `
    <div class="hero-grid">
      <div class="hero-content">
        <div class="hero-eyebrow">${hero.eyebrow}</div>
        <h1 class="hero-headline">${hero.headline}</h1>
        <div class="hero-roles-banner">${rolesHtml}</div>
        <p class="hero-description">${hero.description}</p>
        <div class="hero-actions">
          <a href="${hero.primaryButton.target}" class="btn btn-primary">
            <span>${hero.primaryButton.label}</span>
            <span class="btn-icon-arrow">${ICONS.arrowRight}</span>
          </a>
          <a href="${hero.secondaryButton.target}" class="btn btn-secondary">
            <span>${hero.secondaryButton.label}</span>
          </a>
          ${resumeLink}
        </div>
        <div class="hero-availability">
          <span class="status-dot"></span>
          <span>${personal.availability}</span>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-card-wrapper">
          <div class="hero-floating-badge badge-top-right floating-subtle">
            <div class="badge-metric">${metrics[0].value}</div>
            <div class="badge-label">${metrics[0].label}</div>
          </div>
          <div class="hero-image-frame">
            <img src="${personal.profileImage}" alt="${personal.name}" class="hero-profile-img" />
          </div>
          <div class="hero-floating-badge badge-bottom-left floating-subtle-delayed">
            <div class="badge-metric">${metrics[1].value}</div>
            <div class="badge-label">${metrics[1].label}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderStats(stats) {
  const container = document.getElementById('stats-container');
  const section = document.getElementById('stats');
  if (!stats || stats.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  container.innerHTML = `
    <div class="stats-grid">
      ${stats.map(s => `
        <div class="stat-card reveal-on-scroll">
          <div class="stat-number-wrapper">
            <span class="stat-number" data-target="${s.number}">0</span>
            <span class="stat-suffix">${s.suffix}</span>
          </div>
          <div class="stat-label">${s.label}</div>
          <div class="stat-subtext">${s.subtext}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAbout(about) {
  const container = document.getElementById('about-container');
  const section = document.getElementById('about');
  if (!about) {
    if (section) section.style.display = 'none';
    return;
  }

  const paragraphsHtml = (about.paragraphs || [])
    .map(p => `<p>${p}</p>`)
    .join('');

  const highlightsHtml = (about.highlights || [])
    .map(h => `
      <div class="highlight-card reveal-on-scroll">
        <div class="highlight-icon-box">
          ${ICONS[h.icon] || ICONS.briefcase}
        </div>
        <div class="highlight-content">
          <h4>${h.title}</h4>
          <p>${h.description}</p>
        </div>
      </div>
    `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">${about.badge || 'About Me'}</div>
      <h2 class="section-title">${about.title}</h2>
      <p class="section-subtitle">${about.headline}</p>
    </div>
    <div class="about-grid">
      <div class="about-text-col reveal-on-scroll reveal-left">
        ${paragraphsHtml}
      </div>
      <div class="about-highlights-grid reveal-on-scroll reveal-right">
        ${highlightsHtml}
      </div>
    </div>
  `;
}

function renderExperience(experience) {
  const container = document.getElementById('experience-container');
  const section = document.getElementById('experience');
  if (!experience || experience.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const itemsHtml = experience.map((exp) => `
    <div class="timeline-item reveal-on-scroll">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.position}</h3>
            <span class="timeline-company">${exp.company}</span>
          </div>
          <div class="timeline-meta">
            <span class="timeline-period">${exp.period}</span>
            <span class="timeline-type-badge">${exp.type}</span>
          </div>
        </div>
        <p class="timeline-desc">${exp.description}</p>
        ${exp.responsibilities && exp.responsibilities.length ? `
          <ul class="timeline-responsibilities">
            ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
          </ul>
        ` : ''}
        <div class="tech-tag-group">
          ${(exp.technologies || []).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Career Trajectory</div>
      <h2 class="section-title">Professional Experience</h2>
      <p class="section-subtitle">Leadership, software engineering, and community building milestones.</p>
    </div>
    <div class="timeline" id="experience-timeline">
      <div class="timeline-track">
        <div class="timeline-progress-bar" id="timeline-progress-bar"></div>
      </div>
      ${itemsHtml}
    </div>
  `;
}

function renderProjects(projects, featuredProject) {
  const container = document.getElementById('projects-container');
  const section = document.getElementById('projects');
  if ((!projects || projects.length === 0) && !featuredProject) {
    if (section) section.style.display = 'none';
    return;
  }

  // Render Flagship Project
  let featuredHtml = '';
  if (featuredProject) {
    featuredHtml = `
      <div class="featured-project-card reveal-on-scroll">
        <div class="featured-grid">
          <div class="featured-visual">
            <img src="${featuredProject.image}" alt="${featuredProject.title}" loading="lazy" />
          </div>
          <div class="featured-body">
            <div class="featured-badge-row">
              <span class="featured-badge">${featuredProject.badge || 'Flagship Ecosystem'}</span>
              <span class="featured-category">${featuredProject.category} • ${featuredProject.year}</span>
            </div>
            <h3 class="featured-title">${featuredProject.title}</h3>
            <div class="featured-subtitle">${featuredProject.subtitle}</div>
            <p class="featured-desc">${featuredProject.description}</p>
            <ul class="featured-highlights">
              ${(featuredProject.highlights || []).map(h => `<li>${h}</li>`).join('')}
            </ul>
            <div class="tech-tag-group" style="margin-bottom: 1.25rem;">
              ${(featuredProject.technologies || []).map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="featured-footer">
              <span style="font-size: 0.8125rem; color: var(--text-muted); font-weight: 600;">Role: ${featuredProject.role}</span>
              <a href="#contact" class="btn btn-sm btn-primary">
                <span>Discuss Project</span>
                <span class="btn-icon-arrow">${ICONS.arrowRight}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Extract Categories
  const categories = ['All', ...new Set((projects || []).map(p => p.category))];
  const filterHtml = `
    <div class="project-filter-bar reveal-on-scroll">
      ${categories.map((c, i) => `
        <button class="filter-btn ${i === 0 ? 'active' : ''}" data-category="${c}">${c}</button>
      `).join('')}
    </div>
  `;

  // Render Grid
  const gridHtml = `
    <div class="projects-grid" id="projects-items-grid">
      ${(projects || []).map(p => `
        <div class="project-card reveal-on-scroll" data-category="${p.category}">
          <div class="project-img-wrapper">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
          </div>
          <div class="project-card-body">
            <div class="project-category-tag">${p.category} • ${p.year}</div>
            <h3 class="project-card-title">${p.title}</h3>
            <p class="project-card-desc">${p.description}</p>
            <div class="tech-tag-group" style="margin-bottom: 1rem;">
              ${(p.technologies || []).map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="project-card-footer">
              <span style="font-size: 0.75rem; color: var(--text-muted);">Role: ${p.role}</span>
              <div class="project-links">
                <a href="#contact" class="project-link-btn">
                  <span>Inquire</span>
                  ${ICONS.externalLink}
                </a>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Case Studies & Execution</div>
      <h2 class="section-title">Engineered Solutions</h2>
      <p class="section-subtitle">Real-world applications across mobile, web, predictive data science, and enterprise ecosystems.</p>
    </div>
    ${featuredHtml}
    ${filterHtml}
    ${gridHtml}
  `;

  // Attach filter event listeners
  const filterButtons = container.querySelectorAll('.filter-btn');
  const projectCards = container.querySelectorAll('#projects-items-grid .project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.getAttribute('data-category');
      projectCards.forEach(card => {
        if (selected === 'All' || card.getAttribute('data-category') === selected) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function renderResearch(research) {
  const container = document.getElementById('research-container');
  const section = document.getElementById('research');
  if (!research || research.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const itemsHtml = research.map(r => `
    <div class="research-card reveal-on-scroll">
      <div class="research-badge-row">
        <span class="research-area-badge">${r.area}</span>
        <span class="research-status">${r.status}</span>
      </div>
      <h3 class="research-title">${r.title}</h3>
      <div class="research-institution">${r.institution} • ${r.period}</div>
      <p class="research-desc">${r.description}</p>
      <div class="research-methodology">
        <strong>Methodology:</strong> ${r.methodology}
      </div>
      <div class="tech-tag-group">
        ${(r.technologies || []).map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Academic & Applied Research</div>
      <h2 class="section-title">Research & Exploration</h2>
      <p class="section-subtitle">Investigating predictive intelligence, agentic automation, and health informatics.</p>
    </div>
    <div class="research-grid">
      ${itemsHtml}
    </div>
  `;
}

function renderSkills(skills) {
  const container = document.getElementById('skills-container');
  const section = document.getElementById('skills');
  if (!skills) {
    if (section) section.style.display = 'none';
    return;
  }

  const skillCategories = [
    { title: "Software Engineering & Development", icon: "code", items: skills.softwareEngineering },
    { title: "Web Development", icon: "layout", items: skills.webDevelopment },
    { title: "Project Management & Business Analysis", icon: "briefcase", items: skills.projectManagement },
    { title: "AI, ML, Data Analysis & Research", icon: "cpu", items: skills.aiMl },
    { title: "Professional & Digital Skills", icon: "award", items: skills.professional },
    { title: "Languages", icon: "globe", items: skills.languages }
  ];

  const cardsHtml = skillCategories
    .filter(cat => cat.items && cat.items.length > 0)
    .map(cat => `
      <div class="skills-category-card reveal-on-scroll">
        <div class="skills-card-header">
          <div class="skills-category-icon">${ICONS[cat.icon] || ICONS.code}</div>
          <h3 class="skills-category-title">${cat.title}</h3>
        </div>
        <div class="skills-pills-wrap">
          ${cat.items.map(item => `
            <span class="skill-pill">
              <span class="skill-level-dot"></span>
              <span>${item.name}</span>
            </span>
          `).join('')}
        </div>
      </div>
    `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Technical Breadth</div>
      <h2 class="section-title">Skills & Capabilities</h2>
      <p class="section-subtitle">A balanced matrix of technical engineering, team orchestration, and research competencies.</p>
    </div>
    <div class="skills-category-grid">
      ${cardsHtml}
    </div>
  `;
}

function renderLeadership(leadership) {
  const container = document.getElementById('leadership-container');
  const section = document.getElementById('leadership');
  if (!leadership || leadership.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const itemsHtml = leadership.map(item => `
    <div class="leadership-card reveal-on-scroll">
      <span class="leadership-role-tag">${item.role}</span>
      <h3 class="leadership-event-title">${item.event}</h3>
      <div class="leadership-org">${item.organization} • ${item.period}</div>
      <p class="leadership-desc">${item.description}</p>
      <div class="leadership-scope">
        ${ICONS.award}
        <span>Scale: ${item.scope}</span>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Community & Leadership</div>
      <h2 class="section-title">Event Leadership & Judging</h2>
      <p class="section-subtitle">Directing national technology summits, hackathons, olympiads, and competitive judging panels.</p>
    </div>
    <div class="leadership-grid">
      ${itemsHtml}
    </div>
  `;
}

function renderRecommendations(recommendations) {
  const container = document.getElementById('recommendations-container');
  const section = document.getElementById('recommendations');
  if (!recommendations || recommendations.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const itemsHtml = recommendations.map(rec => `
    <div class="recommendation-card reveal-on-scroll">
      <div>
        <div class="quote-icon-mark">“</div>
        <p class="recommendation-quote">${rec.quote}</p>
      </div>
      <div class="recommender-profile">
        <h4 class="recommender-name">${rec.name}</h4>
        <div class="recommender-role">${rec.role}</div>
        <div class="recommender-affiliation">${rec.affiliation}</div>
        ${rec.letterUrl ? `
          <a href="${rec.letterUrl}" target="_blank" rel="noopener noreferrer" class="recommendation-link">
            <span>View Recommendation Letter</span>
            ${ICONS.externalLink}
          </a>
        ` : ''}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">References</div>
      <h2 class="section-title">Academic & Professional References</h2>
      <p class="section-subtitle">Official recommendations from academic leaders, professors, and department deans.</p>
    </div>
    <div class="recommendations-grid">
      ${itemsHtml}
    </div>
  `;
}

function renderEducation(education, awards, certifications) {
  const container = document.getElementById('education-container');
  const section = document.getElementById('education');
  if ((!education || education.length === 0) && (!awards || awards.length === 0)) {
    if (section) section.style.display = 'none';
    return;
  }

  const eduHtml = (education || []).map(edu => `
    <div class="edu-card reveal-on-scroll">
      <h3 class="edu-degree">${edu.degree}</h3>
      <div class="edu-institution">${edu.institution}</div>
      <div class="edu-meta">${edu.period} • ${edu.location} • <strong style="color: var(--accent-cyan);">${edu.eqfLevel}</strong></div>
      ${edu.highlights ? `<p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.75rem;">${edu.highlights}</p>` : ''}
      <div class="tech-tag-group">
        ${(edu.keySubjects || []).map(s => `<span class="tech-tag">${s}</span>`).join('')}
      </div>
    </div>
  `).join('');

  const awardsHtml = (awards || []).map(award => `
    <div class="award-item reveal-on-scroll">
      <div class="award-trophy-icon">${ICONS.award}</div>
      <div>
        <h4 class="award-title">${award.title}</h4>
        <div class="award-org">${award.competition} • ${award.date}</div>
        <p class="award-desc">${award.description}</p>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Academic Credentials</div>
      <h2 class="section-title">Education & Honours</h2>
      <p class="section-subtitle">Academic foundations, competitive programming achievements, and merit awards.</p>
    </div>
    <div class="edu-awards-grid">
      <div>
        <h3 style="font-family: var(--font-heading); font-size: 1.35rem; color: var(--text-primary); margin-bottom: 1.5rem;">Academic Background</h3>
        ${eduHtml}
      </div>
      <div>
        <h3 style="font-family: var(--font-heading); font-size: 1.35rem; color: var(--text-primary); margin-bottom: 1.5rem;">Honours & Awards</h3>
        ${awardsHtml}
      </div>
    </div>
    ${(certifications && certifications.length) ? `
      <div class="certs-block">
        <h3 style="font-family: var(--font-heading); font-size: 1.35rem; color: var(--text-primary); margin-bottom: 1.5rem;">Certifications & Training</h3>
        <div class="certs-grid">
          ${certifications.map(cert => `
            <div class="edu-card reveal-on-scroll">
              <h3 class="edu-degree">${cert.title}</h3>
              <div class="edu-institution">${cert.organization}</div>
              <div class="edu-meta">${cert.date}${cert.duration ? ` • ${cert.duration}` : ''}</div>
              <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0;">${cert.description}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

function renderServices(services) {
  const container = document.getElementById('services-container');
  const section = document.getElementById('services');
  if (!services || services.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }

  const itemsHtml = services.map(s => `
    <div class="service-card reveal-on-scroll">
      <div class="service-icon-box">${ICONS[s.icon] || ICONS.layout}</div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.description}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="section-header reveal-on-scroll">
      <div class="section-badge">Offerings</div>
      <h2 class="section-title">Consulting & Services</h2>
      <p class="section-subtitle">Specialized technical and management capabilities for enterprises, startups, and academic ventures.</p>
    </div>
    <div class="services-grid">
      ${itemsHtml}
    </div>
  `;
}

function renderContact(contact, personal) {
  const container = document.getElementById('contact-container');
  if (!container || !contact) return;

  const socialLinks = contact.socialLinks || {};

  container.innerHTML = `
    <div class="contact-grid">
      <div class="contact-info-col reveal-on-scroll reveal-left">
        <div class="section-badge">Get In Touch</div>
        <h3>${contact.headline}</h3>
        <p>${contact.subheadline}</p>

        <div class="contact-details-list">
          <div class="contact-detail-item">
            <div class="contact-icon-circle">${ICONS.mail}</div>
            <div>
              <div class="contact-detail-label">Direct Email</div>
              <a href="mailto:${contact.email}" class="contact-detail-value">${contact.email}</a>
            </div>
          </div>
          <div class="contact-detail-item">
            <div class="contact-icon-circle">${ICONS.phone}</div>
            <div>
              <div class="contact-detail-label">Phone</div>
              <span class="contact-detail-value">${contact.phone}</span>
            </div>
          </div>
          <div class="contact-detail-item">
            <div class="contact-icon-circle">${ICONS.mapPin}</div>
            <div>
              <div class="contact-detail-label">Location</div>
              <span class="contact-detail-value">${contact.location}</span>
            </div>
          </div>
        </div>

        <div class="social-links-row">
          ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn">${ICONS.linkedin}</a>` : ''}
          ${socialLinks.github ? `<a href="${socialLinks.github}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub">${ICONS.github}</a>` : ''}
          ${socialLinks.whatsapp ? `<a href="${socialLinks.whatsapp}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="WhatsApp">${ICONS.whatsapp}</a>` : ''}
          ${socialLinks.website ? `<a href="${socialLinks.website}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Website">${ICONS.globe}</a>` : ''}
        </div>
      </div>

      <div class="contact-form-card reveal-on-scroll reveal-right">
        <form id="contact-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="contact-name" class="form-label">Full Name *</label>
              <input type="text" id="contact-name" class="form-input" placeholder="e.g. Sarah Jenkins" required />
            </div>
            <div class="form-group">
              <label for="contact-email" class="form-label">Email Address *</label>
              <input type="email" id="contact-email" class="form-input" placeholder="e.g. sarah@company.com" required />
            </div>
          </div>
          <div class="form-group">
            <label for="contact-subject" class="form-label">Subject *</label>
            <input type="text" id="contact-subject" class="form-input" placeholder="e.g. Project Consultation / Engineering Role" required />
          </div>
          <div class="form-group">
            <label for="contact-message" class="form-label">Message *</label>
            <textarea id="contact-message" class="form-textarea" placeholder="Describe your project, timeline, or discussion topic..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            <span>Send Message</span>
            <span class="btn-icon-arrow">${ICONS.arrowRight}</span>
          </button>
          <div id="form-feedback" class="form-status-msg"></div>
        </form>
      </div>
    </div>
  `;
}

function renderFooter(personal) {
  const container = document.getElementById('footer-container');
  if (!container || !personal) return;

  const currentYear = new Date().getFullYear();

  container.innerHTML = `
    <div class="footer-top-grid">
      <div class="footer-brand">
        <h4>${personal.name}</h4>
        <p>${personal.tagline}</p>
      </div>
      <div class="footer-col">
        <h5>Quick Navigation</h5>
        <ul class="footer-links-list">
          <li><a href="#about">About Overview</a></li>
          <li><a href="#experience">Experience Timeline</a></li>
          <li><a href="#projects">Engineered Projects</a></li>
          <li><a href="#research">Research &amp; Exploration</a></li>
          <li><a href="#recommendations">References</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Connect</h5>
        <ul class="footer-links-list">
          <li><a href="mailto:${personal.email}">Email Directly</a></li>
          <li><a href="#contact">Send a Message</a></li>
          <li><a href="#hero">Back to Top</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div>&copy; ${currentYear} ${personal.name}. All rights reserved.</div>
      <div>Designed for Technology, Engineering &amp; Research Excellence.</div>
    </div>
  `;
}

// Expose globally
window.Components = {
  renderHero,
  renderStats,
  renderAbout,
  renderExperience,
  renderProjects,
  renderResearch,
  renderSkills,
  renderLeadership,
  renderRecommendations,
  renderEducation,
  renderServices,
  renderContact,
  renderFooter
};

/**
 * Main Application Orchestrator
 * Mosaidur Rahman Asif Portfolio
 */

// SVG Icons for Theme Toggle
const THEME_ICONS = {
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
};

/**
 * Initialize Theme System
 */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Default to dark theme
  const currentTheme = storedTheme || (systemPrefersDark ? 'dark' : 'dark');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeButton(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeButton(newTheme);
    });
  }
}

function updateThemeButton(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.innerHTML = theme === 'dark' ? THEME_ICONS.sun : THEME_ICONS.moon;
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }
}

/**
 * Handle Contact Form Validation & Submission
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !subject || !message) {
      feedback.className = 'form-status-msg error';
      feedback.textContent = 'Please fill out all required fields before submitting.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.className = 'form-status-msg error';
      feedback.textContent = 'Please enter a valid email address.';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending Message...</span>`;

    setTimeout(() => {
      feedback.className = 'form-status-msg success';
      feedback.textContent = `Thank you, ${name}! Your message has been received. I will get back to you shortly.`;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      setTimeout(() => {
        feedback.style.display = 'none';
      }, 6000);
    }, 1000);
  });
}

/**
 * Main App Entry Point
 */
async function initApp() {
  initTheme();

  const dataLoader = window.DataLoader;
  const components = window.Components;

  if (!dataLoader || !components) {
    console.error('Required modules DataLoader or Components not loaded.');
    return;
  }

  const data = await dataLoader.loadPortfolioData();
  if (!data) return;

  // Render All Dynamic Sections
  components.renderHero(data.hero, data.personal);
  components.renderStats(data.stats);
  components.renderAbout(data.about);
  components.renderExperience(data.experience);
  components.renderProjects(data.projects, data.featuredProject);
  components.renderResearch(data.research);
  components.renderSkills(data.skills);
  components.renderLeadership(data.leadershipVolunteering);
  components.renderEducation(data.education, data.honoursAwards, data.certifications);
  components.renderRecommendations(data.recommendations);
  components.renderServices(data.services);
  components.renderContact(data.contact, data.personal);
  components.renderFooter(data.personal);

  // Initialize Interactive Handlers
  if (window.Navigation && window.Navigation.initNavigation) {
    window.Navigation.initNavigation();
  }
  if (window.Animations && window.Animations.initAnimations) {
    window.Animations.initAnimations();
  }
  initContactForm();
}

// Boot application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

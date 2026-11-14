/**
 * Data Loader Module
 * Loads portfolio data from data/portfolio.json (when hosted) or window.PORTFOLIO_DATA (when opened locally).
 * Injects dynamic Google-compliant SEO structured schema.
 */

async function loadPortfolioData() {
  let data = null;

  // 1. If running over http/https, attempt to fetch live data/portfolio.json
  if (window.location.protocol.startsWith('http')) {
    try {
      const response = await fetch('data/portfolio.json');
      if (response.ok) {
        data = await response.json();
      }
    } catch (e) {
      console.warn('Live fetch failed, falling back to embedded data object:', e);
    }
  }

  // 2. Fallback to window.PORTFOLIO_DATA (for direct file:// execution or fetch fallback)
  if (!data && typeof window.PORTFOLIO_DATA !== 'undefined') {
    data = window.PORTFOLIO_DATA;
  }

  if (data) {
    injectPersonSchema(data);
    return data;
  }

  // 3. Fallback error rendering if no data is found
  renderErrorFallback();
  return null;
}

/**
 * Injects Google-compliant Person JSON-LD schema dynamically
 */
function injectPersonSchema(data) {
  if (!data || !data.personal) return;
  
  const p = data.personal;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": p.name,
    "alternateName": p.shortName,
    "jobTitle": p.role,
    "description": p.tagline,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dhaka",
      "addressCountry": "BD"
    },
    "knowsAbout": [
      "Software Engineering",
      "Project Management",
      "Mobile Application Development (Flutter)",
      "Artificial Intelligence",
      "Data Science",
      "Predictive Analytics"
    ],
    "sameAs": [
      data.contact?.socialLinks?.linkedin || "",
      data.contact?.socialLinks?.github || "",
      data.contact?.socialLinks?.facebook || ""
    ].filter(Boolean)
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

/**
 * Renders user-friendly message if data is completely missing
 */
function renderErrorFallback() {
  const main = document.querySelector('main');
  if (main) {
    main.innerHTML = `
      <section class="section" style="min-height: 80vh; display: flex; align-items: center; justify-content: center;">
        <div class="container" style="text-align: center; max-width: 600px;">
          <div class="section-badge">Configuration Notice</div>
          <h2 class="section-title">Portfolio Data Unavailable</h2>
          <p class="section-subtitle" style="margin-bottom: 2rem;">
            Unable to load profile data from <code>data/portfolio.json</code>. Please verify data configuration.
          </p>
          <button onclick="window.location.reload()" class="btn btn-primary">
            Retry Loading
          </button>
        </div>
      </section>
    `;
  }
}

// Expose globally for classic script loading & export for ES modules
window.DataLoader = { loadPortfolioData };

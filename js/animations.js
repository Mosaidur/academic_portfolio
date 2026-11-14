/**
 * Animations Module
 * Scroll reveal triggers, stat number counters, scroll progress tracking,
 * and experience timeline dynamic scroll animations.
 */

function initAnimations() {
  // 1. Top Reading Scroll Progress Bar & Back to Top Button
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  function updateScrollMetrics() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', updateScrollMetrics, { passive: true });
  updateScrollMetrics();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 2. IntersectionObserver for General Scroll Reveals
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // 3. Stat Number Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    statNumbers.forEach(num => counterObserver.observe(num));
  } else {
    statNumbers.forEach(num => {
      num.textContent = num.getAttribute('data-target') || '0';
    });
  }

  // 4. Experience Timeline Dynamic Scroll Progress & Active Step Highlighting
  const timeline = document.getElementById('experience-timeline');
  const timelineProgress = document.getElementById('timeline-progress-bar');
  const timelineItems = document.querySelectorAll('.timeline-item');

  function updateTimelineScroll() {
    if (!timeline || !timelineProgress || timelineItems.length === 0) return;

    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Start filling when timeline top approaches 70% viewport height
    const startTrigger = windowHeight * 0.70;
    const scrollDistance = startTrigger - rect.top;
    const totalHeight = rect.height;

    let progressPercent = (scrollDistance / totalHeight) * 100;
    progressPercent = Math.max(0, Math.min(100, progressPercent));

    timelineProgress.style.height = `${progressPercent}%`;

    // Highlight individual timeline items as user scrolls through them
    timelineItems.forEach(item => {
      const itemRect = item.getBoundingClientRect();
      const itemTriggerPoint = itemRect.top + itemRect.height * 0.25;

      if (itemTriggerPoint < windowHeight * 0.75) {
        item.classList.add('active-timeline-item');
      } else {
        item.classList.remove('active-timeline-item');
      }
    });
  }

  window.addEventListener('scroll', updateTimelineScroll, { passive: true });
  updateTimelineScroll();
}

/**
 * Smoothly animates number counter up to target integer
 */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  if (isNaN(target)) return;

  const duration = 1800; // ms
  const frameRate = 1000 / 60;
  const totalFrames = Math.round(duration / frameRate);
  let currentFrame = 0;

  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const counter = setInterval(() => {
    currentFrame++;
    const progress = easeOutQuart(currentFrame / totalFrames);
    const currentValue = Math.round(target * progress);

    el.textContent = currentValue;

    if (currentFrame >= totalFrames) {
      el.textContent = target;
      clearInterval(counter);
    }
  }, frameRate);
}

window.Animations = { initAnimations };

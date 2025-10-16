// Configuration object
const defaultConfig = {
  site_title: "NeoForge",
  tagline: "Forging Digital Realities",
  luxury_title: "Premium Experiences",
  creative_title: "Infinite Imagination",
  tech_title: "Future Technology"
};

let currentPage = 0;
const totalPages = 4;
let isAnimating = false;

// Custom cursor
const cursor = document.querySelector('.cursor');
const cursorTrails = [];

// Create cursor trails
for (let i = 0; i < 10; i++) {
  const trail = document.createElement('div');
  trail.className = 'cursor-trail';
  document.body.appendChild(trail);
  cursorTrails.push({
    element: trail,
    x: 0,
    y: 0
  });
}

let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX - 10 + 'px';
  cursor.style.top = mouseY - 10 + 'px';
});

// Animate cursor trails
function animateTrails() {
  cursorTrails.forEach((trail, index) => {
    const delay = index * 0.1;
    trail.x += (mouseX - trail.x) * (0.1 - delay * 0.01);
    trail.y += (mouseY - trail.y) * (0.1 - delay * 0.01);

    trail.element.style.left = trail.x - 2 + 'px';
    trail.element.style.top = trail.y - 2 + 'px';
    trail.element.style.opacity = (1 - index * 0.1);
  });

  requestAnimationFrame(animateTrails);
}
animateTrails();

// Particle system
function createParticles(containerId, count = 50) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
    container.appendChild(particle);
  }
}

// Initialize particles for all pages
for (let i = 0; i < totalPages; i++) {
  createParticles(`particles-${i}`, 30);
}

// Navigation functions
function navigateToPage(pageIndex) {
  if (isAnimating || pageIndex === currentPage || pageIndex < 0 || pageIndex >= totalPages) return;

  isAnimating = true;

  const currentPageEl = document.getElementById(`page-${currentPage}`);
  const targetPageEl = document.getElementById(`page-${pageIndex}`);

  // Update navigation states
  document.querySelectorAll('.nav-item').forEach((item, index) => {
    item.classList.toggle('active', index === pageIndex);
  });

  document.querySelectorAll('.indicator-dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === pageIndex);
  });

  // Animate page transition
  if (pageIndex > currentPage) {
    currentPageEl.classList.add('prev');
    targetPageEl.style.transform = 'translateX(100%)';
  } else {
    currentPageEl.style.transform = 'translateX(100%)';
    targetPageEl.classList.add('prev');
    targetPageEl.style.transform = 'translateX(-100%)';
  }

  currentPageEl.classList.remove('active');

  setTimeout(() => {
    targetPageEl.classList.add('active');
    targetPageEl.classList.remove('prev');
    targetPageEl.style.transform = 'translateX(0)';

    setTimeout(() => {
      currentPageEl.style.transform = '';
      currentPageEl.classList.remove('prev');
      isAnimating = false;
    }, 1000);
  }, 50);

  currentPage = pageIndex;
}

// Event listeners
document.querySelectorAll('.nav-item').forEach((item, index) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navigateToPage(index);
  });
});

document.querySelectorAll('.indicator-dot').forEach((dot, index) => {
  dot.addEventListener('click', () => {
    navigateToPage(index);
  });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    navigateToPage((currentPage + 1) % totalPages);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    navigateToPage((currentPage - 1 + totalPages) % totalPages);
  }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - next page
      navigateToPage((currentPage + 1) % totalPages);
    } else {
      // Swipe right - previous page
      navigateToPage((currentPage - 1 + totalPages) % totalPages);
    }
  }
}

// Hover effects for interactive elements
document.querySelectorAll('.creative-card, .tech-item, .cta-button').forEach(element => {
  element.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2)';
  });

  element.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
  });
});

// Element SDK Integration
async function render(config) {
  // Update site title
  const siteTitleElements = [
    document.getElementById('site-title'),
    document.getElementById('site-title-hero')
  ];
  siteTitleElements.forEach(el => {
    if (el) el.textContent = config.site_title || defaultConfig.site_title;
  });

  // Update tagline
  const taglineEl = document.getElementById('hero-tagline');
  if (taglineEl) taglineEl.textContent = config.tagline || defaultConfig.tagline;

  // Update section titles
  const luxuryTitleEl = document.getElementById('luxury-title');
  if (luxuryTitleEl) luxuryTitleEl.textContent = config.luxury_title || defaultConfig.luxury_title;

  const creativeTitleEl = document.getElementById('creative-title');
  if (creativeTitleEl) creativeTitleEl.textContent = config.creative_title || defaultConfig.creative_title;

  const techTitleEl = document.getElementById('tech-title');
  if (techTitleEl) techTitleEl.textContent = config.tech_title || defaultConfig.tech_title;
}

function mapToCapabilities(config) {
  return {
    recolorables: [],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined
  };
}

function mapToEditPanelValues(config) {
  return new Map([
    ["site_title", config.site_title || defaultConfig.site_title],
    ["tagline", config.tagline || defaultConfig.tagline],
    ["luxury_title", config.luxury_title || defaultConfig.luxury_title],
    ["creative_title", config.creative_title || defaultConfig.creative_title],
    ["tech_title", config.tech_title || defaultConfig.tech_title]
  ]);
}

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    render,
    mapToCapabilities,
    mapToEditPanelValues
  });
}

// Initial render
render(defaultConfig);

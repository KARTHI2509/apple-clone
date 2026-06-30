/* Apple Clone Interaction Script */

// Importing global style
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  setupNavigationDrawers();
  setupSearchOverlay();
  setupShoppingBagMenu();
  setupTVCarousel();
  setupFooterAccordions();
  setupMobileMenu();
  setupScrollAnimations();
});

/* 1. NAVIGATION FLYOUT DRAWERS */
function setupNavigationDrawers() {
  const globalNav = document.getElementById('globalnav');
  const drawersContainer = document.getElementById('globalnav-drawers');
  const curtain = document.getElementById('globalnav-curtain');
  const navItems = document.querySelectorAll('.globalnav-item[data-flyout]');
  const flyoutDrawers = document.querySelectorAll('.flyout-drawer');
  
  let hoverTimeout;
  let activeFlyout = null;

  // Register hover event on nav elements
  navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimeout);
      const flyoutName = item.getAttribute('data-flyout');
      openFlyout(flyoutName);
    });

    item.addEventListener('mouseleave', () => {
      startCloseTimeout();
    });
  });

  drawersContainer.addEventListener('mouseenter', () => {
    clearTimeout(hoverTimeout);
  });

  drawersContainer.addEventListener('mouseleave', () => {
    startCloseTimeout();
  });

  curtain.addEventListener('mouseenter', () => {
    closeAllFlyouts();
  });

  function openFlyout(name) {
    // Hide previous drawers
    flyoutDrawers.forEach(drawer => drawer.classList.remove('active'));
    
    const targetDrawer = document.getElementById(`drawer-${name}`);
    if (targetDrawer) {
      targetDrawer.classList.add('active');
      drawersContainer.classList.add('active');
      curtain.classList.add('active');
      activeFlyout = name;
    } else {
      closeAllFlyouts();
    }
  }

  function startCloseTimeout() {
    hoverTimeout = setTimeout(() => {
      closeAllFlyouts();
    }, 300);
  }

  function closeAllFlyouts() {
    drawersContainer.classList.remove('active');
    curtain.classList.remove('active');
    flyoutDrawers.forEach(drawer => drawer.classList.remove('active'));
    activeFlyout = null;
  }
}

/* 2. GLOBAL SEARCH OVERLAY */
function setupSearchOverlay() {
  const searchBtn = document.getElementById('globalnav-search-button');
  const searchOverlay = document.getElementById('globalnav-search-overlay');
  const closeBtn = document.getElementById('globalnav-search-close');
  const searchInput = document.getElementById('globalnav-search-input');

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      searchOverlay.classList.add('active');
      setTimeout(() => searchInput.focus(), 150);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
      searchInput.value = '';
    });
  }

  // Prevent clicks within search container from closing it
  searchOverlay.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Close search overlay if clicking anywhere else
  document.addEventListener('click', () => {
    if (searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  });
}

/* 3. SHOPPING BAG MENU DROPDOWN */
function setupShoppingBagMenu() {
  const bagBtn = document.getElementById('globalnav-bag-button');
  const bagMenu = document.getElementById('globalnav-bag-menu');

  if (bagBtn && bagMenu) {
    bagBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      bagMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', () => {
      bagMenu.classList.remove('active');
    });

    // Prevent menu clicks from propagating
    bagMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }
}

/* 4. APPLE TV+ CAROUSEL SLIDESHOW */
function setupTVCarousel() {
  const slider = document.getElementById('carousel-slider');
  const slides = document.querySelectorAll('.carousel-slide');
  const dotItems = document.querySelectorAll('.dot-item');
  const playPauseBtn = document.getElementById('carousel-playpause-btn');
  const iconPause = playPauseBtn.querySelector('.icon-pause');
  const iconPlay = playPauseBtn.querySelector('.icon-play');

  let currentIndex = 0;
  let autoplayInterval;
  let isPlaying = true;
  const slideDuration = 5000; // 5 seconds
  let slideStartTime = Date.now();
  let remainingTime = slideDuration;

  if (!slider || slides.length === 0) return;

  function updateCarousel(index) {
    currentIndex = index;
    
    // Shift slider by calculating pixel translation (centers slides dynamically)
    const activeSlide = slides[currentIndex];
    const slideWidth = activeSlide.offsetWidth;
    const gap = 20; // Matches CSS gap
    const offset = -currentIndex * (slideWidth + gap);
    slider.style.transform = `translateX(${offset}px)`;

    // Toggle active classes
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update dots
    dotItems.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Reset start time for the timers
    slideStartTime = Date.now();
    remainingTime = slideDuration;
  }

  function startAutoplay() {
    clearTimeout(autoplayInterval);
    autoplayInterval = setTimeout(() => {
      let nextIndex = (currentIndex + 1) % slides.length;
      updateCarousel(nextIndex);
      if (isPlaying) startAutoplay();
    }, remainingTime);
  }

  function pauseAutoplay() {
    isPlaying = false;
    clearTimeout(autoplayInterval);
    
    // Calculate remaining duration
    const elapsed = Date.now() - slideStartTime;
    remainingTime = Math.max(0, remainingTime - elapsed);

    // Switch Icons
    iconPause.classList.add('hidden');
    iconPlay.classList.remove('hidden');
    playPauseBtn.setAttribute('aria-label', 'Play endless entertainment gallery');

    // Pause CSS animation on dot timer
    const activeTimer = document.querySelector('.dot-item.active .dot-timer');
    if (activeTimer) {
      activeTimer.style.animationPlayState = 'paused';
    }
  }

  function resumeAutoplay() {
    isPlaying = true;
    slideStartTime = Date.now();
    
    // Switch Icons
    iconPause.classList.remove('hidden');
    iconPlay.classList.add('hidden');
    playPauseBtn.setAttribute('aria-label', 'Pause endless entertainment gallery');

    const activeTimer = document.querySelector('.dot-item.active .dot-timer');
    if (activeTimer) {
      activeTimer.style.animationPlayState = 'running';
    }

    startAutoplay();
  }

  // Play/Pause Click listener
  playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseAutoplay();
    } else {
      resumeAutoplay();
    }
  });

  // Dot Click listeners
  dotItems.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      remainingTime = slideDuration;
      updateCarousel(idx);
      if (isPlaying) {
        startAutoplay();
      } else {
        // Keeps it paused but updates indices
        pauseAutoplay();
      }
    });
  });

  // Start initial play state
  updateCarousel(0);
  startAutoplay();
}

/* 5. FOOTER RESPONSIVE ACCORDIONS */
function setupFooterAccordions() {
  const headers = document.querySelectorAll('.directory-column h3');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      // Toggle the active state on the column container
      const column = header.parentElement;
      
      // Close other accordions
      document.querySelectorAll('.directory-column').forEach(col => {
        if (col !== column) {
          col.classList.remove('active');
        }
      });

      column.classList.toggle('active');
    });
  });
}

/* 6. MOBILE NAVIGATION MENU TOGGLE */
function setupMobileMenu() {
  const menuTriggerBtn = document.getElementById('globalnav-menutrigger-button');
  const globalNav = document.getElementById('globalnav');
  const navList = document.getElementById('globalnav-list');

  if (menuTriggerBtn && navList) {
    menuTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = menuTriggerBtn.classList.toggle('active');
      navList.classList.toggle('active');
      globalNav.classList.toggle('menu-open');
      document.body.classList.toggle('noscroll', isActive);
      
      // Toggle aria-label exactly like live site
      menuTriggerBtn.setAttribute('aria-label', isActive ? 'Close' : 'Menu');
    });

    // Close mobile menu if window is resized above mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        menuTriggerBtn.classList.remove('active');
        navList.classList.remove('active');
        globalNav.classList.remove('menu-open');
        document.body.classList.remove('noscroll');
      }
    });
  }
}

/* 7. SCROLL-DRIVEN ENTRANCE ANIMATIONS */
function setupScrollAnimations() {
  const animatedElements = document.querySelectorAll('.scroll-animate');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.15 // trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // only animate once
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported: animate all immediately
    animatedElements.forEach(el => el.classList.add('animated'));
  }
}

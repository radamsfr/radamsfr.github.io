
// ==================================================
// Theme Toggle
// ==================================================

function initThemeToggle() {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');

  if (!toggle) return;

  function updateLabel() {
    const isLight = root.dataset.theme === 'light';

    toggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark mode' : 'Switch to light mode'
    );
  }

  updateLabel();

  toggle.addEventListener('click', () => {
    root.dataset.theme =
      root.dataset.theme === 'light' ? 'dark' : 'light';

    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // Theme switching still works without localStorage.
    }

    updateLabel();
  });
}


// ==================================================
// Project Video Previews
// ==================================================

function initProjectPreviews() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  for (const media of document.querySelectorAll('.project-media')) {
    const video = media.querySelector('video');

    if (!video) continue;

    function play() {
      if (!reducedMotion.matches) {
        video.play().catch(() => {});
      }
    }

    function pause() {
      if (!media.matches(':hover, :focus')) {
        video.pause();
      }
    }

    media.addEventListener('mouseenter', play);
    media.addEventListener('focus', play);
    media.addEventListener('mouseleave', pause);
    media.addEventListener('blur', pause);
  }
}


// ==================================================
// Link Behavior
// ==================================================

function initLinks() {
  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');

    if (
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href === '/'
    ) {
      continue;
    }

    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}


// ==================================================
// Analytics
// ==================================================

function initAnalytics() {
  document.getElementById('cv-link')?.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      gtag('event', 'cv_click');
    }
  });
}


// ==================================================
// Hobby Photo Galleries
// ==================================================

function initHobbyGalleries() {
  const canHover = window.matchMedia('(hover: hover)');
  const galleries = [];

  for (const hobby of document.querySelectorAll('.hobby')) {
    const trigger = hobby.querySelector('.hobby-trigger');
    const gallery = hobby.querySelector('.hobby-gallery');

    if (!trigger || !gallery) continue;

    function setOpen(open) {
      hobby.classList.toggle('open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }

    galleries.push({ hobby, setOpen });
    setOpen(false);

    // Desktop hover
    hobby.addEventListener('mouseenter', () => {
      if (canHover.matches) setOpen(true);
    });

    hobby.addEventListener('mouseleave', () => {
      if (canHover.matches) setOpen(false);
    });

    // Mobile taps and keyboard activation
    trigger.addEventListener('click', event => {
      const pointerHover =
        event.detail > 0 &&
        canHover.matches &&
        hobby.matches(':hover');

      setOpen(pointerHover || !hobby.classList.contains('open'));
    });

    // Close when keyboard focus leaves the gallery
    hobby.addEventListener('focusout', event => {
      if (
        !hobby.contains(event.relatedTarget) &&
        !hobby.matches(':hover')
      ) {
        setOpen(false);
      }
    });
  }

  if (!galleries.length) return;

  // Close when clicking outside
  document.addEventListener('click', event => {
    for (const { hobby, setOpen } of galleries) {
      if (!hobby.contains(event.target)) {
        setOpen(false);
      }
    }
  });

  // Close when pressing Escape
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;

    for (const { setOpen } of galleries) {
      setOpen(false);
    }
  });
}


// ==================================================
// Initialization
// ==================================================

function init() {
  initThemeToggle();
  initProjectPreviews();
  initLinks();
  initAnalytics();
  initHobbyGalleries();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
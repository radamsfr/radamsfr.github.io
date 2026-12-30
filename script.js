const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
function updateThemeLabel() {
  toggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeLabel();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  updateThemeLabel();
});
for (const media of document.querySelectorAll('.project-media')) {
  const video = media.querySelector('video');
  if (!video) continue;
  const play = () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {}); };
  const pause = () => { if (!media.matches(':hover, :focus')) video.pause(); };
  media.addEventListener('mouseenter', play);
  media.addEventListener('focus', play);
  media.addEventListener('mouseleave', pause);
  media.addEventListener('blur', pause);
}
document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');

    if (!href.startsWith('#') && 
        !href.startsWith('mailto:') &&
        href !== '/') {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    }
});
document.getElementById('cv-link')?.addEventListener('click', () => {
    if (typeof gtag === 'function') {
        gtag('event', 'cv_click');
    }
});

document.querySelectorAll(".hobby").forEach(hobby => {
    const trigger = hobby.querySelector(".hobby-trigger");
    const canHover = window.matchMedia("(hover: hover)");

    function setOpen(open) {
        hobby.classList.toggle("open", open);
        trigger.setAttribute("aria-expanded", String(open));
    }

    hobby.addEventListener("mouseenter", () => {
        if (canHover.matches) setOpen(true);
    });

    hobby.addEventListener("mouseleave", () => {
        if (canHover.matches) setOpen(false);
    });

    trigger.addEventListener("click", () => {
        setOpen(canHover.matches && hobby.matches(":hover")
            ? true
            : !hobby.classList.contains("open"));
    });

    hobby.addEventListener("keydown", event => {
        if (event.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", event => {
        if (!hobby.contains(event.target)) setOpen(false);
    });
});

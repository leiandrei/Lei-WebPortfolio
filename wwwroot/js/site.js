// lei.ai portfolio — behaviour hooks for app.css
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile nav
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav-toggle");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll(".nav-link").forEach((a) =>
    a.addEventListener("click", () => { nav.classList.remove("is-open"); toggle?.setAttribute("aria-expanded", "false"); }));

  // Lazy-scroll reveal
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal-section").forEach((el) => io.observe(el));

  // Lazy images
  document.querySelectorAll(".lazy-img").forEach((img) => {
    if (img.complete) img.classList.add("is-loaded");
    else img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
  });

  // Looping typewriter — prefix stays, only .typed types/erases
  document.querySelectorAll("[data-typing]").forEach((h) => {
    const el = h.querySelector(".typed");
    if (!el || reduce) return;
    const text = el.textContent;
    h.setAttribute("aria-label", h.textContent);
    let timer;
    const run = (i, dir) => {
      el.textContent = text.slice(0, i);
      let next = i + dir, nd = dir, delay = dir > 0 ? 90 : 45;
      if (dir > 0 && i >= text.length) { nd = -1; next = i - 1; delay = 1800; }
      else if (dir < 0 && i <= 0) { nd = 1; next = 1; delay = 500; }
      timer = setTimeout(() => run(next, nd), delay);
    };
    el.textContent = "";
    new IntersectionObserver(([e], obs) => {
      if (e.isIntersecting) { obs.disconnect(); clearTimeout(timer); run(0, 1); }
    }, { threshold: 0.6 }).observe(h);
  });

})();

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

  // Chatbot launcher flips to white over black sections
  const fab = document.querySelector(".chatbot-fab");
  const darks = [...document.querySelectorAll(".surface-dark")];
  const flip = () => {
    if (!fab) return;
    const r = fab.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const over = darks.some((d) => { const b = d.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; });
    fab.dataset.on = over ? "dark" : "light";
  };
  addEventListener("scroll", flip, { passive: true }); addEventListener("resize", flip); flip();

  // Terminal pop-up
  const panel = document.querySelector(".chatbot-panel");
  const msgs = panel?.querySelector(".chatbot-messages");
  const input = panel?.querySelector(".chatbot-input");
  const setOpen = (open) => {
    panel.classList.toggle("is-open", open);
    fab.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => input?.focus(), 50);
  };
  fab?.addEventListener("click", () => setOpen(!panel.classList.contains("is-open")));
  panel?.querySelector(".chatbot-close")?.addEventListener("click", () => setOpen(false));
  addEventListener("keydown", (e) => e.key === "Escape" && panel && setOpen(false));

  const REPLIES = {
    help: "available commands:\n  about · skills · projects · experience · contact · clear · exit",
    about: "CS student @ PUP (2024 - 2026) focused on Data Science,\nData Engineering and ML / Deep Learning models.",
    skills: "python · sql · pandas · sklearn · pytorch · tensorflow\nairflow · docker · postgresql · fastapi · asp.net core",
    projects: "./text-or-trap  ./weather-batch-pipeline\n./fraudulens    ./flexify",
    experience: "ML Engineer Intern @ Flyrank AI (3 months)\nXGBoost / RF CTR models on 340k+ search records.",
    contact: "use the ./contacts form, or ./linkedin ./github",
  };
  const add = (cls, text) => {
    const p = document.createElement("p");
    p.className = `chat-msg ${cls}`; p.textContent = text; msgs.append(p);
    msgs.scrollTop = msgs.scrollHeight;
    return p;
  };
  panel?.querySelector(".chatbot-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = "";
    if (!raw) return;
    const cmd = raw.toLowerCase();
    if (cmd === "clear") { msgs.innerHTML = ""; return; }
    if (cmd === "exit") { setOpen(false); return; }
    add("chat-msg--user", raw);
    if (REPLIES[cmd]) { add("chat-msg--bot", REPLIES[cmd]); return; }
    // Anything else goes to your AI endpoint
    const bot = add("chat-msg--bot", "thinking...");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: raw }),
      });
      const data = await res.json();
      bot.textContent = data.reply ?? "[err] empty reply";
    } catch {
      bot.textContent = "[err] Unable to connect to AI endpoint.";
    }
    msgs.scrollTop = msgs.scrollHeight;
  });
})();

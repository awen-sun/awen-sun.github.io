/* ============================================================
   Awen's Portfolio — shared behavior + content data
   ============================================================ */

const ARTICLES = [];

/* ---------- Cursor field: desktop-only, subtle research-radar effect ---------- */
function initCursorField(){
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  const field = document.createElement('div');
  field.className = 'cursor-field';
  field.setAttribute('aria-hidden', 'true');
  field.innerHTML = '<span class="cursor-field__halo"></span><span class="cursor-field__dot"></span>';
  document.body.appendChild(field);
  document.body.classList.add('cursor-field-ready');

  let x = -100, y = -100, raf = 0;
  function move(e){
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      field.style.setProperty('--cursor-x', `${x}px`);
      field.style.setProperty('--cursor-y', `${y}px`);
      raf = 0;
    });
  }
  function ripple(e){
    const wave = document.createElement('span');
    wave.className = 'cursor-ripple';
    wave.style.left = `${e.clientX}px`;
    wave.style.top = `${e.clientY}px`;
    document.body.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', ripple, { passive: true });
}

/* ---------- Shared UI behavior ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  initCursorField();

  // Theme
  const themeBtn = document.getElementById("themeBtn");
  const themeIcon = document.getElementById("themeIcon");
  const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
  const MOON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  function applyTheme(t){
    root.classList.toggle("dark", t === "dark");
    if (themeIcon) themeIcon.innerHTML = t === "dark" ? SUN : MOON;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0b0b10" : "#fcfcfe");
  }
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) { /* storage may be disabled */ }
  applyTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const next = root.classList.contains("dark") ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (_) { /* theme still applies for this visit */ }
    applyTheme(next);
  });

  // Header scroll + back-to-top
  const header = document.getElementById("siteHeader");
  const toTop = document.getElementById("toTop");
  function onScroll(){
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav){
    function setMenu(open){
      mobileNav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    }
    menuBtn.addEventListener("click", () => setMenu(!mobileNav.classList.contains("open")));
    mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && mobileNav.classList.contains("open")){
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  // Reveal on scroll
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window){
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target); }
    }), { threshold: 0.06 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  // Year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Copy email
  window.copyEmail = function(e){
    e.preventDefault();
    const el = e.currentTarget, old = el.innerHTML;
    navigator.clipboard.writeText("awensun0911@gmail.com").then(() => {
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>已复制';
      setTimeout(() => el.innerHTML = old, 1600);
    }).catch(() => {
      el.textContent = "邮箱：awensun0911@gmail.com";
      setTimeout(() => el.innerHTML = old, 3500);
    });
  };

  initWritingPage();
  initAIPage();
  initPostPage();
  initResearchAtlas();
});

/* ---------- Interactive research atlas ---------- */
function initResearchAtlas(){
  const atlas = document.getElementById("research-track");
  if (!atlas) return;
  const buttons = atlas.querySelectorAll(".atlas-node");
  const title = document.getElementById("atlasDetailTitle");
  const status = document.getElementById("atlasDetailStatus");
  const summary = document.getElementById("atlasDetailSummary");
  const link = document.getElementById("atlasDetailLink");
  if (!title || !status || !summary || !link) return;

  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(node => {
      const selected = node === button;
      node.classList.toggle("is-selected", selected);
      node.setAttribute("aria-pressed", String(selected));
    });
    title.textContent = button.dataset.topic || "";
    status.textContent = button.dataset.status || "";
    summary.textContent = button.dataset.summary || "";
    const detail = document.getElementById("atlasDetail");
    if (detail){
      detail.classList.remove("is-updated");
      requestAnimationFrame(() => detail.classList.add("is-updated"));
    }
    if (button.dataset.link){
      link.href = button.dataset.link;
      link.replaceChildren(document.createTextNode(button.dataset.linkLabel || "查看相关经历"));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = " ↗";
      link.append(arrow);
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  }));
}

/* ---------- Writing list page ---------- */
function postCardHTML(a){
  return `<a class="post-card" href="post.html?id=${a.id}">
    <div class="meta"><span class="cat">${a.catLabel}</span><span>·</span><span>${a.date}</span><span>·</span><span>${a.read}</span></div>
    <h3>${a.title}</h3>
    <p class="excerpt">${a.excerpt}</p>
    <div class="post-tags">${a.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  </a>`;
}
function initWritingPage(){
  const list = document.getElementById("postList");
  if (!list) return;
  const filters = document.getElementById("filters");
  function render(filter){
    const items = ARTICLES.filter(a => (filter === "all" ? a.cat !== "ai" : a.cat === filter));
    list.innerHTML = items.length ? items.map(postCardHTML).join("")
      : '<div class="empty-state">文章整理中，持续更新。</div>';
  }
  render("all");
  if (filters){
    filters.addEventListener("click", e => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      filters.querySelectorAll(".filter").forEach(b => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      render(btn.dataset.filter);
    });
  }
  const c = document.getElementById("postCount");
  if (c) c.textContent = ARTICLES.filter(a => a.cat !== "ai").length;
}

/* ---------- AI practice page ---------- */
function initAIPage(){
  const list = document.getElementById("aiPostList");
  if (!list) return;
  const items = ARTICLES.filter(a => a.cat === "ai");
  list.innerHTML = items.length ? items.map(postCardHTML).join("")
    : '<div class="ai-notes-status"><span class="ai-notes-mark" aria-hidden="true">✦</span><p>关于模型能力、AI 产业链与投研应用的笔记持续整理中。</p></div>';
  const c = document.getElementById("aiPostCount");
  if (c) c.textContent = items.length;
}

/* ---------- Article detail page ---------- */
function initPostPage(){
  const root = document.getElementById("articleRoot");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const idx = ARTICLES.findIndex(a => a.id === id);
  if (idx < 0){
    root.innerHTML = `<div class="article-head"><h1>写作内容持续更新</h1><p>公开作品可在经历页查看，新的写作内容也会持续整理。</p><p style="margin-top:1.5rem"><a class="chip" href="experience.html#selected-work">查看公开作品</a> <a class="chip" href="writing.html">查看写作栏目</a></p></div>`;
    return;
  }
  const a = ARTICLES[idx];
  const listURL = a.cat === "ai" ? "ai.html" : "writing.html";
  const listLabel = a.cat === "ai" ? "返回 AI 笔记" : "返回写作列表";
  document.body.dataset.page = a.cat === "ai" ? "ai" : "writing";
  const prev = ARTICLES[idx - 1], next = ARTICLES[idx + 1];
  root.innerHTML = `
    <article>
      <div class="article-head">
        <a class="back" href="${listURL}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>${listLabel}</a>
        <h1>${a.title}</h1>
        <div class="meta"><span class="chip">${a.catLabel}</span><span>${a.date}</span><span>·</span><span>${a.read}</span></div>
      </div>
      <div class="prose">${a.body}</div>
      <nav class="article-nav">
        ${prev ? `<a href="post.html?id=${prev.id}">← ${prev.title}</a>` : "<span></span>"}
        ${next ? `<a href="post.html?id=${next.id}">${next.title} →</a>` : "<span></span>"}
      </nav>
    </article>`;
  document.title = `${a.title} — Awen`;
}

/* ============================================================
   Awen's Portfolio — shared behavior + content data
   ============================================================ */

/* ---------- ARTICLES: 示例文章，替换成你自己的即可 ----------
   字段: id(唯一,英文) / cat 分类(invest|industry|ai|thoughts) /
   catLabel / date / read / title / excerpt / tags / body(HTML)
   invest=投资认知(写作页) industry=行业与赛道(写作页)
   ai=AI实践(AI页) thoughts=思考随笔(写作页)                */
const ARTICLES = [
  {
    id: "aidc-flexibility",
    cat: "industry", catLabel: "行业与赛道",
    date: "2026-11-10", read: "12 min",
    title: "算电协同：数据中心柔性负荷参与电网调节的激励机制",
    excerpt: "当算力成为新的用电大户，数据中心能否从「被动负荷」变成「灵活调节资源」？用多阶段博弈刻画电网与数据中心的激励相容条件。",
    tags: ["能源", "算电协同", "博弈论"],
    body: `
      <span class="demo-note">示例正文 · 替换成你自己的研报</span>
      <p>这是文章的正文占位。你可以在这里放研报的<strong>核心结论、图表、数据与方法</strong>，或直接粘贴你的完整文章。</p>
      <h2>研究问题</h2>
      <p>随着 AI 算力快速扩张，数据中心成为电网中增长最快的负荷之一。若能把这部分负荷变成可调节资源，既能缓解电网调峰压力，也能为数据中心创造额外收益——但前提是激励机制设计得当。</p>
      <h2>方法</h2>
      <p>用一个多阶段博弈刻画电网与多个数据中心的互动：电网先给出价格与补贴信号，数据中心再决定负荷调节量。求解子博弈精炼均衡，讨论激励相容条件。</p>
      <blockquote>建议结构：研究问题 → 方法 → 数据 → 结论 → 投资含义，让读者在 1 分钟内抓住重点。</blockquote>
      <h2>投资含义</h2>
      <p>在此放你对产业链的判断：哪些环节受益、谁有定价权、如何兑现为投资机会。</p>
    `
  },
  {
    id: "newenergy-framework",
    cat: "invest", catLabel: "投资认知",
    date: "2026-09-30", read: "15 min",
    title: "一级市场看新能源：我的投资框架与跟踪清单",
    excerpt: "从技术路线、成本曲线、政策催化到竞争格局，梳理一套自己跟踪新能源与硬科技项目的方法论。",
    tags: ["投资框架", "新能源", "硬科技"],
    body: `
      <span class="demo-note">示例正文 · 替换成你自己的研报</span>
      <p>正文占位。适合放你的投资框架图、关键指标跟踪表，以及某个细分赛道的具体判断。</p>
      <h2>四个维度</h2>
      <ul>
        <li><strong>技术路线</strong>：是否主流、壁垒在哪里、迭代风险</li>
        <li><strong>成本曲线</strong>：当前位置与下降斜率</li>
        <li><strong>政策催化</strong>：需求侧与供给侧的政策变量</li>
        <li><strong>竞争格局</strong>：谁有定价权、格局是否稳定</li>
      </ul>
    `
  },
  {
    id: "why-ai-energy",
    cat: "thoughts", catLabel: "思考随笔",
    date: "2026-09-05", read: "6 min",
    title: "为什么我把研究重心放在 AI 与能源的交叉点",
    excerpt: "算力扩张背后是电力系统的约束。记录一次方向选择背后的思考：从绿色金融到算电协同，问题是如何一步步变具体的。",
    tags: ["随笔", "方向选择"],
    body: `
      <span class="demo-note">示例正文 · 替换成你自己的想法</span>
      <p>正文占位。这是分享个人思考的栏目，可以写得轻松一些，讲清楚「为什么」比「是什么」更重要。</p>
      <p>从绿色金融入门，到研究企业漂绿，再到算电协同——我越来越确信：AI 的尽头是能源问题。</p>
    `
  },
  {
    id: "llm-in-investing",
    cat: "ai", catLabel: "AI 实践",
    date: "2026-08-18", read: "11 min",
    title: "用 LLM 做投研：我能用它做什么，不能做什么",
    excerpt: "从信息搜集、会议纪要到初筛研报，AI 工具正在重塑投研工作流。但哪些环节仍然必须 human in the loop？",
    tags: ["LLM", "投研工具", "效率"],
    body: `
      <span class="demo-note">示例正文 · 替换成你自己的文章</span>
      <p>正文占位。可放你的提示词、工作流截图，以及对 AI 能力边界的真实判断。</p>
      <h2>能做的</h2>
      <p>信息检索、英文资料初筛、文本结构化、重复性整理——这些我已经用 Agent/Skills 工作流自动化。</p>
      <h2>不能做的</h2>
      <p>因果判断、估值假设的取舍、对管理层定性判断——这些仍需人来判断。</p>
    `
  },
  {
    id: "carbon-attention-greenwashing",
    cat: "invest", catLabel: "投资认知",
    date: "2026-07-20", read: "14 min",
    title: "投资者碳关注与企业环境漂绿：来自互动平台的证据",
    excerpt: "基于 2015–2023 年沪深 A 股与投资者互动平台文本，检验投资者的碳关注是否抑制了企业的环境漂绿行为。",
    tags: ["ESG", "实证研究", "文本分析"],
    body: `
      <span class="demo-note">示例正文 · 替换成你自己的研究</span>
      <p>正文占位。这里可以放研究设计、识别策略（双向固定效应、IV、PSM 等）与主要结论。</p>
      <h2>识别策略</h2>
      <p>主回归用双向固定效应，辅以工具变量、Heckman 两阶段、PSM 与 IPW 处理内生性与样本选择问题。</p>
    `
  }
];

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
      : '<div class="empty-state">这个分类还没有文章，先看看其他分类吧。</div>';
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
    : '<div class="empty-state">还没有 AI 实践笔记。</div>';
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
    root.innerHTML = `<div class="article-head"><h1>没找到这篇文章</h1><p class="meta">它可能已被移动或链接有误。</p><p style="margin-top:1.5rem"><a class="chip" href="writing.html">← 返回写作列表</a></p></div>`;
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

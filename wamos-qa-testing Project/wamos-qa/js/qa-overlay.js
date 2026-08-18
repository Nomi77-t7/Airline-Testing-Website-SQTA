/* ============================================
   WAMOS AIR — QA TESTING ENGINE
   STQA / Grey Box / Black Box / White Box
   Auto-runs on page load, results in panel
   ============================================ */

(function () {
  "use strict";

  // ── State ──────────────────────────────────
  const QA = {
    results: [],
    log: [],
    startTime: null,
    stats: { total: 0, pass: 0, fail: 0, warn: 0 },
  };

  // ── Helpers ────────────────────────────────
  function ts() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}:${String(d.getSeconds()).padStart(2,"0")}`;
  }
  function addLog(type, msg) {
    QA.log.push({ ts: ts(), type, msg });
    const el = document.getElementById("qa-log-content");
    if (el) {
      el.innerHTML += `<div><span class="log-time">${ts()}</span><span class="log-${type}">[${type.toUpperCase()}]</span> ${msg}</div>`;
      el.scrollTop = el.scrollHeight;
    }
  }
  function record(group, name, desc, status, detail) {
    QA.results.push({ group, name, desc, status, detail });
    QA.stats.total++;
    if (status === "pass") QA.stats.pass++;
    else if (status === "fail") QA.stats.fail++;
    else if (status === "warn") QA.stats.warn++;
    addLog(status === "pending" ? "info" : status, `${name}: ${detail || desc}`);
  }

  // ══════════════════════════════════════════
  //  TEST SUITES
  // ══════════════════════════════════════════

  // ── 1. BLACK BOX — Functional / UI ────────
  function runBlackBox() {
    const g = "Black Box — Functional";

    // Navigation links present
    const navLinks = document.querySelectorAll(".menu-principal a");
    record(g, "Navigation Links", "Primary menu links exist",
      navLinks.length >= 6 ? "pass" : "fail",
      `Found ${navLinks.length} nav items (expected ≥6)`);

    // Header visible
    const header = document.querySelector("header.header");
    record(g, "Header Rendered", "Header element is in DOM",
      header ? "pass" : "fail",
      header ? "header.header found" : "header.header missing");

    // Logo present
    const logo = document.querySelector(".header__logo__a");
    record(g, "Logo Link", "Logo anchor exists in header",
      logo ? "pass" : "fail",
      logo ? `href: ${logo.href}` : "Logo anchor not found");

    // Language switcher
    const langEl = document.querySelector("#languaje-icons");
    record(g, "Language Switcher", "EN/ES toggle present",
      langEl ? "pass" : "warn",
      langEl ? "Language icons container found" : "Language switcher missing");

    // CTA Buttons
    const ctaContact = document.querySelector("#btn_contacta");
    record(g, "CTA — Contact", "#btn_contacta exists",
      ctaContact ? "pass" : "fail",
      ctaContact ? "Contact CTA found" : "#btn_contacta not found");

    const ctaFleet = document.querySelector("#btn_flota");
    record(g, "CTA — Fleet", "#btn_flota exists",
      ctaFleet ? "pass" : "fail",
      ctaFleet ? "Fleet CTA found" : "#btn_flota not found");

    // Sections
    const sections = ["section1","section2","section3","section4","section5","section6","section7","section8"];
    let secFound = 0;
    sections.forEach(id => { if (document.getElementById(id)) secFound++; });
    record(g, "Page Sections", `All ${sections.length} sections present`,
      secFound === sections.length ? "pass" : secFound >= 5 ? "warn" : "fail",
      `${secFound}/${sections.length} sections found`);

    // Footer
    const footer = document.querySelector("footer") || document.querySelector(".footer");
    record(g, "Footer Present", "Footer element exists",
      footer ? "pass" : "warn",
      footer ? "Footer found" : "No footer element detected");

    // Images load check (first 3)
    const imgs = Array.from(document.querySelectorAll("img")).slice(0, 5);
    let brokenImgs = 0;
    imgs.forEach(img => { if (img.naturalWidth === 0 && img.complete) brokenImgs++; });
    record(g, "Image Loading", "Spot-check: first 5 images loaded",
      brokenImgs === 0 ? "pass" : "fail",
      `${brokenImgs} broken images found in first 5 checked`);

    // Social links
    const fbBtn = document.getElementById("footerBtnFB");
    const igBtn = document.getElementById("footerBtnIG");
    const lnBtn = document.getElementById("footerBtnLN");
    const socialCount = [fbBtn, igBtn, lnBtn].filter(Boolean).length;
    record(g, "Social Media Links", "FB / IG / LinkedIn buttons in footer",
      socialCount === 3 ? "pass" : socialCount > 0 ? "warn" : "fail",
      `${socialCount}/3 social buttons found`);
  }

  // ── 2. WHITE BOX — Code / Structure ────────
  function runWhiteBox() {
    const g = "White Box — Code & Structure";

    // GSAP loaded
    const gsapScript = document.getElementById("Gsap-js");
    const gsapLoaded = typeof window.gsap !== "undefined";
    record(g, "GSAP Library", "GSAP animation library loaded",
      gsapLoaded ? "pass" : gsapScript ? "warn" : "fail",
      gsapLoaded ? `gsap v${window.gsap.version}` : "window.gsap not defined");

    // ScrollTrigger
    const stLoaded = typeof window.ScrollTrigger !== "undefined";
    record(g, "ScrollTrigger Plugin", "GSAP ScrollTrigger loaded",
      stLoaded ? "pass" : "warn",
      stLoaded ? "ScrollTrigger available" : "ScrollTrigger not found on window");

    // Smooth scroll wrapper
    const smoothW = document.getElementById("smooth-wrapper");
    const smoothC = document.getElementById("smooth-content");
    record(g, "Smooth Scroll DOM", "#smooth-wrapper and #smooth-content exist",
      smoothW && smoothC ? "pass" : "warn",
      `wrapper: ${!!smoothW}, content: ${!!smoothC}`);

    // Plane scroll element
    const plane = document.getElementById("plane-scroll");
    record(g, "Plane Scroll Element", "#plane-scroll SVG animation target exists",
      plane ? "pass" : "warn",
      plane ? "plane-scroll found" : "#plane-scroll missing (animations may break)");

    // Meta charset
    const charset = document.querySelector("meta[charset]");
    record(g, "Meta Charset", "charset=UTF-8 declared",
      charset && charset.getAttribute("charset") === "UTF-8" ? "pass" : "fail",
      charset ? charset.getAttribute("charset") : "no charset meta");

    // Viewport meta
    const vp = document.querySelector("meta[name='viewport']");
    record(g, "Viewport Meta", "viewport meta tag present",
      vp ? "pass" : "fail",
      vp ? vp.getAttribute("content") : "viewport meta missing");

    // Canonical
    const canonical = document.querySelector("link[rel='canonical']");
    record(g, "Canonical URL", "Canonical link tag present",
      canonical ? "pass" : "warn",
      canonical ? canonical.href : "No canonical tag");

    // hreflang
    const hreflang = document.querySelectorAll("link[hreflang]");
    record(g, "hreflang Tags", "EN/ES hreflang links present",
      hreflang.length >= 2 ? "pass" : "warn",
      `${hreflang.length} hreflang tag(s) found`);

    // CSS files linked
    const cssLinks = document.querySelectorAll("link[rel='stylesheet']");
    record(g, "Stylesheets Linked", "At least 3 CSS files linked",
      cssLinks.length >= 3 ? "pass" : "warn",
      `${cssLinks.length} stylesheet(s) linked`);

    // JS scripts
    const scripts = document.querySelectorAll("script[src]");
    record(g, "Script Tags", "JavaScript files linked",
      scripts.length >= 3 ? "pass" : "warn",
      `${scripts.length} external script(s) found`);
  }

  // ── 3. GREY BOX — Integration ──────────────
  function runGreyBox() {
    const g = "Grey Box — Integration & SEO";

    // Page title
    const title = document.title;
    record(g, "Page Title", "Title tag not empty",
      title && title.length > 5 ? "pass" : "fail",
      `"${title}"`);

    // Meta description
    const metaDesc = document.querySelector("meta[name='description']");
    const descContent = metaDesc ? metaDesc.getAttribute("content") : "";
    record(g, "Meta Description", "description meta tag present and non-empty",
      descContent && descContent.length > 20 ? "pass" : "warn",
      descContent ? `${descContent.length} chars` : "missing");

    // OG tags
    const ogTitle = document.querySelector("meta[property='og:title']");
    const ogDesc  = document.querySelector("meta[property='og:description']");
    const ogImg   = document.querySelector("meta[property='og:image']");
    const ogCount = [ogTitle, ogDesc, ogImg].filter(Boolean).length;
    record(g, "Open Graph Tags", "og:title / og:description / og:image present",
      ogCount === 3 ? "pass" : ogCount > 0 ? "warn" : "fail",
      `${ogCount}/3 OG tags found`);

    // Schema.org JSON-LD
    const jsonLd = document.querySelector("script[type='application/ld+json']");
    record(g, "Schema.org JSON-LD", "Structured data script tag present",
      jsonLd ? "pass" : "warn",
      jsonLd ? "JSON-LD found" : "No structured data detected");

    // Robots meta
    const robots = document.querySelector("meta[name='robots']");
    const robotsContent = robots ? robots.getAttribute("content") : "";
    record(g, "Robots Meta", "robots meta tag present",
      robotsContent.includes("index") ? "pass" : "warn",
      robotsContent || "robots meta missing");

    // Cookie consent
    const cookieBot = document.getElementById("Cookiebot");
    record(g, "Cookie Consent", "Cookiebot / consent script loaded",
      cookieBot ? "pass" : "warn",
      cookieBot ? "Cookiebot present" : "No cookie consent detected");

    // Alt text on images (first 10)
    const allImgs = Array.from(document.querySelectorAll("img")).slice(0, 10);
    const noAlt = allImgs.filter(i => !i.getAttribute("alt")).length;
    record(g, "Image Alt Text", "First 10 images have alt attributes",
      noAlt === 0 ? "pass" : noAlt <= 2 ? "warn" : "fail",
      `${noAlt}/${allImgs.length} images missing alt text`);

    // Https links
    const allAnchors = Array.from(document.querySelectorAll("a[href]"));
    const httpLinks  = allAnchors.filter(a => a.href.startsWith("http:")).length;
    record(g, "HTTPS Links", "No mixed-content HTTP links",
      httpLinks === 0 ? "pass" : "warn",
      `${httpLinks} http:// link(s) found`);

    // Mobile wrap sections
    const mobileWrap = document.getElementById("mobileWrapSections");
    record(g, "Mobile Layout", "#mobileWrapSections container exists",
      mobileWrap ? "pass" : "warn",
      mobileWrap ? "Mobile sections container found" : "mobileWrapSections missing");

    // Preloader
    const preloader = document.querySelector(".br-preloader");
    record(g, "Preloader Component", ".br-preloader loading animation present",
      preloader ? "pass" : "warn",
      preloader ? "Preloader found" : "Preloader element missing");
  }

  // ── 4. STQA — Static Analysis ──────────────
  function runSTQA() {
    const g = "STQA — Static Analysis";

    // Duplicate IDs
    const allIds = Array.from(document.querySelectorAll("[id]")).map(el => el.id);
    const dupeIds = allIds.filter((id, i) => allIds.indexOf(id) !== i);
    const uniqueDupes = [...new Set(dupeIds)];
    record(g, "Duplicate IDs", "No duplicate id attributes",
      uniqueDupes.length === 0 ? "pass" : "fail",
      uniqueDupes.length === 0 ? "No duplicates found" : `Dupes: ${uniqueDupes.slice(0,5).join(", ")}`);

    // Empty anchors
    const emptyAnchors = Array.from(document.querySelectorAll("a")).filter(a =>
      (!a.href || a.href === window.location.href + "#" || a.href === "about:blank") && !a.getAttribute("data-href")
    );
    record(g, "Empty Anchors", "No anchor tags with empty href",
      emptyAnchors.length === 0 ? "pass" : emptyAnchors.length <= 3 ? "warn" : "fail",
      `${emptyAnchors.length} potentially empty anchor(s)`);

    // Heading hierarchy — h1
    const h1s = document.querySelectorAll("h1");
    record(g, "H1 Tag", "Exactly one H1 on the page",
      h1s.length === 1 ? "pass" : h1s.length === 0 ? "fail" : "warn",
      `${h1s.length} H1 element(s) found`);

    // Buttons without type
    const btns = Array.from(document.querySelectorAll("button"));
    const noType = btns.filter(b => !b.getAttribute("type")).length;
    record(g, "Button type Attribute", "Buttons have explicit type attr",
      noType === 0 ? "pass" : noType <= 3 ? "warn" : "fail",
      `${noType} button(s) missing type attribute`);

    // Inline styles count
    const inlineStyled = document.querySelectorAll("[style]").length;
    record(g, "Inline Styles", "Inline style usage is minimal",
      inlineStyled < 10 ? "pass" : inlineStyled < 30 ? "warn" : "fail",
      `${inlineStyled} element(s) with inline style`);

    // Console errors — can only check after load
    record(g, "Console Errors", "Check browser console for JS errors",
      "pending",
      "Manual check required — open DevTools console");

    // Form elements
    const forms = document.querySelectorAll("form");
    const inputs = document.querySelectorAll("input, textarea, select");
    record(g, "Form Elements", `${forms.length} form(s) / ${inputs.length} input(s) detected`,
      inputs.length > 0 ? "pass" : "warn",
      `forms: ${forms.length}, inputs: ${inputs.length}`);

    // tabindex
    const tabNegative = document.querySelectorAll("[tabindex='-1']").length;
    const tabPositive = document.querySelectorAll("[tabindex]:not([tabindex='-1']):not([tabindex='0'])").length;
    record(g, "Tabindex Usage", "No positive tabindex values (anti-pattern)",
      tabPositive === 0 ? "pass" : "warn",
      `negative: ${tabNegative}, positive (bad): ${tabPositive}`);

    // lang attribute on html
    const htmlLang = document.documentElement.getAttribute("lang");
    record(g, "HTML lang Attribute", "html[lang] is set",
      htmlLang ? "pass" : "warn",
      htmlLang ? `lang="${htmlLang}"` : "No lang attribute on <html>");
  }

  // ══════════════════════════════════════════
  //  BUILD UI
  // ══════════════════════════════════════════

  function buildPanel() {
    // ── Toggle Button
    const toggleBtn = document.createElement("div");
    toggleBtn.id = "qa-toggle-btn";
    toggleBtn.title = "Wamos QA Panel";
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" stroke="#8a94ac" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
      <div class="qa-badge" id="qa-fail-badge">0</div>
    `;

    // ── Highlight Box
    const highlight = document.createElement("div");
    highlight.className = "qa-highlight-box";
    highlight.id = "qa-highlight";

    // ── Side Panel
    const panel = document.createElement("div");
    panel.id = "qa-panel";
    panel.innerHTML = `
      <div class="qa-header">
        <div class="qa-header__top">
          <div class="qa-header__brand">
            <div class="qa-header__brand-dot"></div>
            <div>
              <p class="qa-header__title">Wamos Air</p>
              <p class="qa-header__sub">QA Testing Panel</p>
            </div>
          </div>
          <button class="qa-close-btn" id="qa-close">Close ✕</button>
        </div>
        <div class="qa-stats">
          <div class="qa-stat">
            <div class="qa-stat__num" id="stat-total">—</div>
            <div class="qa-stat__label">Total</div>
          </div>
          <div class="qa-stat">
            <div class="qa-stat__num pass" id="stat-pass">—</div>
            <div class="qa-stat__label">Pass</div>
          </div>
          <div class="qa-stat">
            <div class="qa-stat__num fail" id="stat-fail">—</div>
            <div class="qa-stat__label">Fail</div>
          </div>
          <div class="qa-stat">
            <div class="qa-stat__num warn" id="stat-warn">—</div>
            <div class="qa-stat__label">Warn</div>
          </div>
        </div>
      </div>

      <div class="qa-tabs">
        <button class="qa-tab active" data-tab="results">Results</button>
        <button class="qa-tab" data-tab="log">Log</button>
        <button class="qa-tab" data-tab="info">Site Info</button>
      </div>

      <div class="qa-content">

        <!-- RESULTS TAB -->
        <div class="qa-tab-panel active" id="tab-results">
          <button class="qa-run-btn" id="qa-run-btn">
            <svg class="qa-run-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <div class="qa-spinner"></div>
            Run All Tests
          </button>
          <div class="qa-progress"><div class="qa-progress__bar" id="qa-progress-bar"></div></div>
          <div id="qa-results-container"></div>
        </div>

        <!-- LOG TAB -->
        <div class="qa-tab-panel" id="tab-log">
          <div class="qa-log" id="qa-log-content">
            <div style="color:rgba(138,148,172,0.5)">// Run tests to see output...</div>
          </div>
        </div>

        <!-- INFO TAB -->
        <div class="qa-tab-panel" id="tab-info">
          <div class="qa-info-card">
            <div class="qa-info-card__label">Website</div>
            <div class="qa-info-card__val">Wamos Air — wamosair.com</div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">Testing Types Applied</div>
            <div class="qa-info-card__val" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              <span class="qa-type-pill black">Black Box</span>
              <span class="qa-type-pill white">White Box</span>
              <span class="qa-type-pill grey">Grey Box</span>
              <span class="qa-type-pill black">STQA</span>
            </div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">Black Box</div>
            <div class="qa-info-card__val" style="font-size:12px;color:#606060">
              Tests UI and functionality without knowledge of internal code. Checks navigation, CTAs, sections, images, and social links as a user would experience them.
            </div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">White Box</div>
            <div class="qa-info-card__val" style="font-size:12px;color:#606060">
              Inspects internal code structure — scripts, DOM structure, GSAP libraries, stylesheets, and animation targets.
            </div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">Grey Box</div>
            <div class="qa-info-card__val" style="font-size:12px;color:#606060">
              Combines user-facing and integration checks — SEO tags, Open Graph, Schema.org, cookie consent, HTTPS links, and accessibility basics.
            </div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">STQA (Static)</div>
            <div class="qa-info-card__val" style="font-size:12px;color:#606060">
              Static analysis of the DOM — duplicate IDs, heading hierarchy, button attributes, inline styles, tabindex misuse, and lang attribute.
            </div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">Current URL</div>
            <div class="qa-info-card__val" style="font-size:12px">${window.location.href}</div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">User Agent</div>
            <div class="qa-info-card__val" style="font-size:11px;color:#606060">${navigator.userAgent.substring(0,80)}...</div>
          </div>
          <div class="qa-info-card">
            <div class="qa-info-card__label">Viewport</div>
            <div class="qa-info-card__val">${window.innerWidth} × ${window.innerHeight}px</div>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(toggleBtn);
    document.body.appendChild(panel);
    document.body.appendChild(highlight);

    // ── Events
    toggleBtn.addEventListener("click", () => {
      panel.classList.toggle("open");
    });
    document.getElementById("qa-close").addEventListener("click", () => {
      panel.classList.remove("open");
    });

    // Tabs
    panel.querySelectorAll(".qa-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        panel.querySelectorAll(".qa-tab").forEach(t => t.classList.remove("active"));
        panel.querySelectorAll(".qa-tab-panel").forEach(p => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
      });
    });

    // Run button
    document.getElementById("qa-run-btn").addEventListener("click", runAllTests);
  }

  function renderResults() {
    const container = document.getElementById("qa-results-container");
    if (!container) return;

    // Group results
    const groups = {};
    QA.results.forEach(r => {
      if (!groups[r.group]) groups[r.group] = [];
      groups[r.group].push(r);
    });

    container.innerHTML = "";
    Object.keys(groups).forEach(groupName => {
      const items = groups[groupName];
      const failCount = items.filter(i => i.status === "fail").length;
      const groupEl = document.createElement("div");
      groupEl.className = "qa-group";

      const counts = items.reduce((acc, i) => {
        acc[i.status] = (acc[i.status] || 0) + 1;
        return acc;
      }, {});

      groupEl.innerHTML = `
        <div class="qa-group__header">
          <span>${groupName}</span>
          <span class="qa-group__count">${items.length} tests · ${counts.pass || 0} pass · ${counts.fail || 0} fail</span>
        </div>
        ${items.map(item => `
          <div class="qa-item">
            <div class="qa-item__status ${item.status}"></div>
            <div class="qa-item__body">
              <div class="qa-item__name">${item.name}</div>
              <div class="qa-item__desc">${item.detail || item.desc}</div>
            </div>
            <span class="qa-item__badge ${item.status}">${item.status}</span>
          </div>
        `).join("")}
      `;
      container.appendChild(groupEl);
    });

    // Update stats
    document.getElementById("stat-total").textContent = QA.stats.total;
    document.getElementById("stat-pass").textContent  = QA.stats.pass;
    document.getElementById("stat-fail").textContent  = QA.stats.fail;
    document.getElementById("stat-warn").textContent  = QA.stats.warn;

    // Badge
    const badge = document.getElementById("qa-fail-badge");
    if (QA.stats.fail > 0) {
      badge.style.display = "flex";
      badge.textContent = QA.stats.fail;
    }
  }

  async function runAllTests() {
    // Reset
    QA.results = [];
    QA.log = [];
    QA.stats = { total: 0, pass: 0, fail: 0, warn: 0 };
    QA.startTime = Date.now();
    document.getElementById("qa-log-content").innerHTML = "";
    document.getElementById("qa-results-container").innerHTML = "";
    document.getElementById("qa-fail-badge").style.display = "none";

    const btn = document.getElementById("qa-run-btn");
    const progress = document.getElementById("qa-progress-bar");
    btn.classList.add("running");
    btn.querySelector(".qa-run-btn span") && (btn.querySelector("span").textContent = "Running…");

    addLog("info", "=== WAMOS AIR QA SESSION STARTED ===");
    addLog("info", `URL: ${window.location.href}`);
    addLog("info", `Viewport: ${window.innerWidth}×${window.innerHeight}`);

    // Run sequentially with animation
    progress.style.width = "10%";
    await new Promise(r => setTimeout(r, 200));

    addLog("info", "--- Black Box Tests ---");
    runBlackBox();
    progress.style.width = "35%";
    await new Promise(r => setTimeout(r, 250));

    addLog("info", "--- White Box Tests ---");
    runWhiteBox();
    progress.style.width = "60%";
    await new Promise(r => setTimeout(r, 250));

    addLog("info", "--- Grey Box Tests ---");
    runGreyBox();
    progress.style.width = "80%";
    await new Promise(r => setTimeout(r, 250));

    addLog("info", "--- STQA Tests ---");
    runSTQA();
    progress.style.width = "100%";
    await new Promise(r => setTimeout(r, 200));

    const elapsed = ((Date.now() - QA.startTime) / 1000).toFixed(2);
    addLog("info", `=== DONE in ${elapsed}s | ${QA.stats.pass} pass / ${QA.stats.fail} fail / ${QA.stats.warn} warn ===`);

    btn.classList.remove("running");
    btn.innerHTML = `
      <svg class="qa-run-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      <div class="qa-spinner"></div>
      Re-run Tests
    `;
    btn.querySelector(".qa-run-btn") && null;

    renderResults();
  }

  // ══════════════════════════════════════════
  //  INIT
  // ══════════════════════════════════════════
  function init() {
    // Inject CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "css/qa-overlay.css";
    document.head.appendChild(link);

    buildPanel();

    // Auto-run after short delay
    setTimeout(() => {
      runAllTests();
      document.getElementById("qa-panel").classList.add("open");
    }, 800);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();

/**
 * Desk & Paw — Homepage Dynamic Renderer
 * Loads data/articles.json and powers featured reviews, category filtering, and search.
 * Pure Vanilla ES6 · Zero external dependencies · GitHub Pages compatible
 */

(function () {
  "use strict";

  const ICON_SVGS = {
    mouse: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="18" y="8" width="28" height="48" rx="14" fill="currentColor" fill-opacity="0.08"/>
      <line x1="32" y1="8" x2="32" y2="26"/>
      <rect x="29.5" y="16" width="5" height="9" rx="2.5" fill="currentColor"/>
      <path d="M18 32c6 3 22 3 28 0" stroke-opacity="0.45"/>
    </svg>`,
    charger: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="16" width="36" height="34" rx="8" fill="currentColor" fill-opacity="0.08"/>
      <line x1="24" y1="8" x2="24" y2="16"/>
      <line x1="40" y1="8" x2="40" y2="16"/>
      <path d="M35 23L26 35h7l-2 9 10-12h-7l1-9z" fill="currentColor" fill-opacity="0.22"/>
    </svg>`,
    lightbar: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="14" width="48" height="7" rx="3.5" fill="currentColor" fill-opacity="0.18"/>
      <path d="M26 21h12v9H26z" fill="currentColor" fill-opacity="0.08"/>
      <path d="M14 27l-5 24M24 27l-2 24M40 27l2 24M50 27l5 24" stroke-dasharray="3 4" stroke-opacity="0.55"/>
      <line x1="10" y1="53" x2="54" y2="53"/>
    </svg>`,
    keyboard: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="6" y="18" width="52" height="28" rx="6" fill="currentColor" fill-opacity="0.08"/>
      <rect x="12" y="24" width="6" height="5" rx="1.2"/><rect x="21" y="24" width="6" height="5" rx="1.2"/>
      <rect x="30" y="24" width="6" height="5" rx="1.2"/><rect x="39" y="24" width="6" height="5" rx="1.2"/>
      <rect x="48" y="24" width="4" height="5" rx="1.2"/>
      <rect x="12" y="34" width="8" height="5" rx="1.2"/><rect x="23" y="34" width="18" height="5" rx="1.2" fill="currentColor" fill-opacity="0.22"/>
      <rect x="44" y="34" width="8" height="5" rx="1.2"/>
    </svg>`,
    ssd: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="10" y="18" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08"/>
      <rect x="17" y="25" width="18" height="14" rx="2.5" stroke-opacity="0.65"/>
      <circle cx="44" cy="32" r="3" fill="currentColor"/>
      <line x1="28" y1="46" x2="28" y2="54"/>
      <line x1="36" y1="46" x2="36" y2="54"/>
      <line x1="23" y1="54" x2="41" y2="54"/>
    </svg>`,
    feeder: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 14h28l3 24H15l3-24z" fill="currentColor" fill-opacity="0.08"/>
      <path d="M10 38h44v6a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8v-6z" fill="currentColor" fill-opacity="0.14"/>
      <circle cx="32" cy="25" r="4"/>
      <path d="M26 9c3.5-3 8.5-3 12 0" stroke-opacity="0.6"/>
    </svg>`,
    carcover: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 20c0-4 3-7 7-7h26c4 0 7 3 7 7v24a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V20z" fill="currentColor" fill-opacity="0.08"/>
      <path d="M12 31h40" stroke-dasharray="4 3"/>
      <path d="M24 22l4 4 8-8" stroke-opacity="0.7"/>
      <circle cx="24" cy="40" r="2.2" fill="currentColor"/>
      <circle cx="40" cy="40" r="2.2" fill="currentColor"/>
    </svg>`,
    litterbox: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="30" r="20" fill="currentColor" fill-opacity="0.08"/>
      <ellipse cx="32" cy="31" rx="10" ry="12" fill="var(--bg-surface, #fff)" fill-opacity="0.8"/>
      <path d="M14 48h36v4a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-4z" fill="currentColor" fill-opacity="0.18"/>
      <circle cx="32" cy="14" r="1.8" fill="currentColor"/>
    </svg>`,
    dogbed: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="20" width="48" height="28" rx="12" fill="currentColor" fill-opacity="0.08"/>
      <rect x="15" y="27" width="34" height="14" rx="7" fill="currentColor" fill-opacity="0.14"/>
      <line x1="20" y1="34" x2="44" y2="34" stroke-dasharray="3 3" stroke-opacity="0.65"/>
      <path d="M14 52h36" stroke-opacity="0.45"/>
    </svg>`,
    vacuum: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="12" y="24" width="24" height="26" rx="8" fill="currentColor" fill-opacity="0.1"/>
      <circle cx="24" cy="37" r="6"/>
      <path d="M36 32h7c4 0 7-4 7-9v-8" />
      <rect x="44" y="9" width="12" height="7" rx="2.5" fill="currentColor" fill-opacity="0.2"/>
      <line x1="18" y1="18" x2="30" y2="18"/>
    </svg>`,
    cabletray: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 24h48l-5 18H13z" fill="currentColor" fill-opacity="0.1"/>
      <path d="M20 24v-7h24v7"/>
      <path d="M18 50c6-4 10 3 16 0s10 3 14-1" stroke-opacity="0.55"/>
    </svg>`,
    silentmouse: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="16" y="8" width="28" height="48" rx="14" fill="currentColor" fill-opacity="0.08"/>
      <line x1="30" y1="8" x2="30" y2="26"/>
      <rect x="27.5" y="16" width="5" height="9" rx="2.5" fill="currentColor"/>
      <path d="M50 22l5-4M52 32h6" stroke-opacity="0.55"/>
    </svg>`,
    fountain: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 8c8 12 14 19 14 27a14 14 0 1 1-28 0c0-8 6-15 14-27z" fill="currentColor" fill-opacity="0.1"/>
      <path d="M26 38a6 6 0 0 0 6 6"/>
    </svg>`,
    chewtoy: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 14a8 8 0 1 1 8 8l8 8a8 8 0 1 1 8 8 8 8 0 1 1-8-8l-8-8a8 8 0 1 1-8-8z" fill="currentColor" fill-opacity="0.1"/>
    </svg>`,
    cushion: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 38c8-10 36-10 44 0-2 8-10 12-22 12S12 46 10 38z" fill="currentColor" fill-opacity="0.1"/>
      <path d="M18 30c6-8 22-8 28 0M32 18v6"/>
    </svg>`,
    scratcher: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="26" y="10" width="12" height="38" rx="3" fill="currentColor" fill-opacity="0.1"/>
      <path d="M26 18h12M26 26h12M26 34h12M14 54h36"/>
    </svg>`,
    hairremover: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="12" width="28" height="18" rx="6" fill="currentColor" fill-opacity="0.1"/>
      <path d="M42 21h6l4 16M20 42c4-3 8 2 12 0s8 2 12-1"/>
    </svg>`,
    default: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="12" y="10" width="40" height="44" rx="6" fill="currentColor" fill-opacity="0.08"/>
      <line x1="20" y1="24" x2="44" y2="24"/>
      <line x1="20" y1="34" x2="44" y2="34"/>
      <line x1="20" y1="44" x2="34" y2="44"/>
    </svg>`
  };

  const ARROW_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;

  const state = {
    articles: [],
    activeCategory: "All",
    searchQuery: ""
  };

  const els = {
    featuredGrid: document.getElementById("featured-grid"),
    articlesGrid: document.getElementById("articles-grid"),
    resultsMeta: document.getElementById("results-meta"),
    searchInput: document.getElementById("article-search"),
    filterButtons: document.querySelectorAll("[data-filter]"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    siteNav: document.getElementById("site-nav"),
    yearSpan: document.getElementById("current-year")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCategoryClass(category) {
    return category === "Pet Gear" ? "pet" : "tech";
  }

  function getIconSvg(iconKey) {
    return ICON_SVGS[iconKey] || ICON_SVGS.default;
  }

  function getCardImage(item) {
    const slug = (item.url || "").split("/").pop().replace(/\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) return "";
    return `<img class="card-art-img" src="images/pins/${slug}.svg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.remove()">`;
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featured = state.articles.filter((item) => item.featured).slice(0, 3);
    if (!featured.length) {
      els.featuredGrid.innerHTML = "";
      return;
    }

    const [lead, ...secondary] = featured;
    const leadCat = getCategoryClass(lead.category);

    const leadHtml = `
      <a class="featured-card featured-lead" href="${escapeHtml(lead.url)}">
        <div class="card-art card-art--${leadCat}">
          <span class="card-art-label">Editor's Pick</span>
          ${getCardImage(lead)}
          ${getIconSvg(lead.icon)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="cat-tag cat-tag--${leadCat}">${escapeHtml(lead.category)}</span>
            <span>${escapeHtml(formatDate(lead.date))}${lead.readTime ? " · " + escapeHtml(lead.readTime) : ""}</span>
          </div>
          <h3>${escapeHtml(lead.title)}</h3>
          <p class="card-summary">${escapeHtml(lead.summary)}</p>
          <span class="card-footer-link">Read full buying guide ${ARROW_SVG}</span>
        </div>
      </a>
    `;

    const secondaryHtml = secondary
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="featured-card featured-sub" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">Featured</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");

    els.featuredGrid.innerHTML = `
      ${leadHtml}
      <div class="featured-secondary-stack">${secondaryHtml}</div>
    `;
  }

  function getFilteredArticles() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.articles.filter((article) => {
      const matchesCat =
        state.activeCategory === "All" || article.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderGrid() {
    if (!els.articlesGrid) return;
    const filtered = getFilteredArticles();

    if (els.resultsMeta) {
      const catLabel =
        state.activeCategory === "All" ? "all categories" : state.activeCategory;
      const queryPart = state.searchQuery.trim()
        ? ` matching "${state.searchQuery.trim()}"`
        : "";
      els.resultsMeta.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? "review" : "reviews"
      } in ${catLabel}${queryPart}.`;
    }

    if (!filtered.length) {
      els.articlesGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching reviews found</h3>
          <p>Try clearing your search keyword or switching to <strong>All Reviews</strong>.</p>
          <button type="button" class="btn-secondary" id="reset-filters-btn">Show all reviews</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          syncActiveButtons();
          renderGrid();
        });
      }
      return;
    }

    els.articlesGrid.innerHTML = filtered
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="article-card" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">${escapeHtml(item.category)}</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read full review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function syncActiveButtons() {
    els.filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    els.navFilterLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-filter") === state.activeCategory;
      link.classList.toggle("active", active);
    });
  }

  function setCategory(category, shouldScroll) {
    state.activeCategory = category;
    syncActiveButtons();
    renderGrid();
    if (shouldScroll) {
      const catalog = document.getElementById("reviews-catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-filter") || "All", false);
      });
    });

    els.navFilterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetCat = link.getAttribute("data-nav-filter");
        if (targetCat && els.articlesGrid) {
          event.preventDefault();
          setCategory(targetCat, true);
          if (els.siteNav) els.siteNav.classList.remove("open");
          if (els.mobileMenuBtn) els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderGrid();
      });
    }

    if (els.mobileMenuBtn && els.siteNav) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = els.siteNav.classList.toggle("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function applyUrlCategoryParam() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "Tech & Gadgets" || cat === "Pet Gear") {
      state.activeCategory = cat;
      syncActiveButtons();
      return true;
    }
    return false;
  }

  async function init() {
    if (els.yearSpan) {
      els.yearSpan.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    const hasParam = applyUrlCategoryParam();

    try {
      const response = await fetch("data/articles.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("articles.json must contain a JSON array");
      }
      state.articles = data.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      renderFeatured();
      renderGrid();
      if (hasParam) {
        const catalog = document.getElementById("reviews-catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      if (els.articlesGrid) {
        els.articlesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Unable to load reviews</h3>
            <p>Please serve this site over HTTP (for example via GitHub Pages or <code>python3 -m http.server</code>) so <code>data/articles.json</code> can load properly.</p>
          </div>
        `;
      }
      console.error("Failed to load data/articles.json:", error);
    }
  }

  init();
})();

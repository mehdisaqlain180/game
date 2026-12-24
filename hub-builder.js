import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const SITE_ORIGIN = 'https://gravitygamez.fun';

function loadBrowserRegistry(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window;
}

const gamesRegistry = loadBrowserRegistry(path.join(__dirname, 'games-data.js'));
const blogRegistry = loadBrowserRegistry(path.join(__dirname, 'blog-data.js'));
const editorialRegistry = loadBrowserRegistry(path.join(__dirname, 'game-content.js'));

export const GAMES_DATA = gamesRegistry.GAMES_DATA || [];
export const GENRE_METADATA = gamesRegistry.GENRE_METADATA || [];
export const TAG_METADATA = gamesRegistry.TAG_METADATA || [];
export const BLOG_ARTICLES = blogRegistry.BLOG_ARTICLES || [];
export const GAME_EDITORIAL_CONTENT = editorialRegistry.GAME_EDITORIAL_CONTENT || {};

const playTemplate = fs.readFileSync(path.join(__dirname, 'play.html'), 'utf8');
const articleTemplate = fs.readFileSync(path.join(__dirname, 'article.html'), 'utf8');

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function replaceMetaTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, () => replacement) : html;
}

function toIsoDate(dateStr = '') {
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return '2026-11-27';
}

function renderSiteHeader({ activeNav = '' } = {}) {
  return `<header class="site-header">
    <div class="brand-group">
      <a href="/index.html" class="brand-link" title="Gravity Games Home">
        <img src="/logo.png" alt="Gravity Games" class="brand-logo-img" width="480" height="125">
      </a>
    </div>

    <div class="search-container">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="search" id="searchInput" class="search-input" placeholder="Search all ${GAMES_DATA.length} games..." autocomplete="off" aria-label="Search games">
        <span class="search-shortcut" aria-hidden="true">/</span>
      </div>
    </div>

    <div class="header-nav-group">
      <nav class="header-actions" aria-label="Primary navigation">
        <a href="/index.html" class="nav-link${activeNav === 'home' ? ' active' : ''}">All Games</a>
        <a href="/index.html?cat=trending" class="nav-link">Trending</a>
        <a href="/index.html?cat=favorites" class="nav-link">Favorites</a>
        <a href="/tags/" class="nav-link${activeNav === 'tags' ? ' active' : ''}">Tags</a>
        <a href="/blog.html" class="nav-link${activeNav === 'guides' ? ' active' : ''}">Guides</a>
      </nav>
      <button type="button" class="btn-surprise js-random-game" title="Launch a random game">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="16 3 21 3 21 8"></polyline>
          <line x1="4" y1="20" x2="21" y2="3"></line>
          <polyline points="21 16 21 21 16 21"></polyline>
          <line x1="15" y1="15" x2="21" y2="21"></line>
          <line x1="4" y1="4" x2="9" y2="9"></line>
        </svg>
        <span>Surprise Me</span>
      </button>
    </div>
  </header>`;
}

function renderSiteFooter() {
  const tagLinksHtml = TAG_METADATA.map((tag) =>
    `<a href="/tags/${escapeHtml(tag.slug)}" class="footer-tag-link">#${escapeHtml(tag.name)}</a>`
  ).join('');

  return `<footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand-col">
        <a href="/index.html">
          <img src="/logo.png" alt="Gravity Games" class="footer-logo-img" width="480" height="125" loading="lazy">
        </a>
        <p class="footer-desc">
          Gravity Games (gravitygamez.fun) delivers free, instant HTML5 browser games built for mobile and desktop with zero downloads or logins.
        </p>
      </div>

      <div>
        <h3 class="footer-col-title">Game Genres</h3>
        <ul class="footer-nav-list">
          <li><a href="/games/action" class="footer-nav-link">Action &amp; Rage Games</a></li>
          <li><a href="/games/arcade" class="footer-nav-link">Arcade &amp; 3D Sandbox</a></li>
          <li><a href="/games/puzzle" class="footer-nav-link">Puzzle &amp; Chess</a></li>
          <li><a href="/games/skill" class="footer-nav-link">Skill &amp; One Button</a></li>
          <li><a href="/games/adventure" class="footer-nav-link">Adventure &amp; Simulation</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-col-title">Guides &amp; Info</h3>
        <ul class="footer-nav-list">
          <li><a href="/tags/" class="footer-nav-link">All Game Tags</a></li>
          <li><a href="/blog.html" class="footer-nav-link">Gaming Blog &amp; Guides</a></li>
          <li><a href="/games-online-free" class="footer-nav-link">Games Online Free 2026</a></li>
          <li><a href="/online-games-for-free" class="footer-nav-link">Online Games for Free</a></li>
          <li><a href="/free-browser-games-like-minecraft" class="footer-nav-link">Games Like Minecraft</a></li>
          <li><a href="/about.html" class="footer-nav-link">About Gravity Games</a></li>
          <li><a href="/contact.html" class="footer-nav-link">Developer Contact</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-col-title">Legal &amp; Privacy</h3>
        <ul class="footer-nav-list">
          <li><a href="/privacy.html" class="footer-nav-link">Privacy Policy</a></li>
          <li><a href="/cookies.html" class="footer-nav-link">Cookie Policy</a></li>
          <li><a href="/terms.html" class="footer-nav-link">Terms of Service</a></li>
          <li><button type="button" class="footer-nav-link footer-cookie-btn js-open-cookie-prefs">Cookie Preferences</button></li>
        </ul>
      </div>
    </div>

    <div class="footer-tags-bar" aria-label="Popular game tags">
      <span class="footer-tags-label">Popular Tags:</span>
      <div class="footer-tags-links">${tagLinksHtml}</div>
    </div>

    <div class="footer-bottom">
      <span>&copy; 2026 Gravity Games (gravitygamez.fun). All rights reserved.</span>
    </div>
  </footer>`;
}

function renderMobileBottomNav() {
  return `<nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
    <a href="/index.html" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2"></rect>
        <circle cx="8" cy="12" r="2"></circle>
        <path d="M15 9v6"></path>
        <path d="M12 12h6"></path>
      </svg>
      <span>Games</span>
    </a>
    <a href="/index.html?cat=trending" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Trending</span>
    </a>
    <a href="/tags/" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
      <span>Tags</span>
    </a>
    <a href="/blog.html" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
      <span>Guides</span>
    </a>
  </nav>`;
}

function renderGameCards(gamesList) {
  return gamesList.map((game) => `
    <div class="game-card-slot">
      <a href="/play.html?game=${escapeHtml(game.slug)}" class="game-cover-card" data-slug="${escapeHtml(game.slug)}" title="Play ${escapeHtml(game.title)}">
        <img src="/${encodeURI(game.paths.cover)}" alt="${escapeHtml(game.title)} cover artwork" class="cover-art" width="320" height="180" loading="lazy" referrerpolicy="no-referrer">
        <div class="cover-overlay">
          <div class="cover-card-header">
            <img src="/${encodeURI(game.paths.icon)}" alt="${escapeHtml(game.title)} icon" class="cover-card-icon" width="40" height="40" loading="lazy" referrerpolicy="no-referrer">
            <span class="cover-card-title">${escapeHtml(game.title)}</span>
          </div>
          <div class="cover-card-meta">
            <span class="cover-card-category">${escapeHtml(game.category)} · ${escapeHtml(game.plays)}</span>
            <span class="cover-card-rating tabular-nums">★ ${escapeHtml(String(game.rating))}</span>
          </div>
        </div>
      </a>
      <button type="button" class="card-peek-btn" data-peek-slug="${escapeHtml(game.slug)}" title="Quick preview ${escapeHtml(game.title)}" aria-label="Quick preview ${escapeHtml(game.title)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
    </div>
  `).join('');
}

function renderGuidesGrid(relatedGuides) {
  return relatedGuides.map((article) => {
    const url = article.customUrl ? `/${article.customUrl}` : `/article.html?id=${encodeURIComponent(article.id)}`;
    return `
      <article class="blog-card">
        <a href="${url}" title="${escapeHtml(article.title)}">
          <img src="/${encodeURI(article.banner || 'Images/GravityGamez.png')}" alt="${escapeHtml(article.title)}" class="blog-card-thumb" width="400" height="225" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">${escapeHtml(article.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(article.readTime || '5 min read')}</span>
          </div>
          <h3 class="blog-card-title"><a href="${url}">${escapeHtml(article.title)}</a></h3>
          <p class="blog-card-excerpt">${escapeHtml(article.excerpt)}</p>
          <div class="blog-card-actions">
            <a href="${url}" class="blog-read-link">Read Guide &rarr;</a>
            ${article.gameSlug ? `<a href="/play.html?game=${encodeURIComponent(article.gameSlug)}" class="blog-play-link">Play Game</a>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderDocumentHead({ seoTitle, metaDescription, canonicalUrl, ogImageUrl, schemaId, schema }) {
  return `<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PFRTFWCV"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${escapeHtml(seoTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDescription)}">
  <meta name="theme-color" content="#0E1016">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="manifest" href="/manifest.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Gravity Games">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(seoTitle)}">
  <meta property="og:description" content="${escapeHtml(metaDescription)}">
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}">
  <meta name="twitter:title" content="${escapeHtml(seoTitle)}">
  <meta name="twitter:description" content="${escapeHtml(metaDescription)}">
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">

  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png?v=2">
  <link rel="shortcut icon" href="/favicon.ico?v=2">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">

  <script id="${escapeHtml(schemaId)}" type="application/ld+json">${safeJsonLd(schema)}</script>
</head>`;
}

function getRelatedGamesForSlug(game, limit = 4) {
  return [...GAMES_DATA]
    .filter((g) => g.slug !== game.slug)
    .sort((a, b) => {
      const aMatches = (a.tags || []).filter((t) => (game.tags || []).includes(t)).length + (a.category === game.category ? 2 : 0);
      const bMatches = (b.tags || []).filter((t) => (game.tags || []).includes(t)).length + (b.category === game.category ? 2 : 0);
      return bMatches - aMatches;
    })
    .slice(0, limit);
}

function formatControlLabel(key) {
  if (key === 'mobile') return 'Mobile Touch';
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
}

function renderControlsTableHtml(controls = {}) {
  const rows = Object.entries(controls)
    .map(([key, val]) => `<tr><th scope="row">${escapeHtml(formatControlLabel(key))}</th><td>${escapeHtml(val)}</td></tr>`)
    .join('');
  return `<table class="controls-table"><thead><tr><th scope="col">Action / Device</th><th scope="col">Input</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderRelatedCardsRelative(gamesList) {
  return gamesList.map((g) => `
    <div class="game-card-slot">
      <a href="play.html?game=${escapeHtml(g.slug)}" class="game-cover-card" data-slug="${escapeHtml(g.slug)}" title="Play ${escapeHtml(g.title)} Free Online">
        <img src="${encodeURI(g.paths.cover)}" alt="Play ${escapeHtml(g.title)} - ${escapeHtml(g.category)} browser game" class="cover-art" width="320" height="180" loading="lazy" referrerpolicy="no-referrer">
        <div class="cover-overlay">
          <div class="cover-card-header">
            <img src="${encodeURI(g.paths.icon)}" alt="${escapeHtml(g.title)} icon" class="cover-card-icon" width="40" height="40" loading="lazy" referrerpolicy="no-referrer">
            <span class="cover-card-title">${escapeHtml(g.title)}</span>
          </div>
          <div class="cover-card-meta">
            <span class="cover-card-category">${escapeHtml(g.category)} · ${escapeHtml(g.plays)}</span>
            <span class="cover-card-rating tabular-nums">★ ${escapeHtml(String(g.rating))}</span>
          </div>
        </div>
      </a>
      <button type="button" class="card-peek-btn" data-peek-slug="${escapeHtml(g.slug)}" title="Quick preview ${escapeHtml(g.title)}" aria-label="Quick preview ${escapeHtml(g.title)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
    </div>
  `).join('');
}

function getTagHref(label) {
  const lower = String(label || '').toLowerCase().trim();
  const tagMeta = TAG_METADATA.find((t) =>
    t.slug === lower ||
    t.name.toLowerCase() === lower ||
    (t.matchTags || []).some((mt) => String(mt).toLowerCase() === lower)
  );
  return tagMeta ? `/tags/${encodeURIComponent(tagMeta.slug)}` : `/index.html?q=${encodeURIComponent(label)}`;
}

export function buildPlayHtml(gameSlug) {
  const cleanSlug = String(gameSlug || '').trim().toLowerCase();
  const game = cleanSlug
    ? GAMES_DATA.find((g) => g.slug.toLowerCase() === cleanSlug)
    : GAMES_DATA[0];
  if (!game) return cleanSlug ? null : playTemplate;

  const editorial = GAME_EDITORIAL_CONTENT[game.slug] || null;
  const introText = (editorial && editorial.intro) ? editorial.intro : game.description;
  const objectiveParas = (editorial && Array.isArray(editorial.objective)) ? editorial.objective : [];
  const tipsList = (editorial && Array.isArray(editorial.tips)) ? editorial.tips : [];
  const faqItems = (editorial && Array.isArray(editorial.faqs)) ? editorial.faqs : [];
  const relatedGames = getRelatedGamesForSlug(game, 4);

  const pageTitle = `Play ${game.title} Free Online — Gravity Games`;
  const pageDesc = `${game.tagline} ${introText}`.replace(/\s+/g, ' ').trim().slice(0, 158);
  const canonicalUrl = `${SITE_ORIGIN}/play.html?game=${encodeURIComponent(game.slug)}`;
  const coverRel = game.paths.cover || game.paths.banner || game.paths.icon;
  const coverUrl = `${SITE_ORIGIN}/${encodeURI(coverRel)}`;
  const isMultiplayer = (game.tags || []).some((t) => ['Multiplayer', '2-Player', 'Split-Screen'].includes(t));

  const graph = [
    {
      '@type': 'VideoGame',
      name: game.title,
      description: `${introText} ${objectiveParas.join(' ')}`.trim(),
      genre: game.category,
      url: canonicalUrl,
      image: coverUrl,
      applicationCategory: 'Game',
      operatingSystem: 'Web Browser, iOS, Android, Windows, macOS',
      playMode: isMultiplayer ? 'MultiPlayer' : 'SinglePlayer',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(game.rating || 4.8),
        bestRating: '5',
        worstRating: '1',
        ratingCount: String(game.ratingCount || 1250),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: game.category, item: `${SITE_ORIGIN}/games/${encodeURIComponent(game.category.toLowerCase())}` },
        { '@type': 'ListItem', position: 3, name: game.title, item: canonicalUrl },
      ],
    },
  ];

  if (faqItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqItems.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  const controlsTableHtml = renderControlsTableHtml(game.controls || {});
  const objectiveHtml = objectiveParas.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  const tipsHtml = tipsList.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('');
  const faqHtml = faqItems.map((faq) => `
    <div class="game-faq-item">
      <h3 class="game-faq-q">${escapeHtml(faq.q)}</h3>
      <p class="game-faq-a">${escapeHtml(faq.a)}</p>
    </div>
  `).join('');
  const tagsHtml = (game.tags || [])
    .map((t) => `<a href="${escapeHtml(getTagHref(t))}">#${escapeHtml(t)}</a>`)
    .join('<span aria-hidden="true">·</span>');
  const metaLineHtml = `<strong>★ ${escapeHtml(String(game.rating))}</strong> <span class="tabular-nums" style="color:var(--text-secondary);">(${Number(game.ratingCount || 1250).toLocaleString('en-US')} reviews)</span><span aria-hidden="true">·</span><a href="/games/${encodeURIComponent(game.category.toLowerCase())}" style="color:#C2B8FF; font-weight:600;">${escapeHtml(game.category)}</a><span aria-hidden="true">·</span><span class="tabular-nums">${escapeHtml(game.plays)} plays</span>`;

  let html = playTemplate;
  html = replaceMetaTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
  html = replaceMetaTag(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
  html = replaceMetaTag(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`);
  html = replaceMetaTag(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(pageTitle)}">`);
  html = replaceMetaTag(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${escapeHtml(coverUrl)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(pageTitle)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${escapeHtml(coverUrl)}">`);
  html = replaceMetaTag(html, /<img id="splashGameIcon"[^>]*>/, `<img id="splashGameIcon" src="${encodeURI(game.paths.icon)}" alt="${escapeHtml(game.title)} icon" class="player-thumb-icon" width="64" height="64" style="width:64px; height:64px; border-radius:14px;">`);
  html = replaceMetaTag(html, /<img id="gameThumbIcon"[^>]*>/, `<img id="gameThumbIcon" src="${encodeURI(game.paths.icon)}" alt="${escapeHtml(game.title)} icon" class="player-thumb-icon" width="48" height="48" referrerpolicy="no-referrer">`);
  html = replaceMetaTag(html, /<h1 class="player-game-title" id="gameDisplayTitle">[^<]*<\/h1>/, `<h1 class="player-game-title" id="gameDisplayTitle">${escapeHtml(game.title)}</h1>`);
  html = replaceMetaTag(html, /<span class="player-game-tagline" id="gameDisplayTagline">[^<]*<\/span>/, `<span class="player-game-tagline" id="gameDisplayTagline">${escapeHtml(game.tagline)}</span>`);
  html = replaceMetaTag(html, /<div class="game-meta-line" id="gameMetaLine"><\/div>/, `<div class="game-meta-line" id="gameMetaLine">${metaLineHtml}</div>`);
  html = replaceMetaTag(html, /<p class="game-description-body" id="gameDescriptionText">[^<]*<\/p>/, `<p class="game-description-body" id="gameDescriptionText">${escapeHtml(introText)}</p>`);
  html = replaceMetaTag(html, /<div class="controls-table-wrap" id="gameControlsTableWrap"><\/div>/, `<div class="controls-table-wrap" id="gameControlsTableWrap">${controlsTableHtml}</div>`);
  html = replaceMetaTag(html, /<div class="game-objective-body" id="gameObjectiveSection"><\/div>/, `<div class="game-objective-body" id="gameObjectiveSection">${objectiveHtml}</div>`);
  html = replaceMetaTag(html, /<ul class="game-tips-list" id="gameTipsList"><\/ul>/, `<ul class="game-tips-list" id="gameTipsList">${tipsHtml}</ul>`);
  html = replaceMetaTag(html, /<div class="game-faq-list" id="gameFaqList"><\/div>/, `<div class="game-faq-list" id="gameFaqList">${faqHtml}</div>`);
  html = replaceMetaTag(html, /<div class="game-tags-line" id="gameTagsContainer"><\/div>/, `<div class="game-tags-line" id="gameTagsContainer">${tagsHtml}</div>`);
  html = replaceMetaTag(html, /<div class="covers-grid" id="playerRelatedGrid"><\/div>/, `<div class="covers-grid" id="playerRelatedGrid">${renderRelatedCardsRelative(relatedGames)}</div>`);

  const schemaTag = `  <script id="dynamicGameSchema" type="application/ld+json">${safeJsonLd(schema)}</script>\n</head>`;
  html = html.replace('</head>', () => schemaTag);
  return html;
}

export function buildArticleHtml(articleId) {
  const cleanId = String(articleId || '').trim().toLowerCase();
  const article = cleanId
    ? BLOG_ARTICLES.find((a) => a.id.toLowerCase() === cleanId)
    : BLOG_ARTICLES[0];
  if (!article) return cleanId ? null : articleTemplate;

  const pageTitle = `${article.title} — Gravity Games`;
  const pageDesc = article.meta || article.excerpt || '';
  const canonicalUrl = `${SITE_ORIGIN}/article.html?id=${encodeURIComponent(article.id)}`;
  const bannerRel = article.banner || 'Images/GravityGamez.png';
  const bannerUrl = `${SITE_ORIGIN}/${encodeURI(bannerRel)}`;
  const isoDate = toIsoDate(article.date);
  const ctaHref = article.gameSlug ? `play.html?game=${encodeURIComponent(article.gameSlug)}` : 'index.html';
  const ctaLabel = article.gameSlug
    ? (article.group === 'lists' ? 'Play Featured Game &rarr;' : 'Play This Game Now &rarr;')
    : 'Browse Games &rarr;';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: pageDesc,
        image: bannerUrl,
        datePublished: isoDate,
        dateModified: isoDate,
        author: { '@type': 'Organization', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
        publisher: {
          '@type': 'Organization',
          name: 'Gravity Games',
          logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/logo.png` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: `${SITE_ORIGIN}/blog.html` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
    ],
  };

  let html = articleTemplate;
  html = replaceMetaTag(html, /<title id="articlePageTitle">[\s\S]*?<\/title>/, `<title id="articlePageTitle">${escapeHtml(pageTitle)}</title>`);
  html = replaceMetaTag(html, /<meta name="description" id="articleMetaDesc" content="[^"]*">/, `<meta name="description" id="articleMetaDesc" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
  html = replaceMetaTag(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`);
  html = replaceMetaTag(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(pageTitle)}">`);
  html = replaceMetaTag(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${escapeHtml(bannerUrl)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(pageTitle)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(pageDesc)}">`);
  html = replaceMetaTag(html, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${escapeHtml(bannerUrl)}">`);
  html = replaceMetaTag(html, /<h1 class="article-title" id="articleHeading">[^<]*<\/h1>/, `<h1 class="article-title" id="articleHeading">${escapeHtml(article.title)}</h1>`);
  html = replaceMetaTag(html, /<span id="articleCategory"([^>]*)>[^<]*<\/span>/, `<span id="articleCategory"$1>${escapeHtml(article.category)}</span>`);
  html = replaceMetaTag(html, /<span id="articleDate">[^<]*<\/span>/, `<span id="articleDate">${escapeHtml(article.date || 'November 27, 2026')}</span>`);
  html = replaceMetaTag(html, /<span id="articleReadTime">[^<]*<\/span>/, `<span id="articleReadTime">${escapeHtml(article.readTime || '4 min read')}</span>`);
  html = replaceMetaTag(
    html,
    /<img id="articleBannerImg"[^>]*>/,
    `<img id="articleBannerImg" src="${escapeHtml(bannerRel)}" alt="${escapeHtml(article.title)}" width="880" height="495" style="width:100%; height:auto; aspect-ratio:16/9; object-fit:cover; border-radius:var(--radius-md); margin-bottom:24px; border:var(--border-subtle);" referrerpolicy="no-referrer">`
  );
  html = replaceMetaTag(html, /<div class="article-prose" id="articleBody"><\/div>/, `<div class="article-prose" id="articleBody">${article.body || ''}</div>`);
  html = replaceMetaTag(html, /<div id="articleFollowUp" class="article-prose"><\/div>/, `<div id="articleFollowUp" class="article-prose">${article.followUp || ''}</div>`);
  html = replaceMetaTag(html, /<a id="articlePlayCta"[^>]*>[\s\S]*?<\/a>/, `<a id="articlePlayCta" href="${escapeHtml(ctaHref)}" class="bento-play-btn" style="margin-top: 0;">${ctaLabel}</a>`);

  const schemaTag = `  <script id="dynamicArticleSchema" type="application/ld+json">${safeJsonLd(schema)}</script>\n</head>`;
  html = html.replace('</head>', () => schemaTag);
  return html;
}

export function buildGenreHtml(rawGenreSlug) {
  const cleanSlug = String(rawGenreSlug || '').toLowerCase().trim().replace(/\.html$/, '');
  const genre = GENRE_METADATA.find((g) => g.slug === cleanSlug);
  if (!genre) return null;

  const genreGames = GAMES_DATA.filter((g) => g.category.toLowerCase() === genre.slug);
  const genreGameSlugs = new Set(genreGames.map((g) => g.slug));
  let relatedGuides = BLOG_ARTICLES.filter((a) => a.gameSlug && genreGameSlugs.has(a.gameSlug));
  relatedGuides = relatedGuides.length ? relatedGuides.slice(0, 3) : BLOG_ARTICLES.slice(0, 3);

  const canonicalUrl = `${SITE_ORIGIN}/games/${encodeURIComponent(genre.slug)}`;
  const ogImageRel = genre.ogImage || (genreGames[0] && genreGames[0].paths.cover) || 'Images/GravityGamez.png';
  const ogImageUrl = `${SITE_ORIGIN}/${encodeURI(ogImageRel)}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: genre.headline,
        description: genre.metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: `${genre.name} Browser Games`,
        numberOfItems: genreGames.length,
        itemListElement: genreGames.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_ORIGIN}/play.html?game=${encodeURIComponent(game.slug)}`,
          name: game.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gravity Games', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Genres', item: `${SITE_ORIGIN}/games/` },
          { '@type': 'ListItem', position: 3, name: `${genre.name} Games`, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: (genre.faqs || []).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  const switcherHtml = GENRE_METADATA.map((item) => {
    const activeClass = item.slug === genre.slug ? ' active' : '';
    return `<a href="/games/${escapeHtml(item.slug)}" class="filter-pill${activeClass}">${escapeHtml(item.name)}</a>`;
  }).join('');

  const tagsStripHtml = TAG_METADATA.map((tag) => {
    const matchSet = new Set((tag.matchTags || []).map((m) => String(m).toLowerCase()));
    const count = GAMES_DATA.filter((g) => (g.tags || []).some((t) => matchSet.has(String(t).toLowerCase()))).length;
    return `<a href="/tags/${escapeHtml(tag.slug)}" class="tag-hub-link"><span>#${escapeHtml(tag.name)}</span><span class="tag-hub-count tabular-nums">${count}</span></a>`;
  }).join('');

  const faqsHtml = (genre.faqs || []).map((faq) => `
    <div class="genre-faq-item">
      <h3 class="genre-faq-q">${escapeHtml(faq.q)}</h3>
      <p class="genre-faq-a">${escapeHtml(faq.a)}</p>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="en">
${renderDocumentHead({
  seoTitle: genre.seoTitle,
  metaDescription: genre.metaDescription,
  canonicalUrl,
  ogImageUrl,
  schemaId: 'dynamicGenreSchema',
  schema,
})}
<body>
  ${renderSiteHeader()}

  <div class="app-container">
    <main class="main-viewport">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <a href="/games/">Genres</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(genre.name)} Games</span>
      </nav>

      <section class="genre-hero" aria-label="${escapeHtml(genre.name)} genre overview">
        <div class="genre-hero-meta tabular-nums">
          <span>${genreGames.length} ${genreGames.length === 1 ? 'Game' : 'Games'}</span>
          <span aria-hidden="true">·</span>
          <span>Zero Downloads</span>
          <span aria-hidden="true">·</span>
          <span>Mobile &amp; Desktop</span>
        </div>
        <h1 class="genre-hero-title">${escapeHtml(genre.headline)}</h1>
        <p class="genre-hero-intro">${escapeHtml(genre.intro)}</p>
      </section>

      <div class="genre-switcher-strip">
        <nav class="genre-switcher-links" aria-label="Browse genres">
          <a href="/index.html" class="filter-pill">All ${GAMES_DATA.length} Games</a>
          ${switcherHtml}
        </nav>

        <div class="sort-segmented-group" role="group" aria-label="Sort ${escapeHtml(genre.name)} games">
          <button type="button" class="sort-btn active" data-genre-sort="featured" aria-pressed="true">Featured</button>
          <button type="button" class="sort-btn" data-genre-sort="rating" aria-pressed="false">Top Rated</button>
          <button type="button" class="sort-btn" data-genre-sort="plays" aria-pressed="false">Most Played</button>
          <button type="button" class="sort-btn" data-genre-sort="alpha" aria-pressed="false">A–Z</button>
        </div>
      </div>

      <section aria-label="${escapeHtml(genre.name)} catalog">
        <div class="covers-grid" id="genreGamesGrid" data-genre="${escapeHtml(genre.slug)}">
          ${renderGameCards(genreGames)}
        </div>
      </section>

      <section aria-label="Explore games by tag">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Explore by Popular Tag</h2>
          </div>
          <a href="/tags/" class="section-meta-link">View all tags &rarr;</a>
        </div>
        <nav class="tag-hub-strip" aria-label="Curated game tag hubs">
          ${tagsStripHtml}
        </nav>
      </section>

      <section aria-label="${escapeHtml(genre.name)} guides">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">${escapeHtml(genre.name)} Strategy Guides</h2>
          </div>
          <a href="/blog.html" class="section-meta-link">Browse all guides &rarr;</a>
        </div>
        <div class="guides-home-grid">
          ${renderGuidesGrid(relatedGuides)}
        </div>
      </section>

      <section class="genre-faq-section" aria-label="Frequently asked questions">
        <h2 class="section-title">${escapeHtml(genre.name)} Games FAQ</h2>
        <div class="genre-faq-list">
          ${faqsHtml}
        </div>
      </section>
    </main>
  </div>

  ${renderSiteFooter()}
  ${renderMobileBottomNav()}

  <script src="/games-data.js"></script>
  <script src="/blog-data.js"></script>
  <script src="/app-core.js"></script>
  <script src="/previews.js"></script>
  <script src="/genre.js"></script>
</body>
</html>`;
}

export function buildTagHtml(rawTagSlug) {
  const cleanSlug = String(rawTagSlug || '').toLowerCase().trim().replace(/\.html$/, '');
  const tag = TAG_METADATA.find((t) => t.slug === cleanSlug);
  if (!tag) return null;

  const matchSet = new Set((tag.matchTags || []).map((m) => String(m).toLowerCase()));
  const tagGames = GAMES_DATA.filter((g) => (g.tags || []).some((t) => matchSet.has(String(t).toLowerCase())));
  const tagGameSlugs = new Set(tagGames.map((g) => g.slug));
  let relatedGuides = BLOG_ARTICLES.filter((a) => a.gameSlug && tagGameSlugs.has(a.gameSlug));
  relatedGuides = relatedGuides.length ? relatedGuides.slice(0, 3) : BLOG_ARTICLES.slice(0, 3);

  const canonicalUrl = `${SITE_ORIGIN}/tags/${encodeURIComponent(tag.slug)}`;
  const ogImageRel = tag.ogImage || (tagGames[0] && tagGames[0].paths.cover) || 'Images/GravityGamez.png';
  const ogImageUrl = `${SITE_ORIGIN}/${encodeURI(ogImageRel)}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: tag.headline,
        description: tag.metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: `${tag.name} Browser Games`,
        numberOfItems: tagGames.length,
        itemListElement: tagGames.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_ORIGIN}/play.html?game=${encodeURIComponent(game.slug)}`,
          name: game.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gravity Games', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Tags', item: `${SITE_ORIGIN}/tags/` },
          { '@type': 'ListItem', position: 3, name: `#${tag.name}`, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: (tag.faqs || []).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  const switcherHtml = TAG_METADATA.map((item) => {
    const activeClass = item.slug === tag.slug ? ' active' : '';
    return `<a href="/tags/${escapeHtml(item.slug)}" class="filter-pill${activeClass}">#${escapeHtml(item.name)}</a>`;
  }).join('');

  const genresStripHtml = GENRE_METADATA.map((genre) => {
    const count = GAMES_DATA.filter((g) => g.category.toLowerCase() === genre.slug).length;
    return `<a href="/games/${escapeHtml(genre.slug)}" class="tag-hub-link"><span>${escapeHtml(genre.name)} Games</span><span class="tag-hub-count tabular-nums">${count}</span></a>`;
  }).join('');

  const faqsHtml = (tag.faqs || []).map((faq) => `
    <div class="genre-faq-item">
      <h3 class="genre-faq-q">${escapeHtml(faq.q)}</h3>
      <p class="genre-faq-a">${escapeHtml(faq.a)}</p>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="en">
${renderDocumentHead({
  seoTitle: tag.seoTitle,
  metaDescription: tag.metaDescription,
  canonicalUrl,
  ogImageUrl,
  schemaId: 'dynamicTagSchema',
  schema,
})}
<body>
  ${renderSiteHeader({ activeNav: 'tags' })}

  <div class="app-container">
    <main class="main-viewport">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <a href="/tags/">Tags</a>
        <span aria-hidden="true">/</span>
        <span>#${escapeHtml(tag.name)}</span>
      </nav>

      <section class="genre-hero" aria-label="${escapeHtml(tag.name)} overview">
        <div class="genre-hero-meta tabular-nums">
          <span>${tagGames.length} ${tagGames.length === 1 ? 'Game' : 'Games'}</span>
          <span aria-hidden="true">·</span>
          <span>#${escapeHtml(tag.name)}</span>
          <span aria-hidden="true">·</span>
          <span>Instant Browser Play</span>
        </div>
        <h1 class="genre-hero-title">${escapeHtml(tag.headline)}</h1>
        <p class="genre-hero-intro">${escapeHtml(tag.intro)}</p>
      </section>

      <div class="genre-switcher-strip">
        <nav class="genre-switcher-links" aria-label="Browse tags">
          <a href="/index.html" class="filter-pill">All ${GAMES_DATA.length} Games</a>
          ${switcherHtml}
        </nav>

        <div class="sort-segmented-group" role="group" aria-label="Sort ${escapeHtml(tag.name)} games">
          <button type="button" class="sort-btn active" data-tag-sort="featured" aria-pressed="true">Featured</button>
          <button type="button" class="sort-btn" data-tag-sort="rating" aria-pressed="false">Top Rated</button>
          <button type="button" class="sort-btn" data-tag-sort="plays" aria-pressed="false">Most Played</button>
          <button type="button" class="sort-btn" data-tag-sort="alpha" aria-pressed="false">A–Z</button>
        </div>
      </div>

      <section aria-label="${escapeHtml(tag.name)} games">
        <div class="covers-grid" id="tagGamesGrid" data-tag="${escapeHtml(tag.slug)}">
          ${renderGameCards(tagGames)}
        </div>
      </section>

      <section aria-label="Browse game genres">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Browse by Genre</h2>
          </div>
          <a href="/games/" class="section-meta-link">View all genres &rarr;</a>
        </div>
        <nav class="tag-hub-strip" aria-label="Game genre hubs">
          ${genresStripHtml}
        </nav>
      </section>

      <section aria-label="${escapeHtml(tag.name)} guides">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Related Strategy Guides</h2>
          </div>
          <a href="/blog.html" class="section-meta-link">Browse all guides &rarr;</a>
        </div>
        <div class="guides-home-grid">
          ${renderGuidesGrid(relatedGuides)}
        </div>
      </section>

      <section class="genre-faq-section" aria-label="Frequently asked questions">
        <h2 class="section-title">${escapeHtml(tag.name)} Games FAQ</h2>
        <div class="genre-faq-list">
          ${faqsHtml}
        </div>
      </section>
    </main>
  </div>

  ${renderSiteFooter()}
  ${renderMobileBottomNav()}

  <script src="/games-data.js"></script>
  <script src="/blog-data.js"></script>
  <script src="/app-core.js"></script>
  <script src="/previews.js"></script>
  <script src="/genre.js"></script>
</body>
</html>`;
}

export function buildTagsIndexHtml() {
  const canonicalUrl = `${SITE_ORIGIN}/tags/`;
  const seoTitle = 'Browse All Game Tags — Instant Browser Games | Gravity Games';
  const metaDescription = 'Explore all 10 curated browser game tags on Gravity Games including Platformer, Rage, 3D & WebGL, Physics, Multiplayer, One Button, Strategy, Troll, Gravity, and Casual.';
  const ogImageUrl = `${SITE_ORIGIN}/Images/GravityGamez.png`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'All Game Tags — Gravity Games',
        description: metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: 'Curated Game Tags',
        numberOfItems: TAG_METADATA.length,
        itemListElement: TAG_METADATA.map((tag, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_ORIGIN}/tags/${encodeURIComponent(tag.slug)}`,
          name: `#${tag.name}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gravity Games', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Tags', item: canonicalUrl },
        ],
      },
    ],
  };

  const tagCardsHtml = TAG_METADATA.map((tag) => {
    const matchSet = new Set((tag.matchTags || []).map((m) => String(m).toLowerCase()));
    const tagGames = GAMES_DATA.filter((g) => (g.tags || []).some((t) => matchSet.has(String(t).toLowerCase())));
    const thumbRel = tag.ogImage || (tagGames[0] && tagGames[0].paths.cover) || 'Images/GravityGamez.png';
    return `
      <article class="blog-card">
        <a href="/tags/${escapeHtml(tag.slug)}" title="#${escapeHtml(tag.name)} Games">
          <img src="/${encodeURI(thumbRel)}" alt="${escapeHtml(tag.name)} browser games" class="blog-card-thumb" width="400" height="225" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">#${escapeHtml(tag.name)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${tagGames.length} ${tagGames.length === 1 ? 'game' : 'games'}</span>
          </div>
          <h2 class="blog-card-title">
            <a href="/tags/${escapeHtml(tag.slug)}">${escapeHtml(tag.headline)}</a>
          </h2>
          <p class="blog-card-excerpt">${escapeHtml(tag.intro)}</p>
          <div class="blog-card-actions">
            <a href="/tags/${escapeHtml(tag.slug)}" class="blog-read-link">Explore #${escapeHtml(tag.name)} &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
${renderDocumentHead({
  seoTitle,
  metaDescription,
  canonicalUrl,
  ogImageUrl,
  schemaId: 'dynamicTagsIndexSchema',
  schema,
})}
<body>
  ${renderSiteHeader({ activeNav: 'tags' })}

  <div class="app-container">
    <main class="main-viewport">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <span>All Game Tags</span>
      </nav>

      <section class="genre-hero" aria-label="All game tags overview">
        <div class="genre-hero-meta tabular-nums">
          <span>${TAG_METADATA.length} Curated Tags</span>
          <span aria-hidden="true">·</span>
          <span>${GAMES_DATA.length} Instant HTML5 Games</span>
          <span aria-hidden="true">·</span>
          <span>Zero Downloads</span>
        </div>
        <h1 class="genre-hero-title">Explore Gravity Games by Popular Tag</h1>
        <p class="genre-hero-intro">
          Jump straight into your favorite playstyle—from deceptive rage platformers and 3D WebGL tunnels to local 2-player duels, one-button challenges, and strategic tabletop classics.
        </p>
      </section>

      <section aria-label="All tag collections">
        <div class="blog-grid">
          ${tagCardsHtml}
        </div>
      </section>
    </main>
  </div>

  ${renderSiteFooter()}
  ${renderMobileBottomNav()}

  <script src="/games-data.js"></script>
  <script src="/blog-data.js"></script>
  <script src="/app-core.js"></script>
  <script src="/genre.js"></script>
</body>
</html>`;
}

export function buildGenresIndexHtml() {
  const canonicalUrl = `${SITE_ORIGIN}/games/`;
  const seoTitle = 'Browse All Game Genres — Free HTML5 Games | Gravity Games';
  const metaDescription = 'Browse all 5 game genres on Gravity Games: Action, Arcade, Puzzle, Skill, and Adventure browser games playable instantly with zero downloads.';
  const ogImageUrl = `${SITE_ORIGIN}/Images/GravityGamez.png`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'All Game Genres — Gravity Games',
        description: metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: 'Game Genres',
        numberOfItems: GENRE_METADATA.length,
        itemListElement: GENRE_METADATA.map((genre, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_ORIGIN}/games/${encodeURIComponent(genre.slug)}`,
          name: `${genre.name} Games`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gravity Games', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Genres', item: canonicalUrl },
        ],
      },
    ],
  };

  const genreCardsHtml = GENRE_METADATA.map((genre) => {
    const genreGames = GAMES_DATA.filter((g) => g.category.toLowerCase() === genre.slug);
    const thumbRel = genre.ogImage || (genreGames[0] && genreGames[0].paths.cover) || 'Images/GravityGamez.png';
    return `
      <article class="blog-card">
        <a href="/games/${escapeHtml(genre.slug)}" title="${escapeHtml(genre.name)} Games">
          <img src="/${encodeURI(thumbRel)}" alt="${escapeHtml(genre.name)} browser games" class="blog-card-thumb" width="400" height="225" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">${escapeHtml(genre.name)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${genreGames.length} ${genreGames.length === 1 ? 'game' : 'games'}</span>
          </div>
          <h2 class="blog-card-title">
            <a href="/games/${escapeHtml(genre.slug)}">${escapeHtml(genre.headline)}</a>
          </h2>
          <p class="blog-card-excerpt">${escapeHtml(genre.intro)}</p>
          <div class="blog-card-actions">
            <a href="/games/${escapeHtml(genre.slug)}" class="blog-read-link">Explore ${escapeHtml(genre.name)} &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
${renderDocumentHead({
  seoTitle,
  metaDescription,
  canonicalUrl,
  ogImageUrl,
  schemaId: 'dynamicGenresIndexSchema',
  schema,
})}
<body>
  ${renderSiteHeader()}

  <div class="app-container">
    <main class="main-viewport">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <span>All Game Genres</span>
      </nav>

      <section class="genre-hero" aria-label="All game genres overview">
        <div class="genre-hero-meta tabular-nums">
          <span>${GENRE_METADATA.length} Genres</span>
          <span aria-hidden="true">·</span>
          <span>${GAMES_DATA.length} Instant HTML5 Games</span>
          <span aria-hidden="true">·</span>
          <span>Zero Downloads</span>
        </div>
        <h1 class="genre-hero-title">Browse All Free Browser Game Genres</h1>
        <p class="genre-hero-intro">
          Choose a category to jump straight into curated action platformers, 3D WebGL arcade hits, tactical chess and merge puzzles, precision one-button trials, and open-world adventures.
        </p>
      </section>

      <section aria-label="All genre hubs">
        <div class="blog-grid">
          ${genreCardsHtml}
        </div>
      </section>
    </main>
  </div>

  ${renderSiteFooter()}
  ${renderMobileBottomNav()}

  <script src="/games-data.js"></script>
  <script src="/blog-data.js"></script>
  <script src="/app-core.js"></script>
  <script src="/genre.js"></script>
</body>
</html>`;
}

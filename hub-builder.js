import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const SITE_ORIGIN = 'https://spanish.gravitygamez.fun';

function loadBrowserRegistry(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window;
}

const gamesRegistry = loadBrowserRegistry(path.join(__dirname, 'games-data.js'));
const blogRegistry = loadBrowserRegistry(path.join(__dirname, 'blog-data.js'));

export const GAMES_DATA = gamesRegistry.GAMES_DATA || [];
export const GENRE_METADATA = gamesRegistry.GENRE_METADATA || [];
export const TAG_METADATA = gamesRegistry.TAG_METADATA || [];
export const BLOG_ARTICLES = blogRegistry.BLOG_ARTICLES || [];

function getCategoryLabel(cat = '') {
  if (gamesRegistry.GamesRegistry && typeof gamesRegistry.GamesRegistry.getCategoryLabel === 'function') {
    return gamesRegistry.GamesRegistry.getCategoryLabel(cat);
  }
  return cat;
}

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

const SPANISH_MONTHS = {
  enero: 0,
  febrero: 1,
  marzo: 2,
  abril: 3,
  mayo: 4,
  junio: 5,
  julio: 6,
  agosto: 7,
  septiembre: 8,
  setiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
};

function toIsoDate(dateStr = '') {
  const raw = String(dateStr || '').trim();
  const esMatch = raw.match(/^(\d{1,2})\s+de\s+([a-záéíóú]+)\s+de\s+(\d{4})$/i);
  if (esMatch) {
    const day = parseInt(esMatch[1], 10);
    const monthKey = esMatch[2].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const year = parseInt(esMatch[3], 10);
    if (Object.prototype.hasOwnProperty.call(SPANISH_MONTHS, monthKey)) {
      const d = new Date(Date.UTC(year, SPANISH_MONTHS[monthKey], day));
      if (!Number.isNaN(d.getTime())) {
        return d.toISOString().slice(0, 10);
      }
    }
  }
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return '2026-11-27';
}

function renderSiteHeader({ activeNav = '' } = {}) {
  return `<header class="site-header">
    <div class="brand-group">
      <a href="/index.html" class="brand-link" title="Inicio de Gravity Games">
        <img src="/logo.png" alt="Gravity Games" class="brand-logo-img">
      </a>
    </div>

    <div class="search-container">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="search" id="searchInput" class="search-input" placeholder="Buscar entre ${GAMES_DATA.length} juegos..." autocomplete="off" aria-label="Buscar juegos">
        <span class="search-shortcut" aria-hidden="true">/</span>
      </div>
    </div>

    <div class="header-nav-group">
      <nav class="header-actions" aria-label="Navegación principal">
        <a href="/index.html" class="nav-link${activeNav === 'home' ? ' active' : ''}">Todos</a>
        <a href="/index.html?cat=trending" class="nav-link">Tendencias</a>
        <a href="/index.html?cat=favorites" class="nav-link">Favoritos</a>
        <a href="/tags/" class="nav-link${activeNav === 'tags' ? ' active' : ''}">Etiquetas</a>
        <a href="/blog.html" class="nav-link${activeNav === 'guides' ? ' active' : ''}">Guías</a>
      </nav>
      <button type="button" class="btn-surprise js-random-game" title="Lanzar un juego aleatorio">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="16 3 21 3 21 8"></polyline>
          <line x1="4" y1="20" x2="21" y2="3"></line>
          <polyline points="21 16 21 21 16 21"></polyline>
          <line x1="15" y1="15" x2="21" y2="21"></line>
          <line x1="4" y1="4" x2="9" y2="9"></line>
        </svg>
        <span>Sorpréndeme</span>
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
          <img src="/logo.png" alt="Gravity Games" class="footer-logo-img">
        </a>
        <p class="footer-desc">
          Gravity Games (spanish.gravitygamez.fun) ofrece juegos HTML5 gratuitos e instantáneos para móvil y escritorio, sin descargas ni registros.
        </p>
      </div>

      <div>
        <h3 class="footer-col-title">Géneros de Juegos</h3>
        <ul class="footer-nav-list">
          <li><a href="/games/action" class="footer-nav-link">Juegos de Acción y Rage</a></li>
          <li><a href="/games/arcade" class="footer-nav-link">Arcade y Sandbox 3D</a></li>
          <li><a href="/games/puzzle" class="footer-nav-link">Puzles y Ajedrez</a></li>
          <li><a href="/games/skill" class="footer-nav-link">Habilidad y Un Botón</a></li>
          <li><a href="/games/adventure" class="footer-nav-link">Aventura y Simulación</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-col-title">Guías e Información</h3>
        <ul class="footer-nav-list">
          <li><a href="/tags/" class="footer-nav-link">Todas las Etiquetas</a></li>
          <li><a href="/blog.html" class="footer-nav-link">Blog y Guías de Juego</a></li>
          <li><a href="/games-online-free" class="footer-nav-link">Juegos Online Gratis 2026</a></li>
          <li><a href="/online-games-for-free" class="footer-nav-link">Juegos Gratis en Línea</a></li>
          <li><a href="/free-browser-games-like-minecraft" class="footer-nav-link">Juegos Tipo Minecraft</a></li>
          <li><a href="/about.html" class="footer-nav-link">Sobre Gravity Games</a></li>
          <li><a href="/contact.html" class="footer-nav-link">Contacto</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-col-title">Legal y Privacidad</h3>
        <ul class="footer-nav-list">
          <li><a href="/privacy.html" class="footer-nav-link">Política de Privacidad</a></li>
          <li><a href="/terms.html" class="footer-nav-link">Términos de Servicio</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-tags-bar" aria-label="Etiquetas populares de juegos">
      <span class="footer-tags-label">Etiquetas populares:</span>
      <div class="footer-tags-links">${tagLinksHtml}</div>
    </div>

    <div class="footer-bottom">
      <span>&copy; 2026 Gravity Games (spanish.gravitygamez.fun). Todos los derechos reservados.</span>
    </div>
  </footer>`;
}

function renderMobileBottomNav() {
  return `<nav class="mobile-bottom-nav" aria-label="Navegación rápida móvil">
    <a href="/index.html" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2"></rect>
        <circle cx="8" cy="12" r="2"></circle>
        <path d="M15 9v6"></path>
        <path d="M12 12h6"></path>
      </svg>
      <span>Juegos</span>
    </a>
    <a href="/index.html?cat=trending" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Tendencias</span>
    </a>
    <a href="/tags/" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
      <span>Etiquetas</span>
    </a>
    <a href="/blog.html" class="mobile-tab-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
      <span>Guías</span>
    </a>
  </nav>`;
}

function renderGameCards(gamesList) {
  return gamesList.map((game) => `
    <div class="game-card-slot">
      <a href="/play.html?game=${escapeHtml(game.slug)}" class="game-cover-card" data-slug="${escapeHtml(game.slug)}" title="Jugar a ${escapeHtml(game.title)}">
        <img src="/${encodeURI(game.paths.cover)}" alt="Portada de ${escapeHtml(game.title)}" class="cover-art" loading="lazy" referrerpolicy="no-referrer">
        <div class="cover-overlay">
          <div class="cover-card-header">
            <img src="/${encodeURI(game.paths.icon)}" alt="Icono de ${escapeHtml(game.title)}" class="cover-card-icon" loading="lazy" referrerpolicy="no-referrer">
            <span class="cover-card-title">${escapeHtml(game.title)}</span>
          </div>
          <div class="cover-card-meta">
            <span class="cover-card-category">${escapeHtml(getCategoryLabel(game.category))} · ${escapeHtml(game.plays)}</span>
            <span class="cover-card-rating tabular-nums">★ ${escapeHtml(String(game.rating))}</span>
          </div>
        </div>
      </a>
      <button type="button" class="card-peek-btn" data-peek-slug="${escapeHtml(game.slug)}" title="Vista previa rápida de ${escapeHtml(game.title)}" aria-label="Vista previa rápida de ${escapeHtml(game.title)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
    </div>
  `).join('');
}

function renderGuidesGrid(relatedGuides) {
  return relatedGuides.map((article) => {
    const url = article.customUrl ? `/${article.customUrl}` : `/article.html?id=${encodeURIComponent(article.id)}`;
    return `
      <article class="blog-card">
        <a href="${url}" title="${escapeHtml(article.title)}">
          <img src="/${encodeURI(article.banner || 'Images/GravityGamez.png')}" alt="${escapeHtml(article.title)}" class="blog-card-thumb" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">${escapeHtml(article.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(article.readTime || '5 min de lectura')}</span>
          </div>
          <h3 class="blog-card-title"><a href="${url}">${escapeHtml(article.title)}</a></h3>
          <p class="blog-card-excerpt">${escapeHtml(article.excerpt)}</p>
          <div class="blog-card-actions">
            <a href="${url}" class="blog-read-link">Leer guía &rarr;</a>
            ${article.gameSlug ? `<a href="/play.html?game=${encodeURIComponent(article.gameSlug)}" class="blog-play-link">Jugar</a>` : ''}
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

export function buildPlayHtml(gameSlug) {
  const cleanSlug = String(gameSlug || '').trim().toLowerCase();
  const game = cleanSlug
    ? GAMES_DATA.find((g) => g.slug.toLowerCase() === cleanSlug)
    : GAMES_DATA[0];
  if (!game) return cleanSlug ? null : playTemplate;

  const categoryLabel = getCategoryLabel(game.category);
  const pageTitle = `Jugar a ${game.title} Gratis en Línea — Gravity Games`;
  const pageDesc = `${game.tagline} ${game.description}`.slice(0, 160);
  const canonicalUrl = `${SITE_ORIGIN}/play.html?game=${encodeURIComponent(game.slug)}`;
  const coverRel = game.paths.cover || game.paths.banner || game.paths.icon;
  const coverUrl = `${SITE_ORIGIN}/${encodeURI(coverRel)}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoGame',
        name: game.title,
        description: game.description,
        genre: categoryLabel,
        url: canonicalUrl,
        image: coverUrl,
        applicationCategory: 'Game',
        operatingSystem: 'Web Browser',
        playMode: 'SinglePlayer',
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
          ratingCount: '1250',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: categoryLabel, item: `${SITE_ORIGIN}/games/${encodeURIComponent(game.category.toLowerCase())}` },
          { '@type': 'ListItem', position: 3, name: game.title, item: canonicalUrl },
        ],
      },
    ],
  };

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
  html = replaceMetaTag(html, /<h1 class="player-game-title" id="gameDisplayTitle">[^<]*<\/h1>/, `<h1 class="player-game-title" id="gameDisplayTitle">${escapeHtml(game.title)}</h1>`);
  html = replaceMetaTag(html, /<span class="player-game-tagline" id="gameDisplayTagline">[^<]*<\/span>/, `<span class="player-game-tagline" id="gameDisplayTagline">${escapeHtml(game.tagline)}</span>`);
  html = replaceMetaTag(html, /<p class="game-description-body" id="gameDescriptionText">[^<]*<\/p>/, `<p class="game-description-body" id="gameDescriptionText">${escapeHtml(game.description)}</p>`);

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
    ? (article.group === 'lists' ? 'Jugar al juego destacado &rarr;' : 'Jugar ahora &rarr;')
    : 'Explorar juegos &rarr;';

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
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Guías y Blog', item: `${SITE_ORIGIN}/blog.html` },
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
  html = replaceMetaTag(html, /<span id="articleDate">[^<]*<\/span>/, `<span id="articleDate">${escapeHtml(article.date || '27 de noviembre de 2026')}</span>`);
  html = replaceMetaTag(html, /<span id="articleReadTime">[^<]*<\/span>/, `<span id="articleReadTime">${escapeHtml(article.readTime || '4 min de lectura')}</span>`);
  html = replaceMetaTag(
    html,
    /<img id="articleBannerImg"[^>]*>/,
    `<img id="articleBannerImg" src="${escapeHtml(bannerRel)}" alt="${escapeHtml(article.title)}" style="width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:var(--radius-md); margin-bottom:24px; border:var(--border-subtle);" referrerpolicy="no-referrer">`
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
        name: `Juegos de navegador de ${genre.name}`,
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
          { '@type': 'ListItem', position: 2, name: 'Géneros', item: `${SITE_ORIGIN}/games/` },
          { '@type': 'ListItem', position: 3, name: `Juegos de ${genre.name}`, item: canonicalUrl },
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
<html lang="es">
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
      <nav class="breadcrumb-nav" aria-label="Ruta de navegación">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <a href="/games/">Géneros</a>
        <span aria-hidden="true">/</span>
        <span>Juegos de ${escapeHtml(genre.name)}</span>
      </nav>

      <section class="genre-hero" aria-label="Resumen del género ${escapeHtml(genre.name)}">
        <div class="genre-hero-meta tabular-nums">
          <span>${genreGames.length} ${genreGames.length === 1 ? 'Juego' : 'Juegos'}</span>
          <span aria-hidden="true">·</span>
          <span>Sin descargas</span>
          <span aria-hidden="true">·</span>
          <span>Móvil y Escritorio</span>
        </div>
        <h1 class="genre-hero-title">${escapeHtml(genre.headline)}</h1>
        <p class="genre-hero-intro">${escapeHtml(genre.intro)}</p>
      </section>

      <div class="genre-switcher-strip">
        <nav class="genre-switcher-links" aria-label="Explorar géneros">
          <a href="/index.html" class="filter-pill">Todos los ${GAMES_DATA.length} Juegos</a>
          ${switcherHtml}
        </nav>

        <div class="sort-segmented-group" role="group" aria-label="Ordenar juegos de ${escapeHtml(genre.name)}">
          <button type="button" class="sort-btn active" data-genre-sort="featured" aria-pressed="true">Destacados</button>
          <button type="button" class="sort-btn" data-genre-sort="rating" aria-pressed="false">Mejor Valorados</button>
          <button type="button" class="sort-btn" data-genre-sort="plays" aria-pressed="false">Más Jugados</button>
          <button type="button" class="sort-btn" data-genre-sort="alpha" aria-pressed="false">A–Z</button>
        </div>
      </div>

      <section aria-label="Catálogo de ${escapeHtml(genre.name)}">
        <div class="covers-grid" id="genreGamesGrid" data-genre="${escapeHtml(genre.slug)}">
          ${renderGameCards(genreGames)}
        </div>
      </section>

      <section aria-label="Explorar juegos por etiqueta">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Explorar por Etiqueta Popular</h2>
          </div>
          <a href="/tags/" class="section-meta-link">Ver todas las etiquetas &rarr;</a>
        </div>
        <nav class="tag-hub-strip" aria-label="Categorías por etiqueta">
          ${tagsStripHtml}
        </nav>
      </section>

      <section aria-label="Guías de ${escapeHtml(genre.name)}">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Guías de Estrategia de ${escapeHtml(genre.name)}</h2>
          </div>
          <a href="/blog.html" class="section-meta-link">Ver todas las guías &rarr;</a>
        </div>
        <div class="guides-home-grid">
          ${renderGuidesGrid(relatedGuides)}
        </div>
      </section>

      <section class="genre-faq-section" aria-label="Preguntas frecuentes">
        <h2 class="section-title">Preguntas Frecuentes sobre Juegos de ${escapeHtml(genre.name)}</h2>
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
        name: `Juegos de navegador #${tag.name}`,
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
          { '@type': 'ListItem', position: 2, name: 'Etiquetas', item: `${SITE_ORIGIN}/tags/` },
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
    return `<a href="/games/${escapeHtml(genre.slug)}" class="tag-hub-link"><span>Juegos de ${escapeHtml(genre.name)}</span><span class="tag-hub-count tabular-nums">${count}</span></a>`;
  }).join('');

  const faqsHtml = (tag.faqs || []).map((faq) => `
    <div class="genre-faq-item">
      <h3 class="genre-faq-q">${escapeHtml(faq.q)}</h3>
      <p class="genre-faq-a">${escapeHtml(faq.a)}</p>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="es">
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
      <nav class="breadcrumb-nav" aria-label="Ruta de navegación">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <a href="/tags/">Etiquetas</a>
        <span aria-hidden="true">/</span>
        <span>#${escapeHtml(tag.name)}</span>
      </nav>

      <section class="genre-hero" aria-label="Resumen de ${escapeHtml(tag.name)}">
        <div class="genre-hero-meta tabular-nums">
          <span>${tagGames.length} ${tagGames.length === 1 ? 'Juego' : 'Juegos'}</span>
          <span aria-hidden="true">·</span>
          <span>#${escapeHtml(tag.name)}</span>
          <span aria-hidden="true">·</span>
          <span>Juego Instantáneo en Navegador</span>
        </div>
        <h1 class="genre-hero-title">${escapeHtml(tag.headline)}</h1>
        <p class="genre-hero-intro">${escapeHtml(tag.intro)}</p>
      </section>

      <div class="genre-switcher-strip">
        <nav class="genre-switcher-links" aria-label="Explorar etiquetas">
          <a href="/index.html" class="filter-pill">Todos los ${GAMES_DATA.length} Juegos</a>
          ${switcherHtml}
        </nav>

        <div class="sort-segmented-group" role="group" aria-label="Ordenar juegos de ${escapeHtml(tag.name)}">
          <button type="button" class="sort-btn active" data-tag-sort="featured" aria-pressed="true">Destacados</button>
          <button type="button" class="sort-btn" data-tag-sort="rating" aria-pressed="false">Mejor Valorados</button>
          <button type="button" class="sort-btn" data-tag-sort="plays" aria-pressed="false">Más Jugados</button>
          <button type="button" class="sort-btn" data-tag-sort="alpha" aria-pressed="false">A–Z</button>
        </div>
      </div>

      <section aria-label="Juegos de ${escapeHtml(tag.name)}">
        <div class="covers-grid" id="tagGamesGrid" data-tag="${escapeHtml(tag.slug)}">
          ${renderGameCards(tagGames)}
        </div>
      </section>

      <section aria-label="Explorar por género">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Explorar por Género</h2>
          </div>
          <a href="/games/" class="section-meta-link">Ver todos los géneros &rarr;</a>
        </div>
        <nav class="tag-hub-strip" aria-label="Colecciones por género">
          ${genresStripHtml}
        </nav>
      </section>

      <section aria-label="Guías de ${escapeHtml(tag.name)}">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Guías de Estrategia Relacionadas</h2>
          </div>
          <a href="/blog.html" class="section-meta-link">Ver todas las guías &rarr;</a>
        </div>
        <div class="guides-home-grid">
          ${renderGuidesGrid(relatedGuides)}
        </div>
      </section>

      <section class="genre-faq-section" aria-label="Preguntas frecuentes">
        <h2 class="section-title">Preguntas Frecuentes sobre Juegos #${escapeHtml(tag.name)}</h2>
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
  const seoTitle = 'Explorar Todas las Etiquetas de Juegos — Juegos Gratis de Navegador | Gravity Games';
  const metaDescription = 'Explora las 10 etiquetas seleccionadas en Gravity Games: Plataformas, Rage, 3D y WebGL, Física, Multijugador, Un Solo Botón, Estrategia, Troll, Gravedad y Casual.';
  const ogImageUrl = `${SITE_ORIGIN}/Images/GravityGamez.png`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Todas las Etiquetas de Juegos — Gravity Games',
        description: metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: 'Etiquetas de Juegos Seleccionadas',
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
          { '@type': 'ListItem', position: 2, name: 'Etiquetas', item: canonicalUrl },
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
        <a href="/tags/${escapeHtml(tag.slug)}" title="Juegos de #${escapeHtml(tag.name)}">
          <img src="/${encodeURI(thumbRel)}" alt="Juegos de navegador #${escapeHtml(tag.name)}" class="blog-card-thumb" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">#${escapeHtml(tag.name)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${tagGames.length} ${tagGames.length === 1 ? 'juego' : 'juegos'}</span>
          </div>
          <h2 class="blog-card-title">
            <a href="/tags/${escapeHtml(tag.slug)}">${escapeHtml(tag.headline)}</a>
          </h2>
          <p class="blog-card-excerpt">${escapeHtml(tag.intro)}</p>
          <div class="blog-card-actions">
            <a href="/tags/${escapeHtml(tag.slug)}" class="blog-read-link">Explorar #${escapeHtml(tag.name)} &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="es">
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
      <nav class="breadcrumb-nav" aria-label="Ruta de navegación">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <span>Todas las Etiquetas</span>
      </nav>

      <section class="genre-hero" aria-label="Resumen de etiquetas">
        <div class="genre-hero-meta tabular-nums">
          <span>${TAG_METADATA.length} Etiquetas Seleccionadas</span>
          <span aria-hidden="true">·</span>
          <span>${GAMES_DATA.length} Juegos HTML5 Instantáneos</span>
          <span aria-hidden="true">·</span>
          <span>Sin descargas</span>
        </div>
        <h1 class="genre-hero-title">Explorar Gravity Games por Etiqueta Popular</h1>
        <p class="genre-hero-intro">
          Salta directo a tu estilo de juego favorito: desde plataformas troll y túneles 3D en WebGL hasta duelos locales para 2 jugadores, retos de un solo botón y clásicos de mesa estratégicos.
        </p>
      </section>

      <section aria-label="Colecciones por etiqueta">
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
  const seoTitle = 'Explorar Todos los Géneros de Juegos — Juegos HTML5 Gratis | Gravity Games';
  const metaDescription = 'Explora los 5 géneros de Gravity Games: Acción, Arcade, Puzle, Habilidad y Aventura en juegos de navegador instantáneos sin descargas.';
  const ogImageUrl = `${SITE_ORIGIN}/Images/GravityGamez.png`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Todos los Géneros de Juegos — Gravity Games',
        description: metaDescription,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: 'Gravity Games', url: `${SITE_ORIGIN}/` },
      },
      {
        '@type': 'ItemList',
        name: 'Géneros de Juegos',
        numberOfItems: GENRE_METADATA.length,
        itemListElement: GENRE_METADATA.map((genre, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_ORIGIN}/games/${encodeURIComponent(genre.slug)}`,
          name: `Juegos de ${genre.name}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gravity Games', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Géneros', item: canonicalUrl },
        ],
      },
    ],
  };

  const genreCardsHtml = GENRE_METADATA.map((genre) => {
    const genreGames = GAMES_DATA.filter((g) => g.category.toLowerCase() === genre.slug);
    const thumbRel = genre.ogImage || (genreGames[0] && genreGames[0].paths.cover) || 'Images/GravityGamez.png';
    return `
      <article class="blog-card">
        <a href="/games/${escapeHtml(genre.slug)}" title="Juegos de ${escapeHtml(genre.name)}">
          <img src="/${encodeURI(thumbRel)}" alt="Juegos de navegador de ${escapeHtml(genre.name)}" class="blog-card-thumb" loading="lazy" referrerpolicy="no-referrer">
        </a>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-cat">${escapeHtml(genre.name)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${genreGames.length} ${genreGames.length === 1 ? 'juego' : 'juegos'}</span>
          </div>
          <h2 class="blog-card-title">
            <a href="/games/${escapeHtml(genre.slug)}">${escapeHtml(genre.headline)}</a>
          </h2>
          <p class="blog-card-excerpt">${escapeHtml(genre.intro)}</p>
          <div class="blog-card-actions">
            <a href="/games/${escapeHtml(genre.slug)}" class="blog-read-link">Explorar ${escapeHtml(genre.name)} &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="es">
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
      <nav class="breadcrumb-nav" aria-label="Ruta de navegación">
        <a href="/index.html">Gravity Games</a>
        <span aria-hidden="true">/</span>
        <span>Todos los Géneros</span>
      </nav>

      <section class="genre-hero" aria-label="Resumen de géneros">
        <div class="genre-hero-meta tabular-nums">
          <span>${GENRE_METADATA.length} Géneros</span>
          <span aria-hidden="true">·</span>
          <span>${GAMES_DATA.length} Juegos HTML5 Instantáneos</span>
          <span aria-hidden="true">·</span>
          <span>Sin descargas</span>
        </div>
        <h1 class="genre-hero-title">Explorar Todos los Géneros de Juegos de Navegador Gratis</h1>
        <p class="genre-hero-intro">
          Elige una categoría para jugar al instante a plataformas de acción, éxitos arcade 3D en WebGL, ajedrez táctico y puzles de fusión, pruebas de un solo botón y aventuras en mundos abiertos.
        </p>
      </section>

      <section aria-label="Colecciones de géneros">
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

/**
 * Gravity Games - Cloudflare Worker Edge Wrapper
 * Enforces HTTP -> HTTPS 301 redirect and explicit UTF-8 Content-Type headers
 * across static assets, pretty URLs, and 404 responses.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();
    const isLocalHost =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname.endsWith('.local');

    let visitorScheme = '';
    const cfVisitor = request.headers.get('cf-visitor');
    if (cfVisitor) {
      try {
        visitorScheme = String(JSON.parse(cfVisitor).scheme || '').toLowerCase();
      } catch {
        // Ignore malformed header
      }
    }

    const forwardedProto = (request.headers.get('x-forwarded-proto') || '')
      .split(',')[0]
      .trim()
      .toLowerCase();

    if (!isLocalHost && (url.protocol === 'http:' || visitorScheme === 'http' || forwardedProto === 'http')) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    let assetRequest = request;
    let isPreRenderedMiss = false;
    if (url.pathname === '/games-to-play-with-friends/' || url.pathname === '/games-to-play-with-friends') {
      const assetUrl = new URL(url.toString());
      assetUrl.pathname = '/games-to-play-with-friends.html';
      assetRequest = new Request(assetUrl.toString(), request);
    } else if (url.pathname === '/fifa-world-cup-games/' || url.pathname === '/fifa-world-cup-games') {
      const assetUrl = new URL(url.toString());
      assetUrl.pathname = '/fifa-world-cup-games.html';
      assetRequest = new Request(assetUrl.toString(), request);
    } else if (url.pathname === '/how-long-is-a-football-game/' || url.pathname === '/how-long-is-a-football-game') {
      const assetUrl = new URL(url.toString());
      assetUrl.pathname = '/how-long-is-a-football-game.html';
      assetRequest = new Request(assetUrl.toString(), request);
    } else if (url.pathname === '/best-free-steam-games-low-end-pc/' || url.pathname === '/best-free-steam-games-low-end-pc') {
      const assetUrl = new URL(url.toString());
      assetUrl.pathname = '/best-free-steam-games-low-end-pc.html';
      assetRequest = new Request(assetUrl.toString(), request);
    } else if (url.pathname === '/cookies/' || url.pathname === '/cookies') {
      const assetUrl = new URL(url.toString());
      assetUrl.pathname = '/cookies.html';
      assetRequest = new Request(assetUrl.toString(), request);
    } else if (url.pathname === '/play.html' || url.pathname === '/play' || url.pathname === '/play/') {
      const slug = (url.searchParams.get('game') || '').trim().toLowerCase();
      if (slug && /^[a-z0-9-]+$/.test(slug)) {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = `/play-pages/${slug}.html`;
        assetUrl.search = '';
        assetRequest = new Request(assetUrl.toString(), request);
        isPreRenderedMiss = true;
      } else if (slug) {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = '/404.html';
        assetUrl.search = '';
        assetRequest = new Request(assetUrl.toString(), request);
        isPreRenderedMiss = true;
      } else if (url.pathname !== '/play.html') {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = '/play.html';
        assetRequest = new Request(assetUrl.toString(), request);
      }
    } else if (url.pathname === '/article.html' || url.pathname === '/article' || url.pathname === '/article/') {
      const id = (url.searchParams.get('id') || '').trim().toLowerCase();
      if (id && /^[a-z0-9-]+$/.test(id)) {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = `/article-pages/${id}.html`;
        assetUrl.search = '';
        assetRequest = new Request(assetUrl.toString(), request);
        isPreRenderedMiss = true;
      } else if (id) {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = '/404.html';
        assetUrl.search = '';
        assetRequest = new Request(assetUrl.toString(), request);
        isPreRenderedMiss = true;
      } else if (url.pathname !== '/article.html') {
        const assetUrl = new URL(url.toString());
        assetUrl.pathname = '/article.html';
        assetRequest = new Request(assetUrl.toString(), request);
      }
    }

    let response = await env.ASSETS.fetch(assetRequest);
    if (isPreRenderedMiss && response.status === 404) {
      const notFoundUrl = new URL(url.toString());
      notFoundUrl.pathname = '/404.html';
      notFoundUrl.search = '';
      const notFoundRes = await env.ASSETS.fetch(new Request(notFoundUrl.toString(), request));
      const nfHeaders = new Headers(notFoundRes.headers);
      nfHeaders.set('Content-Type', 'text/html; charset=utf-8');
      if (!isLocalHost) {
        nfHeaders.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      }
      nfHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(notFoundRes.body, { status: 404, statusText: 'Not Found', headers: nfHeaders });
    }

    // Preserve edge canonical / trailing-slash redirects untouched
    if (response.status >= 300 && response.status < 400) {
      return response;
    }

    const headers = new Headers(response.headers);
    const pathname = url.pathname.toLowerCase();
    const currentCt = (headers.get('Content-Type') || '').toLowerCase();

    if (currentCt.startsWith('text/html')) {
      headers.set('Content-Type', 'text/html; charset=utf-8');
    } else if (currentCt.startsWith('text/css') || pathname.endsWith('.css')) {
      headers.set('Content-Type', 'text/css; charset=utf-8');
    } else if (currentCt.includes('javascript') || pathname.endsWith('.js') || pathname.endsWith('.mjs')) {
      headers.set('Content-Type', 'application/javascript; charset=utf-8');
    } else if (currentCt.includes('xml') || pathname.endsWith('.xml')) {
      headers.set('Content-Type', 'application/xml; charset=utf-8');
    } else if (pathname.endsWith('.webmanifest') || currentCt.includes('manifest+json')) {
      headers.set('Content-Type', 'application/manifest+json; charset=utf-8');
    } else if (pathname.endsWith('.json') || currentCt.startsWith('application/json')) {
      headers.set('Content-Type', 'application/json; charset=utf-8');
    } else if (pathname.endsWith('.txt') || currentCt.startsWith('text/plain')) {
      headers.set('Content-Type', 'text/plain; charset=utf-8');
    } else if (!currentCt && (pathname === '/' || pathname.endsWith('/') || pathname.endsWith('.html'))) {
      headers.set('Content-Type', 'text/html; charset=utf-8');
    }

    if (!isLocalHost) {
      headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    headers.set('X-Content-Type-Options', 'nosniff');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

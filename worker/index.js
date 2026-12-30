// Sends every other hostname (the old workers.dev address, www) to the
// canonical one with a 301, and http:// to https://, so search engines move to the new domain and
// duplicates never get indexed. Everything else is served from ./dist.

// Pages whose address changed: old path -> new path (the /zh/ copy is derived).
export const MOVED = {
  '/guides/home-assistant-vs-google-apple-smartthings/':
    '/guides/local-smart-home-vs-google-apple-smartthings/',
  // 2026-12-22: the site now leads with meeting room control, signage and
  // WhatsApp AI booking. The desk devices, custom ESP32 hardware and the
  // hardware in preparation were withdrawn; each old address goes to the
  // closest page that is still published.
  '/software/': '/ai-booking/',
  '/products/': '/smart-home/',
  '/custom-hardware/': '/',
  '/compare/': '/',
  '/solutions/upcoming-products/': '/solutions/',
  // The guides among them that Google still sends people to go to the nearest
  // guide on the same subject (ESP32 panels, voice assistants, camera vision);
  // a redirect to a general list tends to be treated as a missing page.
  '/guides/esp32-ai-companion-language-practice-device/': '/guides/',
  '/guides/singapore-desk-display-nea-weather-lta-bus-esp32/': '/guides/home-assistant-touch-panel-buy-or-build/',
  '/guides/esp32-prototype-to-small-batch-hardware-handover/': '/guides/',
  '/guides/esp32-s3-vs-esp32-p4-custom-hardware/': '/guides/home-assistant-touch-panel-buy-or-build/',
  '/guides/esp32-voice-local-wake-word-vs-cloud-llm/': '/guides/home-assistant-mcp-ai-assistant/',
  '/guides/esp32-camera-vision-what-it-can-do/': '/guides/ai-upgrade-existing-cctv/',
  '/guides/custom-esp32-device-or-off-the-shelf/': '/guides/home-assistant-touch-panel-buy-or-build/',
  '/guides/esp32-ai-voice-assistant-what-it-can-do/': '/guides/home-assistant-mcp-ai-assistant/',
}

// Security headers on every served file. Set here rather than in
// public/_headers because with run_worker_first the response comes from this
// Worker, and _headers is not guaranteed to apply to Worker responses.
const HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
}

// Content-Security-Policy, one for the site and one for the showroom build.
// The prerendered pages carry no inline scripts (JSON-LD is data, not run), so
// scripts are 'self' only. Styles allow 'unsafe-inline' for the style=""
// attributes in the prerendered markup. Hosts that are only used when a
// variable is set are listed so turning them on needs no Worker change:
// Plausible (default plausible.io), Google Analytics 4, Cloudflare Web
// Analytics, and the Web3Forms endpoint. A different VITE_FORM_ENDPOINT (e.g.
// the Telegram relay Worker) or VITE_PLAUSIBLE_SRC host must be added here.
const ANALYTICS_SCRIPT = 'https://static.cloudflareinsights.com https://plausible.io https://www.googletagmanager.com'
const ANALYTICS_CONNECT =
  'https://cloudflareinsights.com https://plausible.io https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com'
const COMMON = "default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; media-src 'self'"
const CSP = {
  site: [
    COMMON,
    `script-src 'self' ${ANALYTICS_SCRIPT}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
    `connect-src 'self' https://api.web3forms.com ${ANALYTICS_CONNECT}`,
  ].join('; '),
  // showroom/index.html: Google Fonts, an inline <style>, and one onload=""
  // handler (allowed by hash; the self-check recomputes it from the file).
  // three.js loads textures from data: URIs and may use blob: URLs.
  showroom: [
    COMMON,
    `script-src 'self' 'unsafe-hashes' 'sha256-1jAmyYXcRq6zFldLe/GCgIDJBiOONdXjTLgEFMDnDSM=' ${ANALYTICS_SCRIPT}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    `connect-src 'self' data: blob: ${ANALYTICS_CONNECT}`,
    "worker-src 'self' blob:",
  ].join('; '),
}
export const cspFor = (pathname) => (pathname.startsWith('/showroom/') ? CSP.showroom : CSP.site)

// Fingerprinted build output (Vite adds an 8-character content hash, e.g.
// /assets/index-BwUq34Iy.js, /showroom/assets/map-Cdt_Hm5s.webp). A changed
// file gets a new name, so these can be cached forever. Set here as well as in
// public/_headers so it holds even if _headers is not applied to Worker
// responses; anything without a hash keeps the platform default.
const HASHED = /^\/(?:showroom\/)?assets\/[^/]+-[A-Za-z0-9_-]{8}\.[a-z0-9]+$/
const IMMUTABLE = 'public, max-age=31536000, immutable'

// Unknown pages get dist/[zh/]404.html (written by the prerender) with a 404
// status. Done here rather than with not_found_handling: "404-page", which
// would also answer a missing .js/.webp with HTML; files keep their bare 404.
// Navigations send Accept: text/html; curl and some bots send */*, so an
// address without a file extension counts as a page too.
const wantsPage = (request, url) =>
  (request.method === 'GET' || request.method === 'HEAD') &&
  ((request.headers.get('accept') ?? '').includes('text/html') || !/\.[a-z0-9]+$/i.test(url.pathname))

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    // Plain http:// is a second address for the same page, and Google had listed
    // some of them (Search Console, December 2026), so it moves to https too.
    const wrongHost = env.CANONICAL_HOST && (url.hostname !== env.CANONICAL_HOST || url.protocol === 'http:')
    const zh = url.pathname.startsWith('/zh/')
    const path = zh ? url.pathname.slice(3) : url.pathname
    const moved = MOVED[path.endsWith('/') ? path : `${path}/`]
    if (wrongHost || moved) {
      if (wrongHost) {
        url.protocol = 'https:'
        url.hostname = env.CANONICAL_HOST
        url.port = ''
      }
      if (moved) url.pathname = (zh ? '/zh' : '') + moved
      return Response.redirect(url.toString(), 301)
    }
    let asset = await env.ASSETS.fetch(request)
    if (asset.status === 404 && wantsPage(request, url)) {
      // A branded page, still with a 404 status. "/404" not "/404.html":
      // html_handling (auto-trailing-slash) redirects the .html form.
      const page = await env.ASSETS.fetch(new Request(new URL(zh ? '/zh/404' : '/404', url), request))
      if (page.ok) asset = new Response(page.body, { status: 404, headers: page.headers })
    }
    const res = new Response(asset.body, asset)
    for (const [name, value] of Object.entries(HEADERS)) res.headers.set(name, value)
    res.headers.set('Content-Security-Policy', cspFor(url.pathname))
    // The image credits are for people who follow the footer link, not a search result.
    if (url.pathname === '/asset-sources.txt') res.headers.set('X-Robots-Tag', 'noindex')
    if (res.ok && HASHED.test(url.pathname)) res.headers.set('Cache-Control', IMMUTABLE)
    return res
  },
}

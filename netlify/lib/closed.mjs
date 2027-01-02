/* netlify/lib/closed.mjs — which api/ modules production answers.
 *
 * Owner, 1 Jan 2027: the THCA listings, the dispensary shelf, the product feed
 * and the G.O.B. offers are off legalleafmarket.shop. This is an ALLOW list, so
 * an endpoint added later is closed until it is named here. The handlers stay in
 * api/ untouched; server.mjs still runs them locally.
 *
 * LL_FEEDS_OPEN=1 reopens everything. The suites set it to exercise the closed
 * handlers. Do not set it in Netlify without a decision to sell or list THC
 * products again.
 */
const OPEN = new Set(['catalog', 'order', 'subscribe', 'track', 'img']);

export const feedsOpen = () => process.env.LL_FEEDS_OPEN === '1';
export const isClosed = (module) => !feedsOpen() && !OPEN.has(module) && !module.startsWith('admin/');

export function closedAnswer(module) {
  /* /p/<id> was a product share page: people arrive there from old links. */
  if (module === 'share') {
    return new Response(null, { status: 302, headers: { Location: '/shop', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
  }
  return new Response(JSON.stringify({ error: 'This feed has been retired.' }), {
    status: 410,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

// Serves the built docs from ./dist, both at the root and under /docs.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/docs') return Response.redirect(`${url.origin}/docs/${url.search}`, 308);
    if (url.pathname.startsWith('/docs/')) url.pathname = url.pathname.slice(5);
    const res = await env.ASSETS.fetch(new Request(url, request));
    const p = url.pathname.toLowerCase();
    let type = null;
    if (p.endsWith('.md')) type = 'text/markdown; charset=utf-8';
    else if (/\/llms(-[a-z-]+)?\.txt$/.test(p)) type = 'text/plain; charset=utf-8';
    if (!type) return res;
    const headers = new Headers(res.headers);
    headers.set('Content-Type', type);
    return new Response(res.body, { status: res.status, headers });
  }
};

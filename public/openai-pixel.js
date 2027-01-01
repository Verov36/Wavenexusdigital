// OpenAI (ChatGPT Ads) Measurement Pixel. Lives in its own file (not inline in the HTML)
// for the Content-Security-Policy, like ga.js. Docs: https://developers.openai.com/ads/measurement-pixel
// Its hosts must stay in the CSP in next.config.ts and scripts/csp-hashes.mjs.
(function (w, d, s, u) {
  if (w.oaiq) return;
  var q = function () { q.q.push(arguments); };
  q.q = [];
  w.oaiq = q;
  var js = d.createElement(s);
  js.async = true;
  js.src = u;
  var f = d.getElementsByTagName(s)[0];
  f.parentNode.insertBefore(js, f);
})(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");

oaiq("init", { pixelId: "F3R64hT6w3bcRtRgKTi1qe" });

// Sends page_viewed for every page, plus contents_viewed on the pages that present a service or product.
window.oaiqPageView = function (path, title) {
  var page = { id: path, content_type: "page" };
  if (title) page.name = title;
  oaiq("measure", "page_viewed", { type: "contents", contents: [page] });
  if (/^\/(services|custom-apps|nexus-field|web-design)(\/|$)/.test(path)) {
    oaiq("measure", "contents_viewed", { type: "contents", contents: [Object.assign({}, page, { content_type: "product" })] });
  }
};
// First page of the visit. Later client-side navigations are sent by trackPageView() in src/lib/analytics.ts.
oaiqPageView(location.pathname, document.title);

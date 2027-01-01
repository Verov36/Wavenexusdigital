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
// First page of the visit. Later client-side navigations are sent by trackPageView() in src/lib/analytics.ts.
oaiq("measure", "page_viewed", {
  type: "contents",
  contents: [{ id: location.pathname, name: document.title, content_type: "page" }],
});

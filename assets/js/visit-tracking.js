// Let the browser follow links immediately, even if analytics is blocked.
document.addEventListener("click", function (event) {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || !window.umami?.track) return;

  let name;
  if (link.protocol === "tel:") name = "phone_click";
  else if (link.protocol === "mailto:") name = "email_click";
  else if (link.origin === location.origin && link.hash === "#visit") name = "visit_us_click";
  else if (link.hostname === "www.google.com" && link.pathname === "/maps/dir/") name = "directions_click";
  else return;

  // Keep arbitrary missing paths, query strings and link destinations out of events.
  const page = document.querySelector('meta[name="robots"][content^="noindex"]')
    ? "/404.html" : location.pathname;
  window.umami.track(payload => ({ ...payload, name, url: page }));
});

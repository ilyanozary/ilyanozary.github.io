(() => {
  "use strict";
  const id = window.PORTFOLIO_GA4_ID;
  if (!/^G-[A-Z0-9]{6,15}$/.test(id || "") || location.hostname !== "ilyanozary.github.io") return;
  const key = "portfolio-analytics-consent";
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (value) => { try { localStorage.setItem(key, value); } catch {} };
  const safeReferrer = () => { try { return new URL(document.referrer).origin + "/"; } catch { return ""; } };
  const page = location.origin + location.pathname;
  let loaded = false;
  function enable() {
    window["ga-disable-" + id] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    window.gtag("event", "page_view", { page_location: page, page_referrer: safeReferrer(), page_title: document.title });
    const loader = document.createElement("script"); loader.async = true;
    loader.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.append(loader);
  }
  function prompt() {
    if (document.querySelector(".consent")) return;
    const box = document.createElement("aside"); box.className = "consent"; box.setAttribute("aria-label", "Optional analytics");
    const phrase = document.createElement("p"); phrase.textContent = "Allow optional visit statistics for this portfolio? The site works without analytics.";
    const yes = document.createElement("button"); yes.type = "button"; yes.textContent = "Allow analytics";
    const no = document.createElement("button"); no.type = "button"; no.textContent = "No thanks";
    yes.onclick = () => { write("yes"); box.remove(); enable(); };
    no.onclick = () => { write("no"); window["ga-disable-" + id] = true; box.remove(); };
    box.append(phrase, yes, no); document.body.append(box);
  }
  document.addEventListener("click", (event) => {
    if (!loaded || window["ga-disable-" + id]) return;
    const a = event.target.closest("a[href]"); if (!a) return;
    const u = new URL(a.href);
    if (!["https:", "http:"].includes(u.protocol) || u.origin === location.origin) return;
    window.gtag("event", "portfolio_outbound_click", { link_domain: u.hostname, link_url: u.origin + u.pathname, page_location: page });
  });
  const control = document.createElement("button"); control.type = "button"; control.className = "analytics-pref"; control.textContent = "Analytics preferences";
  control.onclick = prompt; document.querySelector(".foot nav")?.append(control);
  if (read() === "yes") enable(); else if (read() !== "no") prompt();
})();

/* ==========================================================================
   Wandrly — auth-nav.js
   Session-aware navigation: swaps "Log in" for "Sign out" everywhere
   when a wandrly-session exists in localStorage.

   UX rationale
   ─────────────
   • Visibility of system status (Nielsen #1): the nav must always reflect
     whether the user is signed in or not.
   • Match between system and real world: "Sign out" is the universally
     understood label for ending a session; "Log in" must disappear once
     you are logged in.
   • User control & freedom: sign-out is always one click away from any page.
   • Error prevention: sign-out carries a brief confirmation toast so the
     action doesn't feel silent, and redirects to the signed-out page.
   ========================================================================== */
(function () {
  "use strict";

  /* ── 1. Read session ─────────────────────────────────────────────────── */
  var session = null;
  try {
    session = JSON.parse(localStorage.getItem("wandrly-session") || "null");
  } catch (_) {}

  /* Nothing to do when the user is not signed in */
  if (!session || !session.email) return;

  /* ── 2. Helpers ──────────────────────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* Inject the sign-out icon into every SVG sprite on the page */
  function ensureLogoutIcon() {
    $$("svg defs").forEach(function (defs) {
      if (defs.querySelector("#i-logout")) return;
      var sym = document.createElementNS("http://www.w3.org/2000/svg", "symbol");
      sym.setAttribute("id", "i-logout");
      sym.setAttribute("viewBox", "0 0 24 24");
      sym.setAttribute("fill", "none");
      sym.setAttribute("stroke", "currentColor");
      sym.setAttribute("stroke-width", "2");
      sym.setAttribute("stroke-linecap", "round");
      sym.setAttribute("stroke-linejoin", "round");
      sym.innerHTML =
        '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' +
        '<polyline points="16 17 21 12 16 7"/>' +
        '<line x1="21" y1="12" x2="9" y2="12"/>';
      defs.appendChild(sym);
    });
  }

  /* Perform the actual sign-out */
  function signOut() {
    try { localStorage.removeItem("wandrly-session"); } catch (_) {}
    window.location.href = "logout.html";
  }

  /* ── 3. Swap the sidebar "Log in" link → "Sign out" button ───────────── */
  function upgradeLoginLink(link) {
    /* Build the replacement button */
    var btn = document.createElement("button");
    btn.className = "nav__item nav__signout";
    btn.type = "button";
    btn.setAttribute("aria-label", "Sign out of Wandrly");

    btn.innerHTML =
      '<svg aria-hidden="true"><use href="#i-logout"/></svg>' +
      '<span class="nav__label">Sign out</span>';

    btn.addEventListener("click", function () {
      /* Brief visual feedback before redirect */
      btn.disabled = true;
      btn.querySelector(".nav__label").textContent = "Signing out\u2026";
      setTimeout(signOut, 320);
    });

    link.parentNode.replaceChild(btn, link);
  }

  /* ── 4. Update the nav__me bottom pill with the user's real name ──────── */
  function upgradeNavMe(el) {
    var nameSpan = el.querySelector("span");
    if (nameSpan) {
      var display = session.name
        ? session.name.split(" ")[0]   /* first name only — fits the pill */
        : session.email.split("@")[0];
      nameSpan.textContent = display;
    }
    el.setAttribute("aria-label", "Your account — " + (session.name || session.email));
  }

  /* ── 5. Update the mobile tabbar sign-in item if present ─────────────── */
  function upgradeTabbarLogin(link) {
    /* Replace the login link in tabbar with a sign-out button */
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "Sign out of Wandrly");
    btn.className = link.className + " tabbar__signout";
    btn.innerHTML = link.innerHTML
      .replace(/href="login\.html"/, "")
      .replace(/#i-user/, "#i-logout");

    /* Replace any inner SVG use if innerHTML swap didn't catch it */
    var use = btn.querySelector("use");
    if (use) use.setAttribute("href", "#i-logout");

    /* Replace label text if present */
    var label = btn.querySelector("span:not([aria-hidden]),.nav__label");
    if (label) label.textContent = "Sign out";

    btn.addEventListener("click", function () {
      btn.disabled = true;
      setTimeout(signOut, 180);
    });

    link.parentNode.replaceChild(btn, link);
  }

  /* ── 6. Run on DOMContentLoaded (or immediately if already ready) ─────── */
  function run() {
    ensureLogoutIcon();

    /* Sidebar login link — identified by href pointing to login.html */
    var sidebarLogin = $(".sidebar .nav__item[href='login.html']");
    if (sidebarLogin) upgradeLoginLink(sidebarLogin);

    /* nav__me bottom pill */
    var navMe = $(".sidebar .nav__me");
    if (navMe) upgradeNavMe(navMe);

    /* Mobile tabbar — the last li's <a> usually points to account or login */
    var tabbarLoginLink = $(".tabbar a[href='login.html']");
    if (tabbarLoginLink) upgradeTabbarLogin(tabbarLoginLink);

    /* Also update tabbar__me name if present */
    var tabbarMe = $(".tabbar__me");
    if (tabbarMe) {
      var sp = tabbarMe.querySelector("span:not([aria-hidden])");
      if (sp && session.name) sp.textContent = session.name.split(" ")[0];
      tabbarMe.setAttribute("aria-label", "Your account — " + (session.name || session.email));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }

})();

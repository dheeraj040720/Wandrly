/* ==========================================================================
   TripFlow — interactions
   Small, dependency-free progressive enhancements. The pages work without it.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------- Toast ---------- */
  var toastEl = null;
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      toastEl.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="20 6 9 17 4 12"></polyline></svg><span></span>';
      document.body.appendChild(toastEl);
    }
    $("span", toastEl).textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2200);
  }

  /* ---------- Toasts ---------- */
  var reaction = {
    like: { on: "Added to your favourites", off: "Removed from favourites" },
    save: { on: "Saved to your trips", off: "Removed from your trips" },
    follow: { on: "You are now following", off: "Unfollowed" }
  };

  /* ---------- Search ---------- */
  $$(".search").forEach(function (wrap) {
    var input = $("input", wrap);
    var clear = $(".search__clear", wrap);
    if (!input) return;

    input.addEventListener("input", function () {
      wrap.classList.toggle("has-value", input.value.trim().length > 0);
      if (typeof wrap.dataset.filter === "string") {
        wrap.dispatchEvent(new CustomEvent("tripflow:search", {
          bubbles: true,
          detail: { query: input.value.trim().toLowerCase() }
        }));
      }
    });

    if (clear) {
      clear.addEventListener("click", function () {
        input.value = "";
        wrap.classList.remove("has-value");
        input.focus();
        wrap.dispatchEvent(new CustomEvent("tripflow:search", {
          bubbles: true,
          detail: { query: "" }
        }));
      });
    }

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        input.value = "";
        wrap.classList.remove("has-value");
        input.blur();
        wrap.dispatchEvent(new CustomEvent("tripflow:search", {
          bubbles: true,
          detail: { query: "" }
        }));
      }
    });
  });

  /* ---------- Explore: filter tiles ---------- */
  var grid = $("#explore-grid");
  if (grid) {
    var tiles = $$(".tile", grid);
    var emptyState = $("#explore-empty");
    var resultCount = $("#result-count");
    var searchWrap = $(".search");

    var applyFilter = function (query) {
      var shown = 0;
      tiles.forEach(function (tile) {
        var haystack = (tile.dataset.keywords || "") + " " + tile.textContent.toLowerCase();
        var match = !query || haystack.toLowerCase().indexOf(query) !== -1;
        tile.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (emptyState) emptyState.classList.toggle("is-visible", shown === 0);
      if (resultCount) {
        resultCount.textContent = query
          ? shown + (shown === 1 ? " place" : " places") + " for \u201c" + query + "\u201d"
          : shown + " places to explore";
      }
    };

    if (searchWrap) {
      searchWrap.dataset.filter = "true";
      searchWrap.addEventListener("tripflow:search", function (e) {
        applyFilter(e.detail.query);
      });
    }

    // Category chips filter by data-category
    var chips = $$(".chip[data-category]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var active = chip.getAttribute("aria-pressed") === "true";
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        if (!active) {
          chip.setAttribute("aria-pressed", "true");
          var cat = chip.dataset.category;
          tiles.forEach(function (tile) {
            tile.style.display =
              !cat || cat === "all" || (tile.dataset.category || "").indexOf(cat) !== -1
                ? "" : "none";
          });
        } else {
          tiles.forEach(function (tile) { tile.style.display = ""; });
        }
        if (searchWrap) {
          var inp = $("input", searchWrap);
          if (inp) {
            inp.value = "";
            searchWrap.classList.remove("has-value");
          }
        }
        var visible = tiles.filter(function (t) { return t.style.display !== "none"; }).length;
        if (emptyState) emptyState.classList.toggle("is-visible", visible === 0);
        if (resultCount) resultCount.textContent = visible + " places to explore";
      });
    });

    applyFilter("");
  }

  /* ---------- Toggle buttons (like / save / follow / routes) ---------- */
  function togglePressed(btn, labels) {
    var on = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", on ? "false" : "true");
    var label = btn.querySelector(".js-label");
    if (label && btn.dataset.labelOn) {
      label.textContent = on ? btn.dataset.labelOff : btn.dataset.labelOn;
    }
    if (labels) toast(on ? labels.off : labels.on);
    return !on;
  }

  $$(".js-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var kind = btn.dataset.toggleKind;
      var labels = reaction[kind];
      var nowOn = togglePressed(btn, labels);

      if (kind === "like") {
        var post = btn.closest(".post");
        var likes = post && $(".js-like-count", post);
        if (likes) {
          var n = parseInt(likes.dataset.count || "0", 10);
          n += nowOn ? 1 : -1;
          likes.dataset.count = String(n);
          likes.textContent = n.toLocaleString() + " likes";
        }
      }
    });
  });

  /* ---------- Double-tap / double-click to like ---------- */
  $$(".post__media").forEach(function (media) {
    var handle = function () {
      var post = media.closest(".post");
      var likeBtn = $(".like-btn", post);
      if (!likeBtn || likeBtn.getAttribute("aria-pressed") === "true") return;
      media.classList.add("is-liked");
      likeBtn.click();
      setTimeout(function () { media.classList.remove("is-liked"); }, 900);
    };
    media.addEventListener("dblclick", handle);
    var lastTap = 0;
    media.addEventListener("touchstart", function () {
      var now = Date.now();
      if (now - lastTap < 300) handle();
      lastTap = now;
    }, { passive: true });
  });

  /* ---------- Expandable captions ---------- */
  $$(".js-expand").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.dataset.target);
      if (!target) return;
      var full = target.dataset.full || "";
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      target.textContent = expanded ? target.dataset.short : full;
      btn.textContent = expanded ? "more" : "less";
    });
  });

  /* ---------- Quick comment ---------- */
  $$(".quick-comment").forEach(function (row) {
    var input = $("input", row);
    var send = $(".quick-comment__send", row);
    if (!input) return;
    input.addEventListener("input", function () {
      row.classList.toggle("has-value", input.value.trim().length > 0);
    });
    var submit = function () {
      var value = input.value.trim();
      if (!value) return;
      var post = row.closest(".post");
      var link = post && $(".post__comments", post);
      if (link) {
        var m = /View all ([\d,]+) comments/.exec(link.textContent);
        var count = m ? parseInt(m[1].replace(/,/g, ""), 10) : 0;
        link.textContent = "View all " + (count + 1) + " comments";
      }
      input.value = "";
      row.classList.remove("has-value");
      toast("Comment posted");
    };
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); submit(); }
    });
    if (send) send.addEventListener("click", submit);
  });

  /* ---------- Star rating ---------- */
  var raters = $$(".stars");
  raters.forEach(function (group) {
    var stars = $$(".star", group);
    var out = $(".js-rating-value", group.closest(".rating") || group.parentNode);
    var set = function (value, persist) {
      stars.forEach(function (s, i) {
        s.classList.toggle("is-on", i < value);
        s.setAttribute("aria-checked", i === value - 1 ? "true" : "false");
      });
      group.dataset.value = String(value);
      if (out) out.textContent = value.toFixed(1);
      if (persist) toast("Thanks! You rated this " + value + " star" + (value === 1 ? "" : "s"));
    };
    stars.forEach(function (star, i) {
      star.addEventListener("click", function () { set(i + 1, true); });
      star.addEventListener("mouseenter", function () { set(i + 1, false); });
    });
    group.addEventListener("mouseleave", function () {
      set(parseInt(group.dataset.value || "4", 10), false);
    });
    starKeys(group, stars, set);
  });

  function starKeys(group, stars, set) {
    group.setAttribute("role", "radiogroup");
    group.addEventListener("keydown", function (e) {
      var current = parseInt(group.dataset.value || "4", 10);
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault(); set(Math.min(stars.length, current + 1), true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault(); set(Math.max(1, current - 1), true);
      }
    });
  }

  /* ---------- Route pills (directions) ---------- */
  var routePills = $$(".route-pill");
  routePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      routePills.forEach(function (p) { p.setAttribute("aria-pressed", "false"); });
      pill.setAttribute("aria-pressed", "true");
    });
  });

  /* ---------- Directions form ---------- */
  var dirForm = $("#directions-form");
  if (dirForm) {
    dirForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var from = $("#from-input", dirForm);
      if (!from.value.trim()) {
        from.focus();
        from.style.borderColor = "var(--like)";
        setTimeout(function () { from.style.borderColor = ""; }, 1400);
        toast("Add a starting point first");
        return;
      }
      var mode = ($(".route-pill[aria-pressed='true']", dirForm) || {}).dataset;
      var label = mode && mode.mode ? mode.mode : "driving";
      toast("Opening " + label + " route\u2026");
    });
  }

  /* ---------- Community composer ---------- */
  var composer = $("#discussion-form");
  if (composer) {
    composer.addEventListener("submit", function (e) {
      e.preventDefault();
      var field = $("#discussion-input", composer);
      var value = field.value.trim();
      if (!value) { field.focus(); return; }
      var list = $("#threads");
      var article = document.createElement("article");
      article.className = "thread";
      article.innerHTML =
        '<span class="avatar-ring"><img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=' +
        encodeURIComponent("portrait of a young traveler smiling, natural light, square crop") +
        '&image_size=square" alt="" width="40" height="40"></span>' +
        '<div class="thread__body"><div class="thread__top">' +
        '<span class="thread__name">You</span><span class="thread__time">Just now</span></div>' +
        '<p class="thread__text"></p>' +
        '<div class="thread__tools"><button type="button">Like</button>' +
        '<button type="button">Reply</button></div></div>';
      article.querySelector(".thread__text").textContent = value;
      list.insertBefore(article, list.firstChild);
      field.value = "";
      toast("Posted to the discussion");
    });
  }

  /* ---------- Theme toggle (light / dark) ---------- */
  var themeButtons = $$(".theme-toggle");
  if (themeButtons.length) {
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    var syncTheme = function (theme) {
      var dark = theme === "dark";
      themeButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
        btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      });
      if (themeMeta) themeMeta.setAttribute("content", dark ? "#0a0e1e" : "#ffffff");
    };
    syncTheme(document.documentElement.getAttribute("data-theme"));

    themeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("tripflow-theme", next); } catch (e) {}
        syncTheme(next);
        toast(next === "dark" ? "Dark theme on" : "Light theme on");
      });
    });
  }

  /* ---------- "See all" / placeholder links ---------- */
  $$("[data-toast]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (el.tagName === "A" && el.getAttribute("href") === "#") e.preventDefault();
      toast(el.dataset.toast);
    });
  });
})();

/* ==========================================================================
   TripFlow — Messages (Instagram-style direct messages)
   Data-driven inbox + conversation view. Degrades to an empty state.
   ========================================================================== */
(function () {
  "use strict";

  var dm = document.getElementById("dm");
  if (!dm) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var toast = (window.TripFlow && window.TripFlow.toast) || function () {};

  var IMG = function (prompt, size) {
    return "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=" +
      encodeURIComponent(prompt) + "&image_size=" + (size || "square");
  };

  var AV = {
    queen: IMG("portrait of a smiling young woman traveller wearing a sun hat outdoors square crop"),
    solo: IMG("moody low key portrait of a solo male traveller square crop"),
    dairies: IMG("minimal dark moody portrait of a traveller silhouette square crop"),
    daisy: IMG("portrait of a cheerful woman traveller in a flower garden square crop"),
    sam: IMG("portrait of a smiling young man traveller with a backpack outdoors square crop"),
    farah: IMG("portrait of a smiling young woman holding street food outdoors square crop")
  };
  var YOU = IMG("portrait of a young person smiling in natural light square crop");

  var CONVOS = [
    {
      id: "queen", name: "TravelQueen", avatar: AV.queen, unread: 2, time: "2h", active: "Active now",
      messages: [
        { from: "in", text: "Hey! I just got back from Lake Bratan — that sunrise tip of yours was perfect." },
        { from: "out", text: "No way, you actually made it there before 7am?" },
        { from: "in", text: "6:40. Had the whole pagoda to myself. Sending the photos now." },
        { from: "in", text: "Also — where do I eat after? You always know." }
      ]
    },
    {
      id: "solo", name: "_Solo_Man", avatar: AV.solo, unread: 1, time: "5h", active: "Active 12m ago",
      messages: [
        { from: "in", text: "Train ticket to Rameshwaram is booked. Window seat, obviously." },
        { from: "out", text: "Jealous. How long is the bridge crossing?" },
        { from: "in", text: "About 20 minutes over the water. Bring a fast lens." }
      ]
    },
    {
      id: "dairies", name: "Travel_Dairies", avatar: AV.dairies, unread: 0, time: "1d", active: "Active yesterday",
      messages: [
        { from: "out", text: "Your Shillong set was unreal. What lens did you use?" },
        { from: "in", text: "A 35mm and a lot of patience. The rain did the rest." }
      ]
    },
    {
      id: "daisy", name: "_Daisy_", avatar: AV.daisy, unread: 0, time: "2d", active: "Active 2d ago",
      messages: [
        { from: "in", text: "Found a tiny tea house above the rice terraces. Saving you a seat." },
        { from: "out", text: "Send the pin, I'll come by next week." }
      ]
    },
    {
      id: "sam", name: "WanderlustSam", avatar: AV.sam, unread: 0, time: "3d", active: "Active 3d ago",
      messages: [
        { from: "in", text: "Have you booked the Sahara camp yet? The nights get cold in January." },
        { from: "out", text: "Not yet. Which camp did you stay at?" },
        { from: "in", text: "Erg Chebbi, the one with the dome tents. Ask for the dune at the back." }
      ]
    },
    {
      id: "farah", name: "FoodieFarah", avatar: AV.farah, unread: 0, time: "1w", active: "Active 1w ago",
      messages: [
        { from: "in", text: "The Jaipur food map is done — 12 stops and zero regrets." },
        { from: "out", text: "Send it over, I'll be there in March." }
      ]
    }
  ];

  var listEl = $("#dm-list");
  var headEl = $("#dm-head");
  var msgsEl = $("#dm-messages");
  var searchEl = $("#dm-search");
  var composer = $("#dm-composer");
  var inputEl = $("#dm-input");
  var current = null;

  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  function avatarRing(convo, plain) {
    return '<span class="avatar-ring' + (plain ? " avatar-ring--plain" : "") + '">' +
      '<img src="' + convo.avatar + '" alt="" width="52" height="52"></span>';
  }

  function renderList(filter) {
    var q = (filter || "").toLowerCase();
    var rows = CONVOS.filter(function (c) {
      return !q || c.name.toLowerCase().indexOf(q) !== -1 ||
        (c.messages[c.messages.length - 1].text || "").toLowerCase().indexOf(q) !== -1;
    });

    var html = '<div class="dm__group">Messages</div>';
    if (!rows.length) {
      html += '<p class="dm__group" style="text-transform:none;letter-spacing:0;font-weight:500;color:var(--muted)">No conversations found.</p>';
    }
    rows.forEach(function (c) {
      var last = c.messages[c.messages.length - 1];
      html +=
        '<button class="convo' + (c.unread ? " convo--unread" : "") + '" type="button" role="option"' +
        ' data-id="' + c.id + '" aria-selected="' + (current === c.id ? "true" : "false") + '">' +
        avatarRing(c) +
        '<span class="convo__meta">' +
        '<span class="convo__name">' + esc(c.name) + '</span>' +
        '<span class="convo__snippet">' + (last.from === "out" ? "You: " : "") + esc(last.text) + '</span>' +
        '</span>' +
        '<span class="convo__side">' +
        '<span class="convo__time">' + esc(c.time) + '</span>' +
        (c.unread ? '<span class="convo__unread" aria-label="Unread"></span>' : "") +
        '</span>' +
        '</button>';
    });
    listEl.innerHTML = html;
  }

  function renderHead(c) {
    headEl.innerHTML =
      '<button class="dm__back" type="button" aria-label="Back to conversations"><svg aria-hidden="true"><use href="#i-back"/></svg></button>' +
      avatarRing(c) +
      '<span><span class="dm__viewname">' + esc(c.name) + '</span><br>' +
      '<span class="dm__viewsub">' + esc(c.active || "Active recently") + '</span></span>' +
      '<button class="icon-btn" type="button" aria-label="Conversation details" data-toast="Conversation details"><svg aria-hidden="true"><use href="#i-info"/></svg></button>';
  }

  function bubble(m) {
    return '<div class="bubble bubble--' + (m.from === "out" ? "out" : "in") + '">' + esc(m.text) + '</div>';
  }

  function renderMessages(c) {
    msgsEl.innerHTML = '<span class="dm__daysep">Today</span>' +
      c.messages.map(bubble).join("");
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function open(id, auto) {
    var convo = CONVOS.filter(function (c) { return c.id === id; })[0];
    if (!convo) return;
    current = id;
    convo.unread = 0;
    renderHead(convo);
    renderMessages(convo);
    renderList(searchEl.value);
    if (!auto && window.matchMedia("(max-width: 760px)").matches) {
      dm.classList.add("is-thread-open");
    }
  }

  /* Events */
  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".convo");
    if (btn) open(btn.dataset.id);
  });

  headEl.addEventListener("click", function (e) {
    if (e.target.closest(".dm__back")) {
      dm.classList.remove("is-thread-open");
      listEl.focus();
    }
  });

  searchEl.addEventListener("input", function () { renderList(searchEl.value); });

  composer.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = inputEl.value.trim();
    if (!value || !current) return;
    var convo = CONVOS.filter(function (c) { return c.id === current; })[0];
    convo.messages.push({ from: "out", text: value });
    inputEl.value = "";
    renderMessages(convo);
    renderList(searchEl.value);
  });

  /* Boot: open the newest conversation (visible on desktop, list stays on mobile) */
  if (CONVOS.length) open(CONVOS[0].id, true);
})();

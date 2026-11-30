(function () {
  var STORAGE_KEY = "homa-lang";
  var dict = window.HOMA_I18N;
  if (!dict || !dict.fr) return;

  var fr = dict.fr;
  var enKeys = Object.keys(fr);
  var frToEn = {};
  enKeys.forEach(function (en) {
    frToEn[fr[en]] = en;
  });

  var current = "en";
  var applying = false;
  var switcherReady = false;

  function detectInitial() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "fr") return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return nav.indexOf("fr") === 0 ? "fr" : "en";
  }

  function canonicalEn(text) {
    if (!text) return null;
    if (Object.prototype.hasOwnProperty.call(fr, text)) return text;
    if (Object.prototype.hasOwnProperty.call(frToEn, text)) return frToEn[text];
    return null;
  }

  function setMeta(lang) {
    var meta = dict.meta[lang] || dict.meta.en;
    document.title = meta.title;
    document.documentElement.lang = lang;

    function setContent(selector, value) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute("content", value);
    }
    setContent('meta[name="description"]', meta.description);
    setContent('meta[property="og:title"]', meta.title);
    setContent('meta[name="twitter:title"]', meta.title);
    setContent('meta[property="og:description"]', meta.description);
    setContent('meta[name="twitter:description"]', meta.description);
  }

  function translateTree(root, lang) {
    if (!root) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (parent && (parent.tagName === "SCRIPT" || parent.tagName === "STYLE" || parent.closest(".homa-lang"))) {
        continue;
      }
      var raw = node.textContent;
      if (!raw || !raw.trim()) continue;
      var en = canonicalEn(raw);
      if (!en) continue;
      var next = lang === "fr" ? fr[en] : en;
      if (next !== raw) node.textContent = next;
    }

    root.querySelectorAll("[placeholder]").forEach(function (el) {
      if (el.closest && el.closest(".homa-lang")) return;
      var ph = el.getAttribute("placeholder");
      var en = canonicalEn(ph);
      if (!en) return;
      el.setAttribute("placeholder", lang === "fr" ? fr[en] : en);
    });

    root.querySelectorAll("[alt]").forEach(function (el) {
      var alt = el.getAttribute("alt");
      var en = canonicalEn(alt);
      if (!en) return;
      el.setAttribute("alt", lang === "fr" ? fr[en] : en);
    });

    root.querySelectorAll("[aria-label]").forEach(function (el) {
      if (el.closest && el.closest(".homa-lang")) return;
      var label = el.getAttribute("aria-label");
      var en = canonicalEn(label);
      if (!en) return;
      el.setAttribute("aria-label", lang === "fr" ? fr[en] : en);
    });
  }

  function apply(lang) {
    if (lang !== "en" && lang !== "fr") lang = "en";
    current = lang;
    applying = true;
    try {
      setMeta(lang);
      translateTree(document.body, lang);
      updateSwitcher();
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    } finally {
      applying = false;
    }
  }

  function updateSwitcher() {
    document.querySelectorAll(".homa-lang [data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === current;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function ensureStyles() {
    if (document.getElementById("homa-i18n-style")) return;
    var style = document.createElement("style");
    style.id = "homa-i18n-style";
    style.textContent =
      ".homa-lang{display:inline-flex;align-items:center;gap:0.35rem;margin-right:0.25rem}" +
      ".homa-lang button{appearance:none;background:transparent;border:0;color:rgba(255,255,255,0.4);font:inherit;font-size:0.72rem;font-weight:600;letter-spacing:0.08em;padding:0.35rem 0.25rem;cursor:pointer;transition:color .2s,opacity .2s;opacity:0.75}" +
      ".homa-lang button:hover{color:rgba(255,255,255,0.9);opacity:1}" +
      ".homa-lang button.is-active{color:#fff;opacity:1;text-decoration:underline;text-underline-offset:0.28em;text-decoration-color:rgba(96,165,250,0.85)}" +
      ".homa-lang .homa-lang-sep{color:rgba(255,255,255,0.22);font-size:0.72rem;user-select:none}";
    document.head.appendChild(style);
  }

  function makeSwitcher() {
    var wrap = document.createElement("div");
    wrap.className = "homa-lang";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", current === "fr" ? fr.Language || "Language" : "Language");

    function btn(code, label) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", code);
      b.textContent = label;
      b.addEventListener("click", function () {
        apply(code);
      });
      return b;
    }

    wrap.appendChild(btn("en", "EN"));
    var sep = document.createElement("span");
    sep.className = "homa-lang-sep";
    sep.setAttribute("aria-hidden", "true");
    sep.textContent = "|";
    wrap.appendChild(sep);
    wrap.appendChild(btn("fr", "FR"));
    return wrap;
  }

  function injectSwitcher() {
    var slot = document.querySelector("header nav .flex.items-center.gap-3");
    if (!slot) return false;
    if (slot.querySelector(".homa-lang")) {
      switcherReady = true;
      updateSwitcher();
      return true;
    }
    ensureStyles();
    slot.insertBefore(makeSwitcher(), slot.firstChild);
    switcherReady = true;
    updateSwitcher();
    return true;
  }

  function boot() {
    current = detectInitial();
    if (!injectSwitcher()) return false;
    apply(current);
    return true;
  }

  function start() {
    if (boot()) {
      observe();
      return;
    }
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (boot() || tries > 80) {
        clearInterval(timer);
        if (switcherReady) observe();
      }
    }, 100);
  }

  function observe() {
    var root = document.getElementById("root") || document.body;
    var scheduled = null;
    var obs = new MutationObserver(function () {
      if (applying) return;
      if (!switcherReady) injectSwitcher();
      if (scheduled) return;
      scheduled = requestAnimationFrame(function () {
        scheduled = null;
        applying = true;
        try {
          translateTree(document.body, current);
          updateSwitcher();
        } finally {
          applying = false;
        }
      });
    });
    obs.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "alt", "aria-label"],
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  window.HomaI18n = {
    setLang: apply,
    getLang: function () {
      return current;
    },
  };
})();

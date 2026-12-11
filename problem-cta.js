(function () {
  var FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSe_lm6L5XiqrrzICcHzsOs8rWf2zAPEurrZBLRQbvfu86v4Rg/viewform";
  var CTA_ID = "problem-survey-cta";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildCta() {
    var wrap = el("div", "homa-problem-cta");
    wrap.id = CTA_ID;

    var link = document.createElement("a");
    link.className = "homa-problem-cta__btn";
    link.href = FORM_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "How energy-efficient are your buildings?";
    link.appendChild(document.createTextNode(" "));
    var arrow = el("span", "homa-problem-cta__arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    link.appendChild(arrow);

    wrap.appendChild(link);
    wrap.appendChild(
      el(
        "p",
        "homa-problem-cta__hint",
        "5 minutes · for owners and operators"
      )
    );
    return wrap;
  }

  function inject() {
    var section = document.getElementById("problem");
    if (!section) return false;

    var container =
      section.querySelector(".container-narrow") ||
      section.querySelector("[class*='container']");
    if (!container) return false;

    var existing = document.getElementById(CTA_ID);
    if (existing) return true;

    container.appendChild(buildCta());

    if (window.HomaI18n && typeof window.HomaI18n.setLang === "function") {
      window.HomaI18n.setLang(window.HomaI18n.getLang());
    }
    return true;
  }

  function start() {
    if (inject()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (inject() || tries > 80) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

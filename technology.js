(function () {
  var SECTION_ID = "technology";

  var items = [
    {
      title: "Physics-informed AI",
      body: "Models combine building physics with measured data, so they learn from less data and stay physically consistent.",
    },
    {
      title: "Sparse, interpretable models",
      body: "Each model keeps only the terms that matter. Each term has a physical meaning, such as heat stored in the floor or heat gained from the sun.",
    },
    {
      title: "Differentiable predictive control",
      body: "The controller is trained through the calibrated building model, within comfort, air-quality and equipment limits, not by trial and error in the building.",
    },
    {
      title: "Teacher twin",
      body: "A detailed physics simulation of the building, calibrated to measured data. It provides data for conditions the measurements do not cover, tests scenarios such as retrofits, and trains and tests each model before it acts in the real building.",
    },
    {
      title: "Open data model",
      body: "Building data is mapped to open standards (BiGG, SAREF, ASHRAE 223P), so each new building connects with less custom work.",
    },
    {
      title: "Decision-based data selection",
      body: "The model identifies which measurements carry new information, so only those are stored long term.",
    },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildSection() {
    var section = el("section", "section homa-tech");
    section.id = SECTION_ID;

    var inner = el("div", "homa-tech-inner");
    inner.appendChild(el("span", "eyebrow", "Technology"));
    inner.appendChild(el("h2", "homa-tech-title", "The technology behind it:"));
    inner.appendChild(
      el(
        "p",
        "homa-tech-lead",
        "For engineers, researchers and investors who want the details."
      )
    );
    inner.appendChild(el("hr", "homa-tech-rule"));

    var grid = el("div", "homa-tech-grid");
    items.forEach(function (item) {
      var cell = el("article", "homa-tech-item");
      cell.appendChild(el("h3", "homa-tech-item__title", item.title));
      cell.appendChild(el("p", "homa-tech-item__body", item.body));
      grid.appendChild(cell);
    });
    inner.appendChild(grid);

    var cta = document.createElement("a");
    cta.className = "homa-tech-cta";
    cta.href = "#contact";
    cta.textContent = "Request the technical overview";
    inner.appendChild(cta);

    section.appendChild(inner);
    return section;
  }

  function placeAfter(ref, node) {
    if (!ref || !node || !ref.parentNode) return;
    if (ref.nextSibling !== node) ref.parentNode.insertBefore(node, ref.nextSibling);
  }

  function injectSection() {
    var inAction = document.getElementById("in-action");
    var how = document.getElementById("how");
    var market = document.getElementById("market");
    var anchor = inAction || how || market;
    if (!anchor || !anchor.parentNode) return false;

    var existing = document.getElementById(SECTION_ID);
    if (!existing) {
      existing = buildSection();
      anchor.parentNode.insertBefore(existing, market || null);
    }

    // Keep Technology after In action (or How if In action missing)
    if (inAction) placeAfter(inAction, existing);
    else if (how) placeAfter(how, existing);
    else if (market) market.parentNode.insertBefore(existing, market);

    if (window.HomaI18n && typeof window.HomaI18n.setLang === "function") {
      window.HomaI18n.setLang(window.HomaI18n.getLang());
    }
    return true;
  }

  function start() {
    if (injectSection()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (injectSection() || tries > 80) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function metric(value, label) {
    var wrap = el("div", "homa-market-metric");
    wrap.appendChild(el("p", "homa-market-metric__value", value));
    wrap.appendChild(el("p", "homa-market-metric__label", label));
    return wrap;
  }

  function buildInner() {
    var inner = el("div", "homa-market-inner");

    var split = el("div", "homa-market-split");

    var copy = el("div", "homa-market-split__copy");
    var intro = el("div", "homa-market-intro");
    intro.appendChild(el("span", "eyebrow", "Market opportunity"));

    var title = el("h2", "homa-market-title");
    title.appendChild(document.createTextNode("Canada first. "));
    var accent = el("span", "homa-market-title__accent", "Then the rest of the world.");
    title.appendChild(accent);
    intro.appendChild(title);

    intro.appendChild(
      el(
        "p",
        "homa-market-lead",
        "We start in Canada, where reporting rules and a legislated net-zero target create demand now. We then expand to the United States, Europe and other markets with similar rules."
      )
    );
    copy.appendChild(intro);

    var stat = el("aside", "homa-market-stat");
    stat.appendChild(el("p", "homa-market-stat__label", "Global smart building market"));
    stat.appendChild(el("p", "homa-market-stat__value", "USD 548.5B"));
    stat.appendChild(el("p", "homa-market-stat__meta", "Projected by 2032"));
    stat.appendChild(el("p", "homa-market-stat__source", "Fortune Business Insights, 2025"));
    copy.appendChild(stat);
    split.appendChild(copy);

    var media = el("div", "homa-market-split__media");
    var frame = el("div", "homa-media homa-market-visual");
    var img = document.createElement("img");
    img.src = "./assets/media/01.jpg";
    img.alt = "Building envelope, HVAC and efficiency upgrades for commercial stock";
    img.loading = "lazy";
    img.decoding = "async";
    frame.appendChild(img);
    media.appendChild(frame);
    media.appendChild(
      el(
        "p",
        "homa-media__caption",
        "Commercial and institutional buildings are the first wave — dense HVAC loads and measurable savings."
      )
    );
    split.appendChild(media);
    inner.appendChild(split);

    var cols = el("div", "homa-market-cols");

    var beach = el("article", "homa-market-panel");
    beach.appendChild(el("p", "homa-market-panel__kicker is-beachhead", "Beachhead"));
    beach.appendChild(el("h3", "homa-market-panel__title", "Canada"));
    beach.appendChild(
      el(
        "p",
        "homa-market-panel__body",
        "Ontario and Montréal already require large buildings to report energy use or emissions. Canada’s legislated 2050 net-zero target adds pressure. HVAC is the main controllable lever for commercial energy use."
      )
    );
    var beachMetrics = el("div", "homa-market-metrics");
    beachMetrics.appendChild(metric("584,000", "Commercial and institutional buildings"));
    beachMetrics.appendChild(metric("$31.2B", "Spent on energy per year"));
    beachMetrics.appendChild(metric("18%", "Of national emissions come from buildings"));
    beach.appendChild(beachMetrics);
    cols.appendChild(beach);

    var expand = el("article", "homa-market-panel");
    expand.appendChild(el("p", "homa-market-panel__kicker is-expansion", "Expansion"));
    expand.appendChild(el("h3", "homa-market-panel__title", "Rest of the world"));
    expand.appendChild(
      el(
        "p",
        "homa-market-panel__body",
        "Building performance rules are spreading. U.S. cities and states set standards, and the EU’s 2024 buildings directive pushes the same direction across Europe."
      )
    );
    var expandMetrics = el("div", "homa-market-metrics");
    expandMetrics.appendChild(metric("30%", "Of global final energy use"));
    expandMetrics.appendChild(metric("26%", "Of energy-related emissions"));
    expandMetrics.appendChild(metric("16", "U.S. jurisdictions with performance standards"));
    expand.appendChild(expandMetrics);
    cols.appendChild(expand);
    inner.appendChild(cols);

    inner.appendChild(el("h3", "homa-market-start-title", "Where we start:"));

    var startGrid = el("div", "homa-market-start-grid");
    [
      {
        title: "Commercial buildings",
        body: "Offices, retail and mixed-use make up about 70% of Canada’s commercial floor space — dense HVAC loads and the fastest path to measurable savings.",
      },
      {
        title: "Multi-unit residential",
        body: "Large residential portfolios with central HVAC. Montréal already requires energy reporting for buildings with 25 or more dwellings.",
      },
      {
        title: "Municipalities and campuses",
        body: "Schools, universities and public buildings. Canadian campuses used about 46 million GJ of energy in 2024.",
      },
    ].forEach(function (card) {
      var node = el("article", "homa-market-start-card");
      node.appendChild(el("h4", "homa-market-start-card__title", card.title));
      node.appendChild(el("p", "homa-market-start-card__body", card.body));
      startGrid.appendChild(node);
    });
    inner.appendChild(startGrid);

    inner.appendChild(
      el(
        "p",
        "homa-market-sources",
        "Sources: Statistics Canada; Natural Resources Canada; International Energy Agency; Fortune Business Insights, 2025; and related public building-performance reporting."
      )
    );

    return inner;
  }

  function replaceMarketSection() {
    var section = document.getElementById("market");
    if (!section) return false;

    var existing = section.querySelector(".homa-market-inner");
    if (existing && existing.querySelector(".homa-market-split")) {
      section.classList.add("homa-market");
      return true;
    }

    section.classList.add("section", "homa-market");
    section.innerHTML = "";
    section.appendChild(buildInner());

    if (window.HomaI18n && typeof window.HomaI18n.setLang === "function") {
      window.HomaI18n.setLang(window.HomaI18n.getLang());
    }
    return true;
  }

  function start() {
    if (replaceMarketSection()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (replaceMarketSection() || tries > 80) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

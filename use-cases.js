(function () {
  var SECTION_ID = "in-action";

  var cards = [
    {
      accent: "sky",
      badge: "Example recommendation",
      meta: "North zone, tomorrow",
      headline: "Start heating at 6:20 instead of 7:00, at a lower rate.",
      reason:
        "Tonight is forecast to be colder than usual, and the north side gets no morning sun. A slower, earlier start brings the zone to comfort by opening time without a sharp morning peak.",
      metrics: [
        { label: "Comfort at opening", value: "Within your set range" },
        { label: "Peak heating demand", value: "Lower than a late start" },
      ],
      caption: "Illustrative example of the advisory stage.",
    },
    {
      accent: "teal",
      badge: "Example recommendation",
      meta: "Floor 3, this afternoon",
      headline: "Reduce outdoor-air intake while the floor stays lightly occupied.",
      reason:
        "Occupancy and CO₂ signals show the floor is underused. Holding ventilation closer to the minimum still keeps air quality within your limits and avoids conditioning unused air.",
      metrics: [
        { label: "Air quality", value: "Stays within set limits" },
        { label: "Conditioned air volume", value: "Lower while underused" },
      ],
      caption: "Illustrative example for comfort and air quality.",
    },
    {
      accent: "amber",
      badge: "Example recommendation",
      meta: "West wing, overnight",
      headline: "Hold a wider overnight setback; recover before first occupancy.",
      reason:
        "The building model expects a mild night and delayed morning arrival. A deeper setback cuts overnight energy use, then a controlled recovery restores comfort before people arrive.",
      metrics: [
        { label: "Overnight energy use", value: "Lower than fixed schedule" },
        { label: "Morning comfort", value: "Ready before occupancy" },
      ],
      caption: "Illustrative example for lower operating energy use.",
    },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildCard(data, index) {
    var card = el(
      "article",
      "homa-rec-card homa-rec-card--" + (data.accent || "sky")
    );
    card.style.setProperty("--enter-delay", index * 120 + "ms");

    var top = el("div", "homa-rec-card__top");
    var badge = el("span", "homa-rec-card__badge");
    badge.appendChild(el("span", "homa-rec-card__live"));
    badge.appendChild(document.createTextNode(data.badge));
    top.appendChild(badge);
    top.appendChild(el("span", "homa-rec-card__meta", data.meta));
    card.appendChild(top);

    card.appendChild(el("h3", "homa-rec-card__headline", data.headline));

    var reason = el("p", "homa-rec-card__reason");
    var reasonLabel = document.createElement("strong");
    reasonLabel.textContent = "Reason:";
    reason.appendChild(reasonLabel);
    reason.appendChild(document.createTextNode(" " + data.reason));
    card.appendChild(reason);

    card.appendChild(el("hr", "homa-rec-card__divider"));

    var metrics = el("ul", "homa-rec-card__metrics");
    data.metrics.forEach(function (row) {
      var li = document.createElement("li");
      li.appendChild(el("span", "label", row.label));
      li.appendChild(el("span", "value", row.value));
      metrics.appendChild(li);
    });
    card.appendChild(metrics);

    var actions = el("div", "homa-rec-card__actions");
    var approve = el("button", "homa-rec-card__approve", "Approve");
    approve.type = "button";
    approve.setAttribute("aria-hidden", "true");
    approve.tabIndex = -1;
    approve.addEventListener("click", function (e) {
      e.preventDefault();
    });
    var decline = el("button", "homa-rec-card__decline", "Decline");
    decline.type = "button";
    decline.setAttribute("aria-hidden", "true");
    decline.tabIndex = -1;
    decline.addEventListener("click", function (e) {
      e.preventDefault();
    });
    actions.appendChild(approve);
    actions.appendChild(decline);
    card.appendChild(actions);

    card.appendChild(el("p", "homa-rec-card__caption", data.caption));
    return card;
  }

  function buildSection() {
    var section = el("section", "section homa-usecases");
    section.id = SECTION_ID;

    var inner = el("div", "homa-usecases-inner");
    inner.appendChild(el("span", "eyebrow", "HomaDynamics in action"));
    inner.appendChild(el("h2", "homa-usecases-title", "What the system can recommend."));
    inner.appendChild(
      el(
        "p",
        "homa-usecases-lead",
        "In the advisory stage, HomaDynamics proposes actions with a physical reason your team can check — before anything runs automatically."
      )
    );

    var grid = el("div", "homa-usecases-grid");
    cards.forEach(function (card, index) {
      grid.appendChild(buildCard(card, index));
    });
    inner.appendChild(grid);
    inner.appendChild(buildPromptBox());
    section.appendChild(inner);
    return section;
  }

  function goToContact() {
    var contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#contact");
  }

  function buildPromptBox() {
    var box = el("div", "homa-usecases-prompt");
    box.appendChild(
      el(
        "h3",
        "homa-usecases-prompt__title",
        "Have a custom scenario in mind?"
      )
    );
    box.appendChild(
      el(
        "p",
        "homa-usecases-prompt__lead",
        "Note your idea here, then continue to Contact us to send a message."
      )
    );

    var form = document.createElement("form");
    form.className = "homa-usecases-prompt__form";
    form.setAttribute("novalidate", "novalidate");

    var label = el("label", "homa-usecases-prompt__label", "Your notes");
    label.setAttribute("for", "usecase-request");

    var textarea = document.createElement("textarea");
    textarea.id = "usecase-request";
    textarea.name = "usecase-request";
    textarea.rows = 4;
    textarea.className = "homa-usecases-prompt__input";
    textarea.setAttribute("aria-label", "Your notes");

    startPlaceholderTyper(textarea);

    var actions = el("div", "homa-usecases-prompt__actions");
    var submit = el("button", "homa-usecases-prompt__submit", "Go to Contact");
    submit.type = "submit";

    var hint = el(
      "p",
      "homa-usecases-prompt__hint",
      "These notes stay on this page. The button only takes you to Contact us."
    );

    actions.appendChild(submit);
    form.appendChild(label);
    form.appendChild(textarea);
    form.appendChild(actions);
    form.appendChild(hint);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      goToContact();
    });

    box.appendChild(form);
    return box;
  }

  function placeholderIdeas() {
    var en = [
      "Optimize morning heating for our north offices…",
      "Cut overnight HVAC waste without comfort complaints…",
      "Flag zones that drift from the expected temperature…",
      "Pilot HomaDynamics in one commercial building…",
      "Explore a partnership for our building portfolio…",
    ];
    var fr = [
      "Optimiser le chauffage du matin pour nos bureaux nord…",
      "Réduire le gaspillage CVC de nuit sans plaintes de confort…",
      "Repérer les zones qui s’écartent de la température attendue…",
      "Piloter HomaDynamics dans un bâtiment commercial…",
      "Explorer un partenariat pour notre portefeuille immobilier…",
    ];
    if (
      window.HomaI18n &&
      typeof window.HomaI18n.getLang === "function" &&
      window.HomaI18n.getLang() === "fr"
    ) {
      return fr;
    }
    return en;
  }

  function startPlaceholderTyper(textarea) {
    var ideas = placeholderIdeas();
    var ideaIndex = 0;
    var charIndex = 0;
    var deleting = false;
    var pausedUntil = 0;
    var timer = null;
    var lastLang =
      window.HomaI18n && window.HomaI18n.getLang
        ? window.HomaI18n.getLang()
        : "en";

    function tick() {
      var now = Date.now();
      var lang =
        window.HomaI18n && window.HomaI18n.getLang
          ? window.HomaI18n.getLang()
          : "en";
      if (lang !== lastLang) {
        lastLang = lang;
        ideas = placeholderIdeas();
        ideaIndex = 0;
        charIndex = 0;
        deleting = false;
        pausedUntil = 0;
        textarea.placeholder = "";
      }

      if (document.activeElement === textarea || (textarea.value || "").trim()) {
        timer = setTimeout(tick, 400);
        return;
      }

      if (now < pausedUntil) {
        timer = setTimeout(tick, 80);
        return;
      }

      var current = ideas[ideaIndex] || "";
      if (!deleting) {
        charIndex += 1;
        textarea.placeholder = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          pausedUntil = now + 1400;
          timer = setTimeout(tick, 80);
          return;
        }
        timer = setTimeout(tick, 42);
        return;
      }

      charIndex -= 1;
      textarea.placeholder = current.slice(0, Math.max(0, charIndex));
      if (charIndex <= 0) {
        deleting = false;
        ideaIndex = (ideaIndex + 1) % ideas.length;
        pausedUntil = now + 350;
        timer = setTimeout(tick, 80);
        return;
      }
      timer = setTimeout(tick, 24);
    }

    textarea.addEventListener("focus", function () {
      textarea.placeholder = "";
    });

    tick();

    textarea.addEventListener(
      "homa-stop-placeholder",
      function () {
        if (timer) clearTimeout(timer);
      },
      { once: true }
    );
  }

  var CAPABILITIES_ID = "use-cases";

  var firstRelease = [
    {
      title: "Lower energy costs",
      body: "Plans heating and cooling hours ahead, so the building uses less energy for the same comfort.",
    },
    {
      title: "Comfort and air quality",
      body: "Keeps temperature and air quality within the limits you set, with fewer complaints and service calls.",
    },
    {
      title: "Regulations and property value",
      body: "Audit-ready records of energy savings and emissions help you meet building energy and emissions regulations. Lower operating costs support property value.",
      spacedBody: true,
    },
    {
      title: "Privacy and reliability",
      body: "Runs inside your building. Raw data stays on site, and control continues if the internet connection is lost.",
    },
  ];

  var comingNext = [
    {
      title: "Early fault detection",
      body: "When a zone does not respond the way the model expects, the system flags a possible fault, such as a stuck damper or a failed sensor.",
    },
    {
      title: "Space use based on occupancy",
      body: "Heat, cool and ventilate only the spaces in use, and see how each floor is actually used.",
    },
    {
      title: "Retrofit planning",
      body: "Test upgrades such as new windows or heat pumps on your building's model before you spend money.",
    },
    {
      title: "Smarter data storage",
      body: "Keeps only the data that changes a decision. Less storage and lower cloud cost across a portfolio.",
    },
  ];

  function buildCapabilityCard(item, badge, badgeClass) {
    var card = el("article", "homa-cap-card");
    card.appendChild(el("span", "homa-cap-card__badge " + badgeClass, badge));
    card.appendChild(el("h3", "homa-cap-card__title", item.title));
    var bodyClass = "homa-cap-card__body" + (item.spacedBody ? " is-spaced" : "");
    card.appendChild(el("p", bodyClass, item.body));
    return card;
  }

  function buildCapabilitiesSection() {
    var section = el("section", "section homa-capabilities");
    section.id = CAPABILITIES_ID;

    var inner = el("div", "homa-usecases-inner");
    var panel = el("div", "homa-cap-panel");

    var split = el("div", "homa-usecases-split");

    var media = el("div", "homa-usecases-split__media");
    var frame = el("div", "homa-media homa-usecases-visual");
    var img = document.createElement("img");
    img.src = "./assets/media/07.jpg";
    img.alt = "Portfolio view for retrofit prioritization across multiple buildings";
    img.loading = "lazy";
    img.decoding = "async";
    frame.appendChild(img);
    media.appendChild(frame);
    media.appendChild(
      el(
        "p",
        "homa-media__caption",
        "From a single asset to a portfolio — prioritize where energy, CO₂ and ROI move first."
      )
    );

    var header = el("div", "homa-cap-header homa-usecases-split__copy");
    header.appendChild(el("span", "eyebrow", "Use cases"));
    header.appendChild(
      el("h2", "homa-cap-title", "What you can do with HomaDynamics:")
    );
    header.appendChild(
      el(
        "p",
        "homa-cap-lead",
        "We start with what matters most to owners and operators, and add each new capability once it is proven."
      )
    );

    // Image left, copy right (opposite of Problem/Solution)
    split.appendChild(media);
    split.appendChild(header);
    panel.appendChild(split);

    var block = el("div", "homa-cap-block");

    var firstGrid = el("div", "homa-cap-grid");
    firstRelease.forEach(function (item) {
      firstGrid.appendChild(buildCapabilityCard(item, "First release", "is-now"));
    });
    block.appendChild(firstGrid);

    block.appendChild(el("hr", "homa-cap-divider"));

    var nextGrid = el("div", "homa-cap-grid");
    comingNext.forEach(function (item) {
      nextGrid.appendChild(buildCapabilityCard(item, "Coming next", "is-next"));
    });
    block.appendChild(nextGrid);

    panel.appendChild(block);
    inner.appendChild(panel);
    section.appendChild(inner);
    return section;
  }

  function linkItem(href, label) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = href;
    a.className = "hover:text-foreground transition-colors";
    a.textContent = label;
    li.appendChild(a);
    return li;
  }

  function buildProductDropdown() {
    var li = document.createElement("li");
    li.className = "homa-nav-dropdown";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "homa-nav-dropdown__btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "true");
    btn.innerHTML =
      '<span>Product</span><svg class="homa-nav-dropdown__chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    var menu = document.createElement("ul");
    menu.className = "homa-nav-dropdown__menu";
    menu.setAttribute("role", "menu");

    [
      ["#solution", "Solution"],
      ["#use-cases", "Use cases"],
      ["#how", "How it works"],
      ["#in-action", "HomaDynamics in action"],
      ["#technology", "Technology"],
    ].forEach(function (pair) {
      var item = document.createElement("li");
      item.setAttribute("role", "none");
      var a = document.createElement("a");
      a.href = pair[0];
      a.setAttribute("role", "menuitem");
      a.textContent = pair[1];
      a.addEventListener("click", function () {
        closeAllDropdowns();
      });
      item.appendChild(a);
      menu.appendChild(item);
    });

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = li.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    li.appendChild(btn);
    li.appendChild(menu);
    return li;
  }

  function closeAllDropdowns() {
    document.querySelectorAll(".homa-nav-dropdown.is-open").forEach(function (node) {
      node.classList.remove("is-open");
      var b = node.querySelector(".homa-nav-dropdown__btn");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }

  function bindDropdownOutsideClose() {
    if (window.__homaNavDropdownBound) return;
    window.__homaNavDropdownBound = true;
    document.addEventListener("click", closeAllDropdowns);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllDropdowns();
    });
  }

  function reorganizeNav() {
    var ul = document.querySelector("header nav ul");
    if (!ul) return;

    // Already reorganized — ensure Technology link exists in Product menu
    var existingDrop = ul.querySelector(".homa-nav-dropdown");
    if (existingDrop) {
      var menu = existingDrop.querySelector(".homa-nav-dropdown__menu");
      if (menu && !menu.querySelector('a[href="#technology"]')) {
        var techItem = document.createElement("li");
        techItem.setAttribute("role", "none");
        var techA = document.createElement("a");
        techA.href = "#technology";
        techA.setAttribute("role", "menuitem");
        techA.textContent = "Technology";
        techA.addEventListener("click", function () {
          closeAllDropdowns();
        });
        techItem.appendChild(techA);
        menu.appendChild(techItem);
      }
      bindDropdownOutsideClose();
      return;
    }

    var labels = {
      "#problem": "Problem",
      "#market": "Market",
      "#vision": "Vision",
      "#team": "Team",
      "#contact": "Contact",
    };

    var keep = {};
    Object.keys(labels).forEach(function (href) {
      var a = ul.querySelector('a[href="' + href + '"]');
      if (a && a.parentElement) keep[href] = a.parentElement;
    });

    ul.innerHTML = "";

    if (keep["#problem"]) ul.appendChild(keep["#problem"]);
    else ul.appendChild(linkItem("#problem", "Problem"));

    ul.appendChild(buildProductDropdown());

    ["#market", "#vision", "#team", "#contact"].forEach(function (href) {
      if (keep[href]) ul.appendChild(keep[href]);
      else ul.appendChild(linkItem(href, labels[href]));
    });

    bindDropdownOutsideClose();
  }

  function injectNavLink() {
    reorganizeNav();
  }

  function placeAfter(ref, node) {
    if (!ref || !node || !ref.parentNode) return;
    if (ref.nextSibling !== node) ref.parentNode.insertBefore(node, ref.nextSibling);
  }

  function injectSection() {
    var problem = document.getElementById("problem");
    var solution = document.getElementById("solution");
    var how = document.getElementById("how");
    if (!solution || !solution.parentNode) return false;

    // Problem → Solution → Use cases → How it works → In action → …
    if (problem) placeAfter(problem, solution);

    var caps = document.getElementById(CAPABILITIES_ID);
    if (caps && !caps.querySelector(".homa-usecases-split")) {
      var freshCaps = buildCapabilitiesSection();
      caps.parentNode.replaceChild(freshCaps, caps);
      caps = freshCaps;
    } else if (!caps) {
      caps = buildCapabilitiesSection();
      solution.parentNode.insertBefore(caps, how || solution.nextSibling);
    }

    var showcase = document.getElementById(SECTION_ID);
    if (showcase && showcase.querySelector(".homa-media-slot, .homa-media-duo, .homa-media")) {
      var freshShow = buildSection();
      showcase.parentNode.replaceChild(freshShow, showcase);
      showcase = freshShow;
    } else if (!showcase) {
      showcase = buildSection();
      solution.parentNode.insertBefore(showcase, how || caps.nextSibling);
    }

    placeAfter(solution, caps);
    if (how) {
      placeAfter(caps, how);
      placeAfter(how, showcase);
    } else {
      placeAfter(caps, showcase);
    }

    injectNavLink();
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

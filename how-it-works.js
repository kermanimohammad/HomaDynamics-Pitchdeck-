(function () {
  var steps = [
    {
      n: "1",
      title: "Monitor",
      body: "We connect to your building system and learn how your building behaves. Nothing changes in its operation.",
    },
    {
      n: "2",
      title: "Advise",
      body: "We recommend actions and show the expected effect on energy, comfort and air quality. Your team decides.",
    },
    {
      n: "3",
      title: "Act within limits",
      body: "With your approval, the system acts within limits you set. Operators can override at any time, and every action is recorded.",
    },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildInner() {
    var inner = el("div", "homa-how-inner");
    inner.appendChild(el("span", "eyebrow", "How it works"));
    inner.appendChild(el("h2", "homa-how-title", "How it works:"));
    inner.appendChild(
      el(
        "p",
        "homa-how-lead",
        "The system gains authority in stages. Your team stays in control at every stage, and your existing safety controls always take priority."
      )
    );

    var grid = el("div", "homa-how-grid");
    steps.forEach(function (step) {
      var card = el("article", "homa-how-card");
      card.appendChild(el("span", "homa-how-card__num", step.n));
      card.appendChild(el("h3", "homa-how-card__title", step.title));
      card.appendChild(el("p", "homa-how-card__body", step.body));
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    return inner;
  }

  function replaceHowSection() {
    var section = document.getElementById("how");
    if (!section) return false;

    if (section.querySelector(".homa-how-inner")) {
      section.classList.add("homa-how");
      return true;
    }

    section.classList.add("section", "homa-how");
    section.innerHTML = "";
    section.appendChild(buildInner());

    if (window.HomaI18n && typeof window.HomaI18n.setLang === "function") {
      window.HomaI18n.setLang(window.HomaI18n.getLang());
    }
    return true;
  }

  function start() {
    if (replaceHowSection()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (replaceHowSection() || tries > 80) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

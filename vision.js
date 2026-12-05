(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  var stages = [
    {
      kicker: "Today",
      title: "Single building",
      body: "Autonomous HVAC optimization for one asset.",
      width: "33%",
    },
    {
      kicker: "Next",
      title: "Portfolio",
      body: "Cross-building coordination across an owner's full real estate portfolio.",
      width: "66%",
    },
    {
      kicker: "Future",
      title: "Neighborhood",
      body: "City-scale, grid-interactive control across districts and microgrids.",
      width: "99%",
    },
  ];

  function buildInner() {
    var wrap = el("div", "homa-vision-wrap");

    var layout = el("div", "homa-vision-layout");

    var inner = el("div", "homa-vision-inner");
    inner.appendChild(el("span", "eyebrow", "Our vision"));

    var title = el("h2", "homa-vision-title");
    title.appendChild(document.createTextNode("From Smart Buildings to "));
    title.appendChild(el("span", "homa-vision-title__accent", "Responsive Neighborhoods"));
    inner.appendChild(title);

    inner.appendChild(
      el(
        "p",
        "homa-vision-lead",
        "We start with one building at a time. Our edge-first design runs the intelligence inside each building, without depending on a central cloud. Buildings can then coordinate their energy demand across a portfolio or a district: reducing combined peak demand, taking part in utility demand-response programs, and planning for renewable energy and storage."
      )
    );
    layout.appendChild(inner);

    if (window.HomaMedia && typeof window.HomaMedia.figure === "function") {
      var media = window.HomaMedia.figure({
        src: "04.jpg",
        alt: "Smart neighborhood with coordinated energy, airflow and climate layers",
        ratioClass: "homa-media--16x9",
        slotClass: "homa-vision-media",
      });
      layout.appendChild(media);
    } else {
      var fig = el(
        "figure",
        "homa-media-slot homa-media-slot--compact homa-vision-media"
      );
      var frame = el("div", "homa-media homa-media--16x9");
      var img = document.createElement("img");
      img.src = "./assets/media/04.jpg";
      img.alt =
        "Smart neighborhood with coordinated energy, airflow and climate layers";
      img.loading = "lazy";
      frame.appendChild(img);
      fig.appendChild(frame);
      layout.appendChild(fig);
    }

    wrap.appendChild(layout);

    var stagesWrap = el("div", "homa-vision-stages");
    var grid = el("div", "homa-vision-stages__grid");
    stages.forEach(function (stage) {
      var card = el("article", "homa-vision-stage");
      card.appendChild(el("div", "homa-vision-stage__kicker", stage.kicker));
      card.appendChild(el("h3", "homa-vision-stage__title", stage.title));
      card.appendChild(el("p", "homa-vision-stage__body", stage.body));
      var bar = el("div", "homa-vision-stage__bar");
      var fill = el("div", "homa-vision-stage__fill");
      fill.style.width = stage.width;
      bar.appendChild(fill);
      card.appendChild(bar);
      grid.appendChild(card);
    });
    stagesWrap.appendChild(grid);
    wrap.appendChild(stagesWrap);

    return wrap;
  }

  function replaceVisionSection() {
    var section = document.getElementById("vision");
    if (!section) return false;

    if (section.querySelector(".homa-vision-wrap")) {
      section.classList.add("homa-vision");
      return true;
    }

    section.classList.add("section", "homa-vision", "relative", "overflow-hidden");
    section.innerHTML = "";

    // Keep atmospheric backdrop from original vision
    var grid = el("div", "absolute inset-0 grid-bg opacity-40 -z-10");
    var glow = el(
      "div",
      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[140px] -z-10"
    );
    section.appendChild(grid);
    section.appendChild(glow);
    section.appendChild(buildInner());

    if (window.HomaI18n && typeof window.HomaI18n.setLang === "function") {
      window.HomaI18n.setLang(window.HomaI18n.getLang());
    }
    return true;
  }

  function start() {
    if (replaceVisionSection()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (replaceVisionSection() || tries > 80) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

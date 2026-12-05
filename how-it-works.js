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

  function buildVideoBg() {
    var bg = el("div", "homa-how-bg");
    bg.setAttribute("aria-hidden", "true");

    var video = document.createElement("video");
    video.className = "homa-how-bg__video";
    video.src = "./assets/media/01.mp4";
    video.poster = "./assets/media/08.jpg";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = "metadata";
    video.setAttribute("playsinline", "");
    video.setAttribute("muted", "");
    bg.appendChild(video);
    bg.appendChild(el("div", "homa-how-bg__shade"));
    video.play().catch(function () {});
    return bg;
  }

  function buildInner() {
    var wrap = el("div", "homa-how-stage");
    wrap.appendChild(buildVideoBg());

    var content = el("div", "homa-how-stage__content");
    var intro = el("div", "homa-how-intro");
    intro.appendChild(el("span", "eyebrow", "How it works"));
    intro.appendChild(el("h2", "homa-how-title", "How it works:"));
    intro.appendChild(
      el(
        "p",
        "homa-how-lead",
        "The system gains authority in stages. Your team stays in control at every stage, and your existing safety controls always take priority."
      )
    );
    content.appendChild(intro);

    var grid = el("div", "homa-how-grid");
    steps.forEach(function (step) {
      var card = el("article", "homa-how-card");
      card.appendChild(el("span", "homa-how-card__num", step.n));
      card.appendChild(el("h3", "homa-how-card__title", step.title));
      card.appendChild(el("p", "homa-how-card__body", step.body));
      grid.appendChild(card);
    });
    content.appendChild(grid);
    wrap.appendChild(content);

    return wrap;
  }

  function replaceHowSection() {
    var section = document.getElementById("how");
    if (!section) return false;

    var stage = section.querySelector(".homa-how-stage");
    var bgInsideStage = !!(stage && stage.querySelector(".homa-how-bg"));
    if (stage && bgInsideStage) {
      section.classList.add("homa-how", "homa-how--video");
      return true;
    }

    section.classList.add("section", "homa-how", "homa-how--video");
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

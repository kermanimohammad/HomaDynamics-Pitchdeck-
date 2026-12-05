(function () {
  var BASE = "./assets/media/";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function figure(opts) {
    var sizeClass = opts.full
      ? "homa-media-slot--full"
      : opts.compact === false
        ? ""
        : "homa-media-slot--compact";
    var wrap = el(
      "figure",
      ("homa-media-slot " + sizeClass + " " + (opts.slotClass || "")).trim()
    );
    var frame = el(
      "div",
      "homa-media " +
        (opts.ratioClass || "homa-media--16x9") +
        (opts.contain ? " homa-media--contain" : "")
    );

    if (opts.video) {
      var video = document.createElement("video");
      video.src = BASE + opts.video;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      video.autoplay = true;
      video.preload = "metadata";
      if (opts.poster) video.poster = BASE + opts.poster;
      video.setAttribute("aria-label", opts.alt || "Product video");
      frame.appendChild(video);
      video.play().catch(function () {});
    } else {
      var img = document.createElement("img");
      img.src = BASE + opts.src;
      img.alt = opts.alt || "";
      img.loading = "lazy";
      img.decoding = "async";
      frame.appendChild(img);
    }

    wrap.appendChild(frame);
    if (opts.caption) {
      wrap.appendChild(el("figcaption", "homa-media__caption", opts.caption));
    }
    return wrap;
  }

  function enablePingPong(video) {
    if (video.dataset.pingPong === "1") return;
    video.dataset.pingPong = "1";
    video.loop = false;
    video.muted = true;
    video.playsInline = true;

    // Discrete reverse seeks (wait for seeked) — avoids the multi-seek stall.
    var STEP = 1 / 12;
    var mode = "forward"; // forward | reverse
    var alive = true;
    var seeking = false;
    var timer = 0;
    var onSeeked = null;

    function clearTimer() {
      if (timer) clearTimeout(timer);
      timer = 0;
    }

    function detachSeeked() {
      if (onSeeked) {
        video.removeEventListener("seeked", onSeeked);
        onSeeked = null;
      }
      seeking = false;
    }

    function playForward() {
      mode = "forward";
      clearTimer();
      detachSeeked();
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }

    function reverseStep() {
      if (!alive || mode !== "reverse" || seeking) return;

      var next = video.currentTime - STEP;
      if (next <= 0.04) {
        try {
          video.currentTime = 0;
        } catch (err) {}
        playForward();
        return;
      }

      seeking = true;
      var started = performance.now();

      onSeeked = function () {
        detachSeeked();
        if (!alive || mode !== "reverse") return;
        var wait = Math.max(0, STEP * 1000 - (performance.now() - started));
        timer = setTimeout(reverseStep, wait);
      };
      video.addEventListener("seeked", onSeeked);

      try {
        video.currentTime = next;
      } catch (err) {
        detachSeeked();
        timer = setTimeout(reverseStep, STEP * 1000);
      }
    }

    function startReverse() {
      if (mode === "reverse") return;
      mode = "reverse";
      clearTimer();
      detachSeeked();
      try {
        video.pause();
      } catch (err) {}
      // Let the pause settle, then scrub back one step at a time.
      timer = setTimeout(reverseStep, 16);
    }

    function onTimeUpdate() {
      if (mode !== "forward") return;
      var dur = video.duration;
      if (!dur || !isFinite(dur)) return;
      if (video.currentTime >= dur - 0.12) startReverse();
    }

    function onEnded() {
      if (mode === "forward") startReverse();
    }

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);

    function boot() {
      if (!alive) return;
      try {
        video.currentTime = 0;
      } catch (err) {}
      playForward();
    }

    if (video.readyState >= 1) boot();
    else video.addEventListener("loadedmetadata", boot, { once: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        alive = false;
        clearTimer();
        detachSeeked();
        try {
          video.pause();
        } catch (err) {}
      } else {
        alive = true;
        playForward();
      }
    });
  }

  function enhanceHero() {
    var top = document.getElementById("top");
    if (!top || top.dataset.homaMediaHero === "1") return false;

    var oldImg = top.querySelector("img[src*='hero'], img.homa-hero-media");
    var bg = oldImg && oldImg.parentElement;
    if (!bg) bg = top.firstElementChild;
    if (!bg) return false;

    if (oldImg) {
      oldImg.style.display = "none";
      oldImg.classList.add("is-hidden");
    }

    var video = bg.querySelector("video.homa-hero-media");
    if (!video) {
      video = document.createElement("video");
      video.className = "homa-hero-media";
      video.src = BASE + "01Gemini.mp4";
      video.poster = BASE + "011.jpg";
      video.muted = true;
      video.loop = false;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      video.preload = "auto";
      video.setAttribute(
        "aria-label",
        "Connected smart neighborhood with energy data flowing between buildings"
      );
      bg.insertBefore(video, bg.firstChild);
    }

    enablePingPong(video);

    top.dataset.homaMediaHero = "1";
    return true;
  }

  function enhanceProblem() {
    var section = document.getElementById("problem");
    if (!section || section.dataset.homaMedia === "1") return false;

    var container =
      section.querySelector(".container-narrow") ||
      section.querySelector("[class*='container']");
    if (!container) return false;

    var intro = container.firstElementChild;
    if (!intro) return false;

    // Clean leftovers from earlier experiments.
    section.querySelectorAll(".homa-problem-bg").forEach(function (node) {
      node.remove();
    });
    section.classList.remove("homa-problem-has-bg");
    if (container.querySelector(".homa-problem-split")) {
      section.dataset.homaMedia = "1";
      return true;
    }

    var split = el("div", "homa-problem-split");
    var copy = el("div", "homa-problem-split__copy");
    intro.classList.remove("max-w-3xl");
    copy.appendChild(intro);

    var media = el("div", "homa-problem-split__media");
    var frame = el("div", "homa-media homa-media--contain homa-problem-visual");
    var img = document.createElement("img");
    img.src = BASE + "012.jpg";
    img.alt = "From building risk to verified control and transparent insight";
    img.loading = "lazy";
    img.decoding = "async";
    frame.appendChild(img);
    media.appendChild(frame);

    split.appendChild(copy);
    split.appendChild(media);
    container.insertBefore(split, container.firstChild);

    section.dataset.homaMedia = "1";
    return true;
  }

  function enhanceSolution() {
    var section = document.getElementById("solution");
    if (!section || section.dataset.homaMedia === "1") return false;

    var container =
      section.querySelector(".container-narrow") ||
      section.querySelector("[class*='container']") ||
      section;
    if (!container) return false;

    var intro = container.firstElementChild;
    if (!intro) return false;

    // Remove old stacked figure if present.
    container.querySelectorAll(".homa-media-slot").forEach(function (node) {
      node.remove();
    });

    if (container.querySelector(".homa-solution-split")) {
      section.dataset.homaMedia = "1";
      return true;
    }

    var split = el("div", "homa-solution-split");
    var copy = el("div", "homa-solution-split__copy");
    intro.classList.remove("max-w-3xl");
    copy.appendChild(intro);

    var media = el("div", "homa-solution-split__media");
    var frame = el("div", "homa-media homa-solution-visual");
    var img = document.createElement("img");
    img.src = BASE + "02.jpg";
    img.alt = "Before and after: upgrading building energy performance";
    img.loading = "lazy";
    img.decoding = "async";
    frame.appendChild(img);
    media.appendChild(frame);
    media.appendChild(
      el(
        "p",
        "homa-media__caption",
        "From inefficient stock to high-performance assets — without ripping out the BMS."
      )
    );

    split.appendChild(copy);
    split.appendChild(media);
    container.insertBefore(split, container.firstChild);

    section.dataset.homaMedia = "1";
    return true;
  }

  function run() {
    return enhanceHero() && enhanceProblem() && enhanceSolution();
  }

  function start() {
    if (run()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (run() || tries > 80) clearInterval(timer);
    }, 100);
  }

  window.HomaMedia = {
    figure: figure,
    base: BASE,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

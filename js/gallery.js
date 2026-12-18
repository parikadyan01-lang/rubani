(function () {
  "use strict";
  if (!window.RubaniImages) return;

  // different shapes so the grid does not look flat
  var RATIOS = ["4 / 5", "2 / 3", "1 / 1", "3 / 4", "2 / 3", "4 / 5"];
  var cache = {};

  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function resolved(key) {
    if (!cache[key]) cache[key] = window.RubaniImages.resolve(key);
    return cache[key];
  }

  // puts the photos on the page
  function drawPhotos(box, list, lightbox, label) {
    box.innerHTML = "";
    list.forEach(function (e, i) {
      var cell = el("div", "gallery__cell");
      var fig = el("figure", "gallery__item", { "data-reveal": "image", "data-delay": String((i % 3) * 0.12) });
      var img = el("img", "", { src: e.src, alt: e.alt || label, loading: i < 3 ? "eager" : "lazy", decoding: "async" });
      if (lightbox) {
        var btn = el("button", "gallery__btn", { type: "button", "aria-label": "View larger: " + (e.alt || label) + " (" + (i + 1) + " of " + list.length + ")" });
        btn.appendChild(img); fig.appendChild(btn);
        btn.addEventListener("click", function () { openLightbox(list, i, btn, label); });
      } else {
        fig.appendChild(img);
      }
      cell.appendChild(fig); box.appendChild(cell);
    });
  }

  function setup(box) {
    var key = box.getAttribute("data-gallery");
    var offset = parseInt(box.getAttribute("data-offset") || "0", 10);
    var limit = box.getAttribute("data-limit") ? parseInt(box.getAttribute("data-limit"), 10) : Infinity;
    var group = window.RubaniImages.group(key);
    var label = box.getAttribute("data-label") || (group && group.label) || "";
    var lightbox = box.getAttribute("data-lightbox") === "1";

    return resolved(key).then(function (all) {
      var list = all.slice(offset, offset + limit);
      if (!list.length) {
        var wrap = box.closest(".about__media, .story__strip");
        (wrap || box).hidden = true;
        var grid = box.closest(".about__grid");
        if (grid) grid.classList.add("no-media");
        return;
      }
      drawPhotos(box, list, lightbox, label);
      box.classList.add("has-photos");
      if (window.RubaniAnim) window.RubaniAnim.init(box);
    });
  }

  var lb = null, lbList = [], lbIndex = 0, lbOpener = null;

  // full screen photo viewer
  function buildLightbox() {
    lb = el("div", "lightbox", { role: "dialog", "aria-modal": "true", "aria-label": "Photograph viewer", hidden: "" });
    lb.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Close">&times;</button>' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous photograph">&#8592;</button>' +
      '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next photograph">&#8594;</button>';
    document.body.appendChild(lb);
    lb.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
    lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "Tab") {
        var f = lb.querySelectorAll("button"); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function show() {
    var e = lbList[lbIndex];
    var img = lb.querySelector(".lightbox__img");
    img.src = e.src; img.alt = e.alt || "";
    lb.querySelector(".lightbox__cap").textContent = lbList.length > 1 ? (lbIndex + 1) + " / " + lbList.length : "";
    var multi = lbList.length > 1;
    lb.querySelector(".lightbox__nav--prev").style.display = multi ? "" : "none";
    lb.querySelector(".lightbox__nav--next").style.display = multi ? "" : "none";
  }
  function step(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; show(); }
  function openLightbox(list, i, opener, label) {
    if (!lb) buildLightbox();
    lbList = list; lbIndex = i; lbOpener = opener;
    lb.setAttribute("aria-label", (label || "Photograph") + " — viewer");
    show(); lb.hidden = false;
    document.documentElement.classList.add("lb-open");
    lb.querySelector(".lightbox__close").focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.documentElement.classList.remove("lb-open");
    if (lbOpener) lbOpener.focus();
  }

  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
  Promise.all(boxes.map(setup)).then(function () {

    var id = decodeURIComponent((location.hash || "").slice(1));
    var t = id && document.getElementById(id);
    if (t && document.querySelector(".has-photos")) t.scrollIntoView({ behavior: "instant", block: "start" });
  });
})();

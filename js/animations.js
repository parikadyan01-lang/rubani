(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var observer = null;

  // wraps each word in spans so headings can animate in
  function splitWords(el) {
    if (el.getAttribute("data-split")) return;
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var outer = document.createElement("span"); outer.className = "w"; outer.setAttribute("aria-hidden", "true");
            var inner = document.createElement("span"); inner.className = "w-i"; inner.style.setProperty("--i", n++);
            inner.textContent = part; outer.appendChild(inner); frag.appendChild(outer);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { walk(child); }
      });
    })(el);
    el.setAttribute("data-split", "1");
  }

  function reveal(el) { el.classList.add("is-in"); }

  function watchTarget(el) { return el.getAttribute("data-reveal") === "image" && el.parentElement ? el.parentElement : el; }

  // sets up the scroll reveal for everything with data-reveal
  function init(root) {
    root = root || document;
    var els = root.querySelectorAll("[data-reveal]:not([data-rv])");
    Array.prototype.forEach.call(els, function (el) {
      el.setAttribute("data-rv", "1");
      var d = el.getAttribute("data-delay");
      if (d) el.style.setProperty("--delay", d + "s");
      var kind = el.getAttribute("data-reveal");
      if (kind === "mask") splitWords(el);
      if (kind === "stagger") Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty("--i", i); });
    });
    if (reduce || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(els, reveal);
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var own = e.target.hasAttribute("data-reveal") && e.target.getAttribute("data-reveal") !== "image";
          (e.target.__rv || []).concat(own ? [e.target] : []).forEach(reveal);
          observer.unobserve(e.target);
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    }
    Array.prototype.forEach.call(els, function (el) {
      var t = watchTarget(el);
      if (t !== el) { (t.__rv = t.__rv || []).push(el); }
      observer.observe(t);
    });
  }

  window.RubaniAnim = { init: init, reduced: reduce };
})();

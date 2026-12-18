(function () {
  "use strict";
  // mobile menu kicks in at 980px
  var MOBILE = window.matchMedia("(max-width: 980px)");
  var header, toggle, nav, backdrop;

  function items() { return nav.querySelectorAll(".nav__item--has-sub"); }

  function closeDropdowns(except) {
    items().forEach(function (li) {
      if (li === except) return;
      li.classList.remove("is-open");
      var c = li.querySelector(".nav__caret");
      if (c) c.setAttribute("aria-expanded", "false");
    });
  }

  // open / close the mobile menu
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("nav-open", open);
    backdrop.classList.toggle("is-visible", open);
    document.body.classList.toggle("nav-lock", open && MOBILE.matches);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open) closeDropdowns();
  }

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }

  function init() {
    header = document.querySelector(".site-header");
    if (!header) return;
    toggle = header.querySelector(".menu-toggle");
    nav = header.querySelector(".nav");
    backdrop = document.querySelector(".nav-backdrop");

    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    backdrop.addEventListener("click", function () { setMenu(false); });

    items().forEach(function (li) {
      var caret = li.querySelector(".nav__caret");
      caret.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !li.classList.contains("is-open");
        closeDropdowns(li);
        li.classList.toggle("is-open", open);
        caret.setAttribute("aria-expanded", open ? "true" : "false");
      });

      li.addEventListener("focusout", function (e) {
        if (!MOBILE.matches && !li.contains(e.relatedTarget)) {
          li.classList.remove("is-open");
          caret.setAttribute("aria-expanded", "false");
        }
      });
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && MOBILE.matches) setMenu(false);
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav__item--has-sub")) closeDropdowns();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var wasOpen = nav.classList.contains("is-open");
      var focused = document.activeElement;
      var inItem = focused && focused.closest && focused.closest(".nav__item--has-sub");
      closeDropdowns();
      if (inItem) { var c = inItem.querySelector(".nav__caret"); if (c) c.focus(); }
      if (wasOpen) { setMenu(false); toggle.focus(); }
    });

    var onChange = function () { setMenu(false); closeDropdowns(); };
    if (MOBILE.addEventListener) MOBILE.addEventListener("change", onChange); else MOBILE.addListener(onChange);

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();
  }

  window.RubaniNav = { init: init };
})();

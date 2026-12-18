(function () {
  "use strict";

  // contact details used all over the site
  var SITE = {
    phone1:  { display: "90505 73273", tel: "+919050573273" },
    phone2:  { display: "97292 43000", tel: "+919729243000" },
    whatsappNumber: "919050573273",
    whatsappMessage: "Hello Rubani, I'd like to enquire about your collection.",
    instagramHandle: "@labelrubani",
    instagramUrl: "https://www.instagram.com/labelrubani/",
    address: "141/P, Sector 13-17, Huda Market Complex, Near Mitthan Sweets, Panipat, Haryana, 132103",
    opening: "10:30 AM",

    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=29.4262991,76.9768674",
    mapUrl: "https://www.google.com/maps/place/Rubani/@29.4262991,76.9768674,759m/data=!3m2!1e3!4b1!4m6!3m5!1s0x390ddb650b9b907d:0xa7386d68d560fdd!8m2!3d29.4262991!4d76.9768674!16s%2Fg%2F11zxjhttd4?entry=ttu",
    copyright: "\u00A9 2026 Rubani. All Rights Reserved."
  };
  SITE.whatsappUrl = "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(SITE.whatsappMessage);
  window.RUBANI_SITE = SITE;

  // menu items
  var C = "pages/collection.html", A = "pages/about.html";
  var NAV = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "About Us", href: A, page: "about", sub: [
      { label: "Our Story", href: A + "#our-story" },
      { label: "About the Founders", href: A + "#founders" } ] },
    { label: "Collection", href: C, page: "collection", wide: true, sub: [
      { label: "Suits", href: C + "#suits", sub: [
        { label: "Stitched", href: C + "#suits-stitched" } ] },
      { label: "Fusion", href: C + "#fusion" },
      { label: "Co-ords", href: C + "#co-ords" },
      { label: "Dresses", href: C + "#dresses" },
      { label: "Drape Sarees", href: C + "#drape-sarees" },
      { label: "Kaftans", href: C + "#kaftans" },
      { label: "Accessories", href: C + "#accessories", sub: [
        { label: "Bags and Potlis", href: C + "#accessories-bags-potlis" } ] } ] },
    { label: "Testimonials", href: "pages/testimonials.html", page: "testimonials" },
    { label: "Exhibitions", href: "pages/exhibitions.html", page: "exhibitions" },
    { label: "Contact Us", href: "pages/contact.html", page: "contact" }
  ];
  var POLICIES = [
    { label: "Shipping Policy", href: "pages/shipping-policy.html" },
    { label: "Refund Policy", href: "pages/refund-policy.html" },
    { label: "Privacy Policy", href: "pages/privacy-policy.html" }
  ];

  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "";
  var LOGO = ROOT + "assets/images/logo/rubani-wordmark.svg";
  var CARET = '<svg viewBox="0 0 10 6" aria-hidden="true" focusable="false"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

  function subList(list, cls) {
    return '<ul class="' + cls + '">' + list.map(function (i) {
      return "<li><a href=\"" + ROOT + i.href + "\">" + i.label + "</a>" + (i.sub ? subList(i.sub, "dropdown__sub") : "") + "</li>";
    }).join("") + "</ul>";
  }

  // builds the header + nav
  function headerHTML() {
    var items = NAV.map(function (n) {
      var cur = n.page === PAGE ? ' aria-current="page"' : "";
      var link = '<a class="nav__link" href="' + ROOT + n.href + '"' + cur + ">" + n.label + "</a>";
      if (!n.sub) return '<li class="nav__item">' + link + "</li>";
      var dd = subList(n.sub, "dropdown" + (n.wide ? " dropdown--wide" : ""));
      return '<li class="nav__item nav__item--has-sub">' + link +
        '<button class="nav__caret" type="button" aria-expanded="false" aria-label="' + n.label + ' submenu">' + CARET + "</button>" + dd + "</li>";
    }).join("");
    return '<header class="site-header"><div class="site-header__inner">' +
      '<a class="brand" href="' + ROOT + 'index.html" aria-label="Label Rubani — home"><img class="brand__mark" src="' + LOGO + '" width="905" height="322" alt="Rubani"></a>' +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span class="menu-toggle__bars"><span></span><span></span></span></button>' +
      '<nav class="nav" id="site-nav" aria-label="Primary"><ul class="nav__list">' + items + "</ul></nav>" +
      '</div></header><div class="nav-backdrop"></div>';
  }

  // builds the footer
  function footerHTML() {
    var pol = POLICIES.map(function (p) { return '<li><a href="' + ROOT + p.href + '">' + p.label + "</a></li>"; }).join("");
    return '<footer class="site-footer"><div class="footer__grid">' +
      '<div class="footer__col footer__col--brand"><a class="footer__logo" href="' + ROOT + 'index.html" aria-label="Label Rubani — home"><img src="' + LOGO + '" width="905" height="322" alt="Rubani" loading="lazy"></a>' +
      '<p class="footer__copy">' + SITE.copyright + "</p></div>" +
      '<nav class="footer__col" aria-label="Policies"><h2 class="footer__title">Policies</h2><ul class="footer__links">' + pol + "</ul></nav>" +
      '<div class="footer__col"><h2 class="footer__title">Contact Us</h2><ul class="footer__contact">' +
      '<li><a href="tel:' + SITE.phone1.tel + '">' + SITE.phone1.display + "</a><br><a href=\"tel:" + SITE.phone2.tel + '">' + SITE.phone2.display + "</a></li>" +
      '<li><a href="' + SITE.instagramUrl + '" target="_blank" rel="noopener">Instagram ' + SITE.instagramHandle + "</a></li>" +
      "<li><address>" + SITE.address + "</address></li>" +
      "<li>Opens at " + SITE.opening + "</li>" +
      '<li><a href="' + SITE.directionsUrl + '" target="_blank" rel="noopener">Get Directions</a></li>' +
      "</ul></div></div></footer>";
  }

  function waHTML() {
    return '<a class="wa-float" href="' + SITE.whatsappUrl + '" target="_blank" rel="noopener" aria-label="Chat with Label Rubani on WhatsApp">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M9 8.3c-.3.5-.3 1.6.8 3.2 1.2 1.7 2.6 2.7 3.8 3 .8.2 1.6-.4 1.9-1l-1.6-1.1-.8.6c-.9-.4-1.9-1.4-2.3-2.3l.6-.8L10 8z" fill="currentColor"/></svg></a>';
  }

  function mount(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  function fillSiteHooks() {
    var map = { whatsapp: SITE.whatsappUrl, directions: SITE.directionsUrl, map: SITE.mapUrl, instagram: SITE.instagramUrl,
                phone1: "tel:" + SITE.phone1.tel, phone2: "tel:" + SITE.phone2.tel };
    Array.prototype.forEach.call(document.querySelectorAll("[data-site-link]"), function (a) {
      var u = map[a.getAttribute("data-site-link")]; if (u) a.setAttribute("href", u);
    });
    var text = { phone1: SITE.phone1.display, phone2: SITE.phone2.display, instagram: SITE.instagramHandle, address: SITE.address, opening: SITE.opening };
    Array.prototype.forEach.call(document.querySelectorAll("[data-site-text]"), function (el) {
      var t = text[el.getAttribute("data-site-text")]; if (t) el.textContent = t;
    });
  }

  function pageTransitions() {
    window.addEventListener("pageshow", function () { document.body.classList.remove("page-leave"); });
    if (window.RubaniAnim && window.RubaniAnim.reduced) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download") || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.search === location.search) return;
      e.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(function () { location.href = a.href; }, 320);
    });
  }

  mount("site-header", headerHTML());
  mount("site-footer", footerHTML());
  var wa = document.createElement("div"); wa.innerHTML = waHTML(); document.body.appendChild(wa.firstChild);
  fillSiteHooks();
  if (window.RubaniNav) window.RubaniNav.init();
  if (window.RubaniAnim) window.RubaniAnim.init();
  pageTransitions();
})();

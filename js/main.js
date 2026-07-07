(function () {
  "use strict";

  var MOBILE_BREAKPOINT = 1200;

  var header = document.querySelector(".header");
  var toggle = document.querySelector(".header__menu-toggle");
  var nav = document.querySelector(".header__nav");
  var overlay = document.querySelector(".header__nav-overlay");
  var navLinks = document.querySelectorAll(".header__nav-link");
  var utilityBar = document.querySelector(".utility-bar");
  var body = document.body;

  if (!header || !toggle || !nav || !overlay) {
    return;
  }

  function isMobileViewport() {
    return window.innerWidth <= MOBILE_BREAKPOINT;
  }

  function setChromeHeight() {
    var utilityHeight = utilityBar ? utilityBar.offsetHeight : 0;
    var headerHeight = header.offsetHeight;
    var total = utilityHeight + headerHeight;

    document.documentElement.style.setProperty("--site-chrome-height", total + "px");
  }

  function observeChrome() {
    if (typeof ResizeObserver === "undefined") {
      return;
    }

    var observer = new ResizeObserver(setChromeHeight);

    if (utilityBar) {
      observer.observe(utilityBar);
    }

    observer.observe(header);
  }

  function setNavAccessibility(isOpen) {
    var mobile = isMobileViewport();

    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    nav.setAttribute("aria-hidden", mobile ? String(!isOpen) : "false");
    overlay.setAttribute("aria-hidden", String(!isOpen));
  }

  function openMenu() {
    header.classList.add("header--menu-open");
    body.classList.add("no-scroll");
    setNavAccessibility(true);
  }

  function closeMenu() {
    header.classList.remove("header--menu-open");
    body.classList.remove("no-scroll");
    setNavAccessibility(false);
  }

  function toggleMenu() {
    if (header.classList.contains("header--menu-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  toggle.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  nav.querySelectorAll(".header__nav-extras a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("header--menu-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    setChromeHeight();
    if (!isMobileViewport()) {
      closeMenu();
    } else if (!header.classList.contains("header--menu-open")) {
      setNavAccessibility(false);
    }
  });

  window.addEventListener("load", setChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setChromeHeight);
  }

  observeChrome();
  setChromeHeight();
  setNavAccessibility(false);
})();

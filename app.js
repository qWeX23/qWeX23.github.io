(function () {
  "use strict";

  // Mobile navigation
  var menuToggle = document.getElementById("menu-toggle");
  var hamburgerLines = document.getElementById("hamburger-lines");
  var menuOverlay = document.getElementById("mobile-menu-overlay");
  var mobileMenu = document.getElementById("mobile-menu");
  var isMenuOpen = false;

  function setMenuOpen(open) {
    isMenuOpen = open;
    menuOverlay.classList.toggle("open", open);
    mobileMenu.classList.toggle("open", open);
    hamburgerLines.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", function () {
    setMenuOpen(!isMenuOpen);
  });

  mobileMenu.addEventListener("click", function (event) {
    event.stopPropagation();
  });

  menuOverlay.addEventListener("click", function () {
    setMenuOpen(false);
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
})();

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

  // Blog posts
  var postButtons = Array.prototype.slice.call(
    document.querySelectorAll("button[data-post]")
  );
  var article = document.getElementById("blog-article");
  var content = document.getElementById("blog-content");
  var closeButton = document.getElementById("blog-close");
  var templates = {};
  document.querySelectorAll('template[data-post]').forEach(function (template) {
    templates[template.dataset.post] = template.innerHTML;
  });

  var activePost = "";
  var isClosing = false;

  function updateButtons() {
    postButtons.forEach(function (button) {
      var isActive = activePost === button.dataset.post;
      button.classList.toggle("bg-[var(--qwex-accent-2)]", isActive);
      button.classList.toggle("text-[#0f1419]", isActive);
      button.classList.toggle("opacity-50", isClosing);
      button.classList.toggle("cursor-not-allowed", isClosing);
      button.disabled = isClosing;
      var closeLabel = button.querySelector("[data-close-label]");
      if (closeLabel) {
        closeLabel.hidden = !isActive;
      }
    });
    if (closeButton) {
      closeButton.classList.toggle("opacity-50", isClosing);
      closeButton.classList.toggle("cursor-not-allowed", isClosing);
      closeButton.disabled = isClosing;
    }
  }

  function closePostAnimated() {
    return new Promise(function (resolve) {
      if (article) {
        isClosing = true;
        updateButtons();
        article.classList.remove("animate-fade-in-up");
        article.classList.add("animate-fade-out");

        setTimeout(function () {
          content.innerHTML = "";
          activePost = "";
          isClosing = false;
          article.hidden = true;
          article.classList.remove("animate-fade-out", "opacity-0");
          updateButtons();
          resolve();
        }, 300);
      } else {
        content.innerHTML = "";
        activePost = "";
        resolve();
      }
    });
  }

  function openPost(name) {
    content.innerHTML = templates[name] || "";
    activePost = name;
    article.hidden = false;
    article.classList.remove("animate-fade-in-up", "animate-fade-out", "opacity-0");
    // Force a reflow so the fade-in animation restarts each time.
    void article.offsetWidth;
    article.classList.add("animate-fade-in-up");
    updateButtons();
  }

  function loadPost(name) {
    if (isClosing) {
      return;
    }

    if (activePost === name) {
      closePostAnimated();
      return;
    }

    if (activePost && activePost !== name) {
      closePostAnimated().then(function () {
        openPost(name);
      });
      return;
    }

    openPost(name);
  }

  postButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (!isClosing) {
        loadPost(button.dataset.post);
      }
    });
  });

  closeButton.addEventListener("click", function () {
    if (!isClosing) {
      closePostAnimated();
    }
  });
})();

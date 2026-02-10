;(function () {
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  var desktopBreakpoint = 832;

  function setExpanded(isExpanded) {
    if (!navToggle) {
      return;
    }
    navToggle.setAttribute("aria-expanded", String(Boolean(isExpanded)));
  }

  function closeMenu() {
    if (!siteNav) {
      return;
    }
    siteNav.classList.remove("is-open");
    setExpanded(false);
  }

  function toggleMenu() {
    if (!siteNav) {
      return;
    }
    var nextState = !siteNav.classList.contains("is-open");
    siteNav.classList.toggle("is-open", nextState);
    setExpanded(nextState);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      toggleMenu();
    });

    document.addEventListener("click", function (event) {
      if (window.innerWidth > desktopBreakpoint) {
        return;
      }

      var clickedInsideNav = siteNav.contains(event.target);
      var clickedToggle = navToggle.contains(event.target);
      if (!clickedInsideNav && !clickedToggle) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > desktopBreakpoint) {
        closeMenu();
      }
    });

    var navLinks = siteNav.querySelectorAll("a");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= desktopBreakpoint) {
          closeMenu();
        }
      });
    });
  }

  var currentFile = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".site-nav a");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === currentFile) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
